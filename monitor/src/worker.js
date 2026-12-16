import { timingSafeEqual } from 'node:crypto';

const encoder = new TextEncoder();
const now = () => new Date().toISOString();
const securityHeaders = {
  'Cache-Control': 'no-store',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
  'X-Frame-Options': 'DENY',
  'Content-Security-Policy': "default-src 'self'; script-src 'self'; style-src 'self'; connect-src 'self'; img-src 'self' data:; frame-ancestors 'none'; form-action 'self'; base-uri 'none'",
};
const json = (data, status = 200, headers = {}) => new Response(JSON.stringify(data), {
  status, headers: { ...securityHeaders, 'Content-Type': 'application/json; charset=utf-8', ...headers },
});
class HttpError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}
const query = (env, sql, values = []) => env.DB.prepare(sql).bind(...values);
async function rows(env, sql, values = []) { return (await query(env, sql, values).all()).results; }
async function log(env, level, category, message) {
  console[level === 'error' ? 'error' : 'log'](JSON.stringify({ level, category, message }));
  await query(env, 'INSERT INTO logs(created_at, level, category, message) VALUES(?, ?, ?, ?)', [now(), level, category, message]).run();
}
function requireConfig(env) {
  if (!env.DB || !env.ADMIN_PASSWORD || env.ADMIN_PASSWORD.length < 24) {
    throw new HttpError(503, '监测服务尚未完成数据库或管理员密钥配置');
  }
}
async function body(request) {
  if (Number(request.headers.get('Content-Length')) > 8192) throw new HttpError(413, '请求内容过大');
  const text = await request.text();
  if (encoder.encode(text).length > 8192) throw new HttpError(413, '请求内容过大');
  try { return JSON.parse(text); } catch { throw new HttpError(400, '请求必须为 JSON'); }
}
function text(value, max, fallback = '') { return typeof value === 'string' ? value.slice(0, max) : fallback; }
function sitePath(value, origin) {
  if (typeof value !== 'string' || !value.startsWith('/') || value.startsWith('//')) throw new HttpError(400, '页面路径无效');
  const url = new URL(value, origin);
  if (url.origin !== origin) throw new HttpError(400, '页面来源无效');
  return url.pathname.slice(0, 500);
}
function referrerHost(value) {
  try { return new URL(value).hostname.slice(0, 200); } catch { return ''; }
}
function browserInfo(agent) {
  const browser = /Edg\//.test(agent) ? 'Edge' : /Firefox\//.test(agent) ? 'Firefox' : /Chrome\//.test(agent) ? 'Chrome' : /Safari\//.test(agent) ? 'Safari' : 'Other';
  const device = /iPad|Tablet/i.test(agent) ? 'Tablet' : /Mobile|Android|iPhone/i.test(agent) ? 'Mobile' : 'Desktop';
  return { browser, device };
}
async function sign(value, password) {
  // 会话签名防止客户端修改到期时间或伪造登录状态，密钥仅存于 Worker Secret。
  const key = await crypto.subtle.importKey('raw', encoder.encode(password), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return Buffer.from(await crypto.subtle.sign('HMAC', key, encoder.encode(value))).toString('hex');
}
function same(a, b) {
  const left = encoder.encode(a), right = encoder.encode(b);
  return left.length === right.length && timingSafeEqual(left, right);
}
async function authenticated(request, env) {
  const cookie = request.headers.get('Cookie') || '';
  const token = cookie.split(';').map(item => item.trim()).find(item => item.startsWith('monitor_session='))?.slice(16);
  if (!token) return false;
  const [expiry, nonce, signature] = token.split('.');
  return Number(expiry) > Date.now() && Number(expiry) <= Date.now() + 43200000 &&
    !!nonce && !!signature && same(signature, await sign(expiry + '.' + nonce, env.ADMIN_PASSWORD));
}
function sameOrigin(request) {
  if (request.headers.get('Origin') !== new URL(request.url).origin) throw new HttpError(403, '请求来源不允许');
}
async function rateLimit(request, limiter) {
  // 公开采集接口可被反复提交合法事件刷满存储，字段校验无法限制请求频率。
  // IP 仅用作 Cloudflare 短期限流键，不写入访问数据库或应用日志。
  if (!limiter) throw new HttpError(503, '请求限流服务尚未配置');
  const result = await limiter.limit({ key: request.headers.get('CF-Connecting-IP') || 'local' });
  if (!result.success) throw new HttpError(429, '请求过于频繁，请稍后重试');
}
async function collect(request, env) {
  if (request.headers.get('Origin') !== env.SITE_ORIGIN) throw new HttpError(403, '采集来源不允许');
  await rateLimit(request, env.COLLECT_LIMITER);
  const data = await body(request);
  if (!data || !['view', 'error', 'performance'].includes(data.kind)) throw new HttpError(400, '事件类型无效');
  for (const key of ['id', 'visitor', 'session']) {
    if (typeof data[key] !== 'string' || !/^[a-f0-9-]{36}$/i.test(data[key])) throw new HttpError(400, '事件标识无效');
  }
  const path = sitePath(data.path, env.SITE_ORIGIN);
  const { browser, device } = browserInfo(request.headers.get('User-Agent') || '');
  const duration = Number.isFinite(data.duration) && data.duration >= 0 && data.duration <= 3600000 ? data.duration : null;
  // 来源只保留域名，路径去除查询和片段，不采集 IP、表单内容或错误原文。
  await query(env, 'INSERT INTO events(id, occurred_at, kind, visitor, session, path, referrer, country, browser, device, detail, duration) VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) ON CONFLICT(id) DO NOTHING',
    [data.id, now(), data.kind, data.visitor, data.session, path, referrerHost(data.referrer), text(request.cf?.country, 2, 'Unknown'), browser, device, text(data.detail, 180), duration]).run();
  return json({ accepted: true }, 202, { 'Access-Control-Allow-Origin': env.SITE_ORIGIN, Vary: 'Origin' });
}
function range(url) {
  const to = url.searchParams.get('to') || new Date().toISOString().slice(0, 10);
  const from = url.searchParams.get('from') || new Date(Date.now() - 29 * 86400000).toISOString().slice(0, 10);
  if (![from, to].every(value => /^\d{4}-\d{2}-\d{2}$/.test(value) && Number.isFinite(Date.parse(value)) && new Date(value + 'T00:00:00Z').toISOString().slice(0, 10) === value)) throw new HttpError(400, '日期格式无效');
  if (from > to || Date.parse(to) - Date.parse(from) > 366 * 86400000) throw new HttpError(400, '请选择一年以内的有效日期范围');
  return [from + 'T00:00:00.000Z', new Date(Date.parse(to) + 86400000).toISOString()];
}
async function overview(env, url) {
  const bounds = range(url);
  const results = await Promise.all([
    rows(env, "SELECT COUNT(*) views, COUNT(DISTINCT visitor) visitors, COUNT(DISTINCT session) sessions FROM events WHERE kind='view' AND occurred_at>=? AND occurred_at<?", bounds),
    rows(env, "SELECT substr(occurred_at,1,10) day, COUNT(*) views, COUNT(DISTINCT visitor) visitors FROM events WHERE kind='view' AND occurred_at>=? AND occurred_at<? GROUP BY day ORDER BY day", bounds),
    ...['path', 'referrer', 'country', 'browser', 'device'].map(column => rows(env, "SELECT " + column + " label, COUNT(*) count FROM events WHERE kind='view' AND occurred_at>=? AND occurred_at<? GROUP BY " + column + ' ORDER BY count DESC LIMIT 20', bounds)),
    rows(env, 'SELECT COUNT(*) checks, SUM(CASE WHEN status>=200 AND status<400 THEN 1 ELSE 0 END) successful, AVG(duration) responseMs FROM health_checks WHERE checked_at>=? AND checked_at<?', bounds),
    rows(env, "SELECT COUNT(*) errors FROM events WHERE kind='error' AND occurred_at>=? AND occurred_at<?", bounds),
    rows(env, "SELECT AVG(duration) loadMs FROM events WHERE kind='performance' AND occurred_at>=? AND occurred_at<?", bounds),
    rows(env, "SELECT value FROM settings WHERE key='last_sync'"),
    rows(env, 'SELECT * FROM health_checks ORDER BY checked_at DESC LIMIT 6'),
  ]);
  const [totals, trend, pages, sources, countries, browsers, devices, health, errors, performance, sync, latestHealth] = results;
  return { totals: { ...totals[0], ...health[0], ...errors[0], ...performance[0] }, trend, pages, sources, countries, browsers, devices, lastSync: sync[0]?.value || null, latestHealth, range: bounds };
}
async function records(env, url) {
  const bounds = range(url);
  const page = Number(url.searchParams.get('page') || 1);
  if (!Number.isInteger(page) || page < 1 || page > 100000) throw new HttpError(400, '页码无效');
  const search = (url.searchParams.get('search') || '').slice(0, 150);
  const type = url.searchParams.get('type') || 'events';
  let table, time, fields;
  if (type === 'events') { table = 'events'; time = 'occurred_at'; fields = 'path || detail || browser || country'; }
  else if (type === 'logs') { table = 'logs'; time = 'created_at'; fields = 'message || category || level'; }
  else if (type === 'health') { table = 'health_checks'; time = 'checked_at'; fields = 'path || error'; }
  else throw new HttpError(400, '记录类型无效');
  const where = time + ">=? AND " + time + "<? AND (" + fields + ") LIKE ? ESCAPE '\\'";
  const values = [...bounds, '%' + search.replace(/[\\%_]/g, '\\$&') + '%'];
  const total = (await rows(env, 'SELECT COUNT(*) total FROM ' + table + ' WHERE ' + where, values))[0].total;
  return { page, total, items: await rows(env, 'SELECT * FROM ' + table + ' WHERE ' + where + ' ORDER BY ' + time + ' DESC, id DESC LIMIT 50 OFFSET ?', [...values, (page - 1) * 50]) };
}
function csvCell(value) {
  let cell = value == null ? '' : String(value);
  if (/^[=+\-@\t\r]/.test(cell)) cell = "'" + cell;
  return '"' + cell.replaceAll('"', '""') + '"';
}
async function exportCsv(env, url) {
  const bounds = range(url);
  const count = (await rows(env, 'SELECT COUNT(*) total FROM events WHERE occurred_at>=? AND occurred_at<?', bounds))[0].total;
  if (count > 10000) throw new HttpError(422, '导出最多 10000 条，请缩小日期范围');
  const items = await rows(env, 'SELECT * FROM events WHERE occurred_at>=? AND occurred_at<? ORDER BY occurred_at DESC', bounds);
  const columns = ['occurred_at', 'kind', 'path', 'visitor', 'session', 'referrer', 'country', 'browser', 'device', 'detail', 'duration'];
  const output = '\ufeff' + [columns, ...items.map(item => columns.map(key => item[key]))].map(row => row.map(csvCell).join(',')).join('\r\n');
  return new Response(output, { headers: { ...securityHeaders, 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': 'attachment; filename="site-visits.csv"' } });
}
// 所有统计读取接口都在身份校验之后执行，静态资源不包含访问数据或管理员密钥。
async function route(request, env, context) {
  const url = new URL(request.url);
  if (url.pathname === '/collect' && request.method === 'OPTIONS') {
    if (request.headers.get('Origin') !== env.SITE_ORIGIN) throw new HttpError(403, '采集来源不允许');
    return new Response(null, { status: 204, headers: { 'Access-Control-Allow-Origin': env.SITE_ORIGIN, 'Access-Control-Allow-Methods': 'POST', 'Access-Control-Allow-Headers': 'Content-Type', Vary: 'Origin' } });
  }
  if (url.pathname === '/collect' && request.method === 'POST') {
    if (!env.DB) throw new HttpError(503, '采集数据库尚未配置');
    return collect(request, env);
  }
  if (!url.pathname.startsWith('/api/')) {
    if (!['GET', 'HEAD'].includes(request.method)) throw new HttpError(405, '请求方法不允许');
    const asset = await env.ASSETS.fetch(request);
    const headers = new Headers(asset.headers);
    for (const [name, value] of Object.entries(securityHeaders)) headers.set(name, value);
    return new Response(asset.body, { status: asset.status, headers });
  }
  requireConfig(env);
  if (url.pathname === '/api/login' && request.method === 'POST') {
    sameOrigin(request);
    await rateLimit(request, env.LOGIN_LIMITER);
    const data = await body(request);
    if (typeof data?.password !== 'string' || !same(data.password, env.ADMIN_PASSWORD)) throw new HttpError(401, '管理员密钥不正确');
    const value = (Date.now() + 43200000) + '.' + crypto.randomUUID();
    const token = value + '.' + await sign(value, env.ADMIN_PASSWORD);
    await log(env, 'info', 'auth', '管理员登录');
    return json({ authenticated: true }, 200, { 'Set-Cookie': 'monitor_session=' + token + '; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=43200' });
  }
  if (!(await authenticated(request, env))) throw new HttpError(401, '请先登录');
  if (url.pathname === '/api/logout' && request.method === 'POST') {
    sameOrigin(request);
    return json({ authenticated: false }, 200, { 'Set-Cookie': 'monitor_session=; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=0' });
  }
  if (url.pathname === '/api/check' && request.method === 'POST') {
    sameOrigin(request);
    await rateLimit(request, env.LOGIN_LIMITER);
    context.waitUntil(runScheduled(env));
    return json({ accepted: true }, 202);
  }
  if (request.method !== 'GET') throw new HttpError(405, '请求方法不允许');
  if (url.pathname === '/api/session') return json({ authenticated: true });
  if (url.pathname === '/api/overview') return json(await overview(env, url));
  if (url.pathname === '/api/records') return json(await records(env, url));
  if (url.pathname === '/api/updates') return json({ items: await rows(env, 'SELECT * FROM updates WHERE updated_at>=? AND updated_at<? ORDER BY updated_at DESC LIMIT 100', range(url)) });
  if (url.pathname === '/api/export') return exportCsv(env, url);
  throw new HttpError(404, '接口不存在');
}
export async function handleRequest(request, env, context) {
  try { return await route(request, env, context); }
  catch (error) {
    if (error instanceof HttpError) return json({ error: error.message }, error.status);
    console.error('monitor request failed', error);
    return json({ error: '监测服务处理失败，请检查 Worker 运行日志', category: error.name }, 500);
  }
}
async function github(env, path) {
  const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'jwentong-site-monitor', 'X-GitHub-Api-Version': '2022-11-28' };
  if (env.GITHUB_TOKEN) headers.Authorization = 'Bearer ' + env.GITHUB_TOKEN;
  const response = await fetch('https://api.github.com/repos/' + env.GITHUB_REPO + path, { headers, signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw new Error('GitHub API ' + response.status + ' ' + path);
  return response.json();
}
async function syncGithub(env) {
  const [commits, runs] = await Promise.all([github(env, '/commits?per_page=20'), github(env, '/actions/runs?per_page=20')]);
  await Promise.all(commits.map(async commit => {
    if (!(await query(env, 'SELECT id FROM updates WHERE id=?', ['commit:' + commit.sha]).first())) {
      const detail = await github(env, '/commits/' + commit.sha);
      await query(env, 'INSERT INTO updates(id, updated_at, kind, title, status, url, details) VALUES(?, ?, ?, ?, ?, ?, ?)',
        ['commit:' + commit.sha, commit.commit.committer.date, 'commit', commit.commit.message.split('\n')[0], commit.sha.slice(0, 8), commit.html_url, JSON.stringify((detail.files || []).map(file => ({ name: file.filename, status: file.status })))]).run();
    }
  }));
  for (const run of runs.workflow_runs) {
    await query(env, 'INSERT INTO updates(id, updated_at, kind, title, status, url, details) VALUES(?, ?, ?, ?, ?, ?, ?) ON CONFLICT(id) DO UPDATE SET updated_at=excluded.updated_at, status=excluded.status, details=excluded.details',
      ['run:' + run.id, run.updated_at, 'workflow', run.name, run.conclusion || run.status, run.html_url, JSON.stringify({ sha: run.head_sha, event: run.event })]).run();
  }
  await query(env, "INSERT INTO settings(key, value) VALUES('last_sync', ?) ON CONFLICT(key) DO UPDATE SET value=excluded.value", [now()]).run();
}
export async function runScheduled(env) {
  // 定时检查与真实浏览事件分开存储，避免健康探测被计入访问量。
  const started = Date.now();
  const checks = await Promise.all(['/', '/honor/', '/mab/', '/service/', '/assets/css/main.css'].map(async path => {
    const start = Date.now();
    let status = 0, error = '';
    try {
      const response = await fetch(env.SITE_ORIGIN + path, { method: 'GET', redirect: 'follow', signal: AbortSignal.timeout(20000) });
      status = response.status;
      if (!response.ok) error = 'HTTP ' + status;
      await response.body?.cancel();
    } catch (cause) { error = cause.name + ': ' + cause.message; }
    return query(env, 'INSERT INTO health_checks(checked_at, path, status, duration, error) VALUES(?, ?, ?, ?, ?)', [now(), path, status, Date.now() - start, error]).run();
  }));
  let syncError;
  try { await syncGithub(env); }
  catch (error) { syncError = error; await log(env, 'error', 'github', error.message); }
  await query(env, 'INSERT INTO logs(created_at, level, category, message) VALUES(?, ?, ?, ?)', [now(), 'info', 'scheduler', '已完成 ' + checks.length + ' 项可用性检查，用时 ' + (Date.now() - started) + ' ms']).run();
  // 访问明细与检查记录保留 180 天，运行日志保留 90 天。
  await env.DB.batch([
    query(env, "DELETE FROM events WHERE occurred_at < strftime('%Y-%m-%dT%H:%M:%fZ','now','-180 days')"),
    query(env, "DELETE FROM health_checks WHERE checked_at < strftime('%Y-%m-%dT%H:%M:%fZ','now','-180 days')"),
    query(env, "DELETE FROM logs WHERE created_at < strftime('%Y-%m-%dT%H:%M:%fZ','now','-90 days')"),
  ]);
  if (syncError) throw syncError;
}
export default { fetch: handleRequest, scheduled: (_event, env, context) => context.waitUntil(runScheduled(env)) };
