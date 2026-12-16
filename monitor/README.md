# Personal website monitor

This service collects browser events from the personal homepage, stores them in Cloudflare D1, and serves an administrator-only dashboard. The public homepage remains on GitHub Pages. The dashboard is deployed at https://jwentong-site-monitor.jwentong-szu.workers.dev.

## Components

- `src/worker.js` implements ingestion, signed login sessions, protected reporting, CSV export, scheduled health checks, and GitHub synchronization.
- `public/` contains the dashboard and login screen. All statistics and records require an authenticated API request.
- `schema.sql` defines the D1 tables and indexes.
- `test/` exercises production queries against SQLite, with isolated fixtures for browser events and external HTTP services.
- `../assets/js/site-monitor.js` is the homepage collection script.
- `../website-monitor.md` serves the public entry and privacy notice at `/monitor/`. Its source filename avoids Jekyll's prefix-based exclusion of the backend directory.

The whole `monitor/` directory is excluded from the Jekyll output. `.dev.vars`, environment files, Wrangler state and `node_modules` must never be committed. No Cloudflare account password belongs in this project.

## Configuration and deployment

Use Node.js 22 or later and Wrangler 4.36 or later. Run commands from this directory.

1. Authenticate Wrangler to the intended Cloudflare account using its official login flow. Limit grants to account information, Workers deployment and D1 operations. Do not disable certificate verification.
2. Create the D1 database with `npx wrangler d1 create jwentong-site-monitor`. Add the returned `database_id` to the existing `DB` entry in `wrangler.jsonc`.
3. Initialize the remote database with `npx wrangler d1 execute jwentong-site-monitor --remote --file=schema.sql`.
4. Generate a separate random administrator key of at least 32 characters and set it with `npx wrangler secret put ADMIN_PASSWORD`. This key is separate from Cloudflare credentials. Do not pass it as a command-line argument, commit it, or print it in logs.
5. Run `npm test`, then `npx wrangler deploy`. No secrets are embedded in the public dashboard assets.
6. Set the homepage `_config.yml` field `monitor_url` to the resulting HTTPS Worker origin, without a trailing slash. Deploy the homepage changes after confirming that authentication and ingestion work on the Worker.

`SITE_ORIGIN` restricts browser ingestion to `https://jwentong.github.io`. `GITHUB_REPO` identifies the public source repository. `GITHUB_TOKEN` is optional and can be set as a Worker Secret to raise GitHub API limits. The public API is used when that secret is absent, and upstream rate-limit errors remain visible in service logs.

For local development, put a newly generated development-only `ADMIN_PASSWORD` in ignored `monitor/.dev.vars`. Initialize local D1 with `npx wrangler d1 execute jwentong-site-monitor --local --file=schema.sql`, then run `npx wrangler dev --test-scheduled`. The scheduled handler can be triggered locally through `/__scheduled`. Do not inject sample data into the production database.

## Authentication and limits

The administrator key is stored as a Worker Secret. The owner's local copy is in ignored `monitor/.env.production`. Login returns a 12-hour `HttpOnly; Secure; SameSite=Strict` cookie with an HMAC signature. The signature prevents forged sessions or modified expiry values, which database types and uniqueness constraints cannot prevent. Rotating the administrator key invalidates all sessions. Logging out removes the current browser cookie.

The login screen is public, while statistics, update history, logs, and export APIs require authentication. Cookies and data responses are not cached. State-changing administrator requests require a matching Origin. Responses apply a same-origin content security policy and disallow framing. External text is rendered with DOM text nodes.

Cloudflare rate limiting bindings limit collection to approximately 120 requests per minute per IP and login to 5 requests per minute per IP, per Cloudflare location. These protect public network boundaries against repeated otherwise-valid submissions and guessing attempts. IPs are only used transiently as rate-limit keys, never stored in application tables or application logs. Cloudflare rate limiting is approximate rather than an exact cross-region quota.

Collection accepts at most 8 KiB per event. Records are paginated in groups of 50. CSV export is limited to 10,000 rows per request and rejects larger requests with a message to narrow the date range. CSV formula prefixes are escaped because exports may be opened in spreadsheets.

## Data meaning and retention

- Page views, errors and navigation timing are separate events. Scheduled probes never count as browser visits.
- A visitor is an anonymous random identifier in local storage. Shared browsers, cleared storage, different devices, automation, disabled scripts, and blocking tools affect counts. This is not a count of identified people.
- Sessions use per-tab storage and reset after 30 minutes without a page navigation. They are not cross-tab sessions or exact dwell-time measurements.
- Referrers retain only a hostname. Page paths omit queries and fragments. The database does not store IPs, form values, raw user-agent strings, error messages, or precise coordinates. Error events contain only a category, script pathname and line/column.
- Do Not Track and Global Privacy Control opt out. Storage initialization errors also disable collection and emit an observable browser warning.
- Country codes use Cloudflare request metadata and may be unknown. Browser and device categories come from request headers and are approximate.
- Events and health records are retained for 180 days. Service logs are retained for 90 days. The dashboard uses UTC calendar-day filters and local time for timestamps.
- Every 10 minutes the scheduled job checks five public URLs, imports the latest 20 commits and 20 workflow runs, and persists their records. The administrator can also submit a check through the dashboard. This returns 202 when accepted, and the background result appears in subsequent queries. The first sync has limited history. Later commit gaps can occur if more than 20 commits arrive between polls. A commit detail response can be truncated by GitHub for very large commits.
- Updates preserve task states such as failure, cancelled, and success. The website deployment and the separate repository CI job remain distinguishable.
- Health checks show sampled availability. They cannot establish uninterrupted uptime between checks.
- Historical traffic cannot be reconstructed from the old third-party counter. Collected records begin when the new script is enabled.

HTTP and database errors do not become successful results. Backend failures include diagnostic context in Worker console logs. Scheduled GitHub failures are recorded in the database and rethrown, so the platform also records the failed invocation. If database writes themselves fail, diagnostic information remains in Worker logs rather than falsely appearing in the dashboard.

## Verification

`npm test` runs authentication, tampering, Origin restrictions, database persistence, retry deduplication, URL stripping, input limits, rate limits, metric aggregation, date validation, pagination, search, CSV escaping, update filtering, scheduled checks and upstream/database failures.

Before enabling the public script, verify the deployed `/api/overview` and `/api/export` return 401 without a session, a cross-origin ingestion request is rejected, an accepted browser event appears in D1, a manual scheduled run persists checks, and logging out removes access. Check desktop and mobile dashboard layouts with real service responses.
