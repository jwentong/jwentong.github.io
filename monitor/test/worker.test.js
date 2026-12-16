import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import { handleRequest, runScheduled } from '../src/worker.js';

// 用真实 SQLite 执行生产 SQL，适配 D1 调用方式以验证存取和聚合行为。
function setup() {
  const database = new DatabaseSync(':memory:');
  database.exec(readFileSync(new URL('../schema.sql', import.meta.url), 'utf8'));
  const DB = {
    prepare(sql) {
      return {
        bind(...values) {
          const statement = database.prepare(sql);
          return {
            async run() { statement.run(...values); return { success: true }; },
            async first() { return statement.get(...values) || null; },
            async all() { return { results: statement.all(...values) }; },
          };
        },
      };
    },
    async batch(statements) { return Promise.all(statements.map(statement => statement.run())); },
  };
  const env = { DB, ADMIN_PASSWORD: 'test-only-32-character-secret-key', SITE_ORIGIN: 'https://jwentong.github.io', GITHUB_REPO: 'jwentong/jwentong.github.io', ASSETS: { fetch: async () => new Response('Login screen') } };
  function limiter(limit) {
    const counts = new Map();
    return { async limit({ key }) { const count = (counts.get(key) || 0) + 1; counts.set(key, count); return { success: count <= limit }; } };
  }
  env.COLLECT_LIMITER = limiter(120);
  env.LOGIN_LIMITER = limiter(5);
  const request = (path, options = {}) => handleRequest(new Request('https://monitor.example' + path, options), env);
  return { database, env, request };
}
async function login(request) {
  const result = await request('/api/login', { method: 'POST', headers: { Origin: 'https://monitor.example', 'Content-Type': 'application/json' }, body: JSON.stringify({ password: 'test-only-32-character-secret-key' }) });
  assert.equal(result.status, 200);
  assert.match(result.headers.get('Set-Cookie'), /HttpOnly; Secure; SameSite=Strict/);
  return result.headers.get('Set-Cookie').split(';')[0];
}
const fixture = () => ({ id: crypto.randomUUID(), visitor: crypto.randomUUID(), session: crypto.randomUUID(), kind: 'view', path: '/mab/?email=private#detail', referrer: 'https://example.org/search?private=1' });

test('all statistics, export and logs require authentication', async () => {
  const { request } = setup();
  for (const path of ['/api/overview', '/api/records', '/api/updates', '/api/export', '/api/check']) assert.equal((await request(path)).status, 401);
  const asset = await request('/');
  assert.equal(asset.status, 200);
  assert.equal(asset.headers.get('Cache-Control'), 'no-store');
  assert.match(asset.headers.get('Content-Security-Policy'), /frame-ancestors 'none'/);
});

test('login rejects wrong credentials and cross-origin requests, session signature resists tampering', async () => {
  const { request } = setup();
  const options = { method: 'POST', headers: { Origin: 'https://evil.example' }, body: JSON.stringify({ password: 'test-only-32-character-secret-key' }) };
  assert.equal((await request('/api/login', options)).status, 403);
  options.headers.Origin = 'https://monitor.example'; options.body = JSON.stringify({ password: 'wrong' });
  assert.equal((await request('/api/login', options)).status, 401);
  const cookie = await login(request);
  assert.equal((await request('/api/session', { headers: { Cookie: cookie } })).status, 200);
  assert.equal((await request('/api/session', { headers: { Cookie: cookie + 'x' } })).status, 401);
  const logout = await request('/api/logout', { method: 'POST', headers: { Origin: 'https://monitor.example', Cookie: cookie } });
  assert.match(logout.headers.get('Set-Cookie'), /Max-Age=0/);
});

test('collection persists real rows, strips URL query/fragment and deduplicates event retries', async () => {
  const { request, database } = setup();
  const event = fixture();
  const options = { method: 'POST', headers: { Origin: 'https://jwentong.github.io', 'User-Agent': 'Mozilla Chrome/130 Mobile' }, body: JSON.stringify(event) };
  for (let i = 0; i < 2; i++) {
    const response = await request('/collect', options);
    assert.equal(response.status, 202);
    assert.equal(response.headers.get('Access-Control-Allow-Origin'), 'https://jwentong.github.io');
  }
  const rows = database.prepare('SELECT * FROM events').all();
  assert.equal(rows.length, 1);
  assert.equal(rows[0].path, '/mab/');
  assert.equal(rows[0].referrer, 'example.org');
  assert.equal(rows[0].browser, 'Chrome');
  assert.equal(rows[0].device, 'Mobile');
  assert.equal(Object.hasOwn(rows[0], 'ip'), false);
  options.headers.Origin = 'https://evil.example';
  assert.equal((await request('/collect', options)).status, 403);
});

test('invalid events and oversized requests fail visibly', async () => {
  const { request } = setup();
  for (const event of [{ ...fixture(), kind: 'bad' }, { ...fixture(), path: '//evil.example' }, { ...fixture(), id: "'; DROP TABLE events;" }]) {
    assert.equal((await request('/collect', { method: 'POST', headers: { Origin: 'https://jwentong.github.io' }, body: JSON.stringify(event) })).status, 400);
  }
  assert.equal((await request('/collect', { method: 'POST', headers: { Origin: 'https://jwentong.github.io' }, body: 'x'.repeat(8200) })).status, 413);
});

test('public collection and login enforce request rate limits', async () => {
  const { request, env } = setup();
  env.COLLECT_LIMITER = { async limit() { return { success: false }; } };
  const response = await request('/collect', { method: 'POST', headers: { Origin: 'https://jwentong.github.io' }, body: JSON.stringify(fixture()) });
  assert.equal(response.status, 429);
  env.LOGIN_LIMITER = { async limit() { return { success: false }; } };
  assert.equal((await request('/api/login', { method: 'POST', headers: { Origin: 'https://monitor.example' }, body: '{}' })).status, 429);
});

test('overview counts views separately from errors/performance and supports date filters', async () => {
  const { request } = setup();
  const cookie = await login(request), headers = { Cookie: cookie };
  const event = fixture();
  for (const kind of ['view', 'view', 'error', 'performance']) {
    await request('/collect', { method: 'POST', headers: { Origin: 'https://jwentong.github.io' }, body: JSON.stringify({ ...event, id: crypto.randomUUID(), kind, duration: kind === 'performance' ? 180 : null }) });
  }
  const overview = await (await request('/api/overview', { headers })).json();
  assert.equal(overview.totals.views, 2);
  assert.equal(overview.totals.visitors, 1);
  assert.equal(overview.totals.sessions, 1);
  assert.equal(overview.totals.errors, 1);
  assert.equal(overview.totals.loadMs, 180);
  assert.equal(overview.totals.checks, 0);
  assert.equal(overview.latestHealth.length, 0);
  const empty = await (await request('/api/overview?from=2020-01-01&to=2020-01-02', { headers })).json();
  assert.equal(empty.totals.views, 0);
  for (const query of ['from=2026-99-99', 'from=2026-02-30', 'from=2027-01-01&to=2026-01-01', 'from=2020-01-01&to=2026-01-01']) assert.equal((await request('/api/overview?' + query, { headers })).status, 400);
});

test('record pagination, literal search, CSV escaping and update filters use persisted data', async () => {
  const { request, database } = setup();
  const cookie = await login(request), headers = { Cookie: cookie };
  const event = fixture();
  for (let i = 0; i < 55; i++) await request('/collect', { method: 'POST', headers: { Origin: 'https://jwentong.github.io' }, body: JSON.stringify({ ...event, id: crypto.randomUUID(), path: '/item/' + i, detail: i === 0 ? '=HYPERLINK("bad")' : '' }) });
  const data = await (await request('/api/records?page=2', { headers })).json();
  assert.equal(data.total, 55); assert.equal(data.items.length, 5);
  const search = await (await request('/api/records?search=%25', { headers })).json();
  assert.equal(search.total, 0);
  assert.equal((await request('/api/records?page=-1', { headers })).status, 400);
  assert.equal((await request('/api/records?type=unknown', { headers })).status, 400);
  const csv = await (await request('/api/export', { headers })).text();
  assert.match(csv, /'=HYPERLINK/);
  assert.match(csv, /""bad""/);
  database.prepare('INSERT INTO updates VALUES(?,?,?,?,?,?,?)').run('commit:test', '2026-01-01T00:00:00Z', 'commit', 'test commit', 'test', 'https://github.com/test', '[]');
  const updates = await (await request('/api/updates?from=2026-01-01&to=2026-01-01', { headers })).json();
  assert.equal(updates.items.length, 1);
});

test('scheduled checks persist health, updates and explicit upstream failures', async () => {
  const { env, database } = setup();
  const original = globalThis.fetch;
  try {
    globalThis.fetch = async url => {
      if (url.includes('/actions/runs')) return Response.json({ workflow_runs: [{ id: 1, name: 'pages build', updated_at: new Date().toISOString(), conclusion: 'success', html_url: 'https://github.com/test', head_sha: 'abc', event: 'push' }] });
      if (url.includes('/commits?')) return Response.json([{ sha: 'abc', commit: { committer: { date: new Date().toISOString() }, message: 'test commit' }, html_url: 'https://github.com/test' }]);
      if (url.includes('/commits/')) return Response.json({ files: [{ filename: 'index.md', status: 'modified' }] });
      return new Response('test site', { status: url.endsWith('/honor/') ? 503 : 200 });
    };
    await runScheduled(env);
    assert.equal(database.prepare('SELECT COUNT(*) n FROM health_checks').get().n, 5);
    assert.equal(database.prepare('SELECT COUNT(*) n FROM events').get().n, 0);
    assert.equal(database.prepare('SELECT COUNT(*) n FROM updates').get().n, 2);
    assert.equal(database.prepare("SELECT status FROM health_checks WHERE path='/honor/'").get().status, 503);
    globalThis.fetch = async url => url.includes('api.github.com') ? new Response('rate limited', { status: 429 }) : new Response('test');
    await assert.rejects(runScheduled(env), /GitHub API 429/);
    assert.match(database.prepare("SELECT message FROM logs WHERE level='error'").get().message, /429/);
  } finally { globalThis.fetch = original; }
});

test('database errors are not reported as successful collection', async () => {
  const { request, database } = setup();
  database.close();
  const response = await request('/collect', { method: 'POST', headers: { Origin: 'https://jwentong.github.io' }, body: JSON.stringify(fixture()) });
  assert.equal(response.status, 500);
  assert.equal((await response.json()).category, 'Error');
});
