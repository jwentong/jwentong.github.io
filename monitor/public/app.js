const $ = selector => document.querySelector(selector);
let tab = 'overview', page = 1, active = false, loading = false;
let trendData;
const number = value => value == null ? '—' : Number(value).toLocaleString('zh-CN', { maximumFractionDigits: 1 });
const date = value => value ? new Date(value).toLocaleString('zh-CN', { hour12: false }) : '尚无记录';
function node(tag, text, className) {
  const item = document.createElement(tag);
  if (text != null) item.textContent = text;
  if (className) item.className = className;
  return item;
}
function showLogin(message = '') {
  active = false;
  $('#dashboard').hidden = true;
  $('#login').hidden = false;
  $('#login-error').textContent = message;
}
async function api(path, options = {}) {
  const response = await fetch(path, { credentials: 'same-origin', signal: AbortSignal.timeout(20000), ...options });
  if (!response.ok) {
    const data = await response.json();
    if (response.status === 401) showLogin(data.error);
    throw new Error(data.error || '读取失败，HTTP ' + response.status);
  }
  return response;
}
function params(extra = {}) {
  return new URLSearchParams({ from: $('#from').value, to: $('#to').value, ...extra });
}
function table(target, headers, items, values) {
  target.replaceChildren();
  if (!items.length) { target.append(node('div', '所选范围内暂无记录', 'empty')); return; }
  const element = node('table'), thead = node('thead'), head = node('tr'), tbody = node('tbody');
  headers.forEach(title => head.append(node('th', title)));
  thead.append(head);
  for (const item of items) {
    const row = node('tr');
    values(item).forEach(value => row.append(node('td', value == null ? '—' : String(value))));
    tbody.append(row);
  }
  element.append(thead, tbody);
  target.append(element);
}
function trend(data) {
  const target = $('#trend');
  target.replaceChildren();
  if (!data.length) { target.append(node('p', '暂无访问数据。启用采集后，趋势将随实际访问逐日积累。', 'empty')); return; }
  const days = [];
  const end = Date.parse($('#to').value);
  const byDay = new Map(data.map(item => [item.day, item.views]));
  for (let time = Date.parse($('#from').value); time <= end; time += 86400000) {
    const day = new Date(time).toISOString().slice(0, 10);
    days.push({ day, views: byDay.get(day) || 0 });
  }
  const ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg');
  const width = Math.max(300, target.clientWidth);
  svg.setAttribute('viewBox', '0 0 ' + width + ' 210');
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', '每日浏览量，明细可导出 CSV 查看');
  const max = Math.max(1, ...days.map(item => item.views));
  function shape(tag, attributes, label) {
    const element = document.createElementNS(ns, tag);
    Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, value));
    if (label) element.textContent = label;
    svg.append(element);
    return element;
  }
  for (let i = 0; i <= 4; i++) {
    const y = 15 + i * 40;
    shape('line', { x1: 45, y1: y, x2: width - 10, y2: y, stroke: '#e8edf5' });
    shape('text', { x: 2, y: y + 4 }, number(max * (4 - i) / 4));
  }
  const step = (width - 60) / days.length;
  days.forEach((item, index) => {
    const height = item.views / max * 160;
    const rect = shape('rect', { x: 47 + index * step, y: 175 - height, width: Math.max(.8, step * .68), height, rx: 2, fill: '#3a70e3' });
    const title = document.createElementNS(ns, 'title'); title.textContent = item.day + ' · ' + item.views + ' 次浏览'; rect.append(title);
    if (index === 0 || index === days.length - 1 || index % Math.ceil(days.length / (width < 500 ? 3 : 7)) === 0) shape('text', { x: 47 + index * step, y: 200, 'text-anchor': index === days.length - 1 ? 'end' : 'start' }, item.day.slice(5));
  });
  target.append(svg);
}
function ranking(title, data) {
  const card = node('div', null, 'card');
  card.append(node('h2', title));
  if (!data.length) { card.append(node('p', '暂无数据', 'empty')); return card; }
  const list = node('ol', null, 'ranking'), max = Math.max(...data.map(item => item.count));
  for (const item of data) {
    const row = node('li'); row.style.setProperty('--bar', item.count / max * 100 + '%');
    row.append(node('span', item.label || '直接访问 / 未知', 'name'), node('b', number(item.count)));
    list.append(row);
  }
  card.append(list); return card;
}
function status(value) {
  const good = value === 'success', bad = ['failure', 'cancelled', 'timed_out', 'action_required'].includes(value);
  return node('span', value, 'status' + (good ? ' good' : bad ? ' bad' : ''));
}
async function renderOverview() {
  const data = await (await api('/api/overview?' + params())).json();
  const values = data.totals;
  const metrics = [
    ['页面浏览量', values.views, '次浏览'], ['匿名访客', values.visitors, '浏览器标识'], ['访问会话', values.sessions, '次会话'],
    ['抽样可用率', values.checks ? values.successful / values.checks * 100 : null, '% · 定时探测'],
    ['平均响应时间', values.responseMs, 'ms · 定时探测'], ['前端错误', values.errors, '条错误事件'],
  ];
  $('#metrics').replaceChildren(...metrics.map(([label, value, unit]) => {
    const card = node('div', null, 'metric');
    card.append(node('div', label, 'label'), node('div', number(value), 'number'), node('div', unit, 'unit'));
    return card;
  }));
  trendData = data.trend;
  trend(trendData);
  $('#breakdowns').replaceChildren(ranking('热门页面', data.pages), ranking('访问来源', data.sources), ranking('国家 / 地区', data.countries), ranking('浏览器', data.browsers), ranking('设备', data.devices));
  $('#sync-time').textContent = '仓库同步 ' + date(data.lastSync) + ' · 平均加载 ' + number(values.loadMs) + ' ms';
  table($('#health'), ['检查时间', '页面', 'HTTP 状态', '响应耗时', '异常'], data.latestHealth, item => [date(item.checked_at), item.path, item.status || '连接失败', number(item.duration) + ' ms', item.error || '—']);
}
function pager(target, data, callback) {
  target.replaceChildren();
  const prev = node('button', '上一页', 'secondary'), next = node('button', '下一页', 'secondary');
  prev.disabled = page <= 1;
  next.disabled = page * 50 >= data.total;
  prev.onclick = () => { page--; callback(); };
  next.onclick = () => { page++; callback(); };
  target.append(node('span', '共 ' + number(data.total) + ' 条 · 第 ' + page + ' 页'), prev, next);
}
async function renderRecords() {
  const events = tab === 'events';
  const data = await (await api('/api/records?' + params({ type: events ? 'events' : $('#log-type').value, search: $(events ? '#event-search' : '#log-search').value, page }))).json();
  const target = $(events ? '#event-table' : '#log-table');
  if (events) table(target, ['时间', '类型', '页面', '来源', '国家 / 地区', '浏览器 / 设备', '访客 / 会话', '详情'], data.items, item => [date(item.occurred_at), { view: '浏览', error: '错误', performance: '性能' }[item.kind], item.path, item.referrer || '直接访问', item.country, item.browser + ' / ' + item.device, item.visitor.slice(0, 8) + ' / ' + item.session.slice(0, 8), item.detail + (item.duration == null ? '' : ' · ' + number(item.duration) + ' ms')]);
  else if ($('#log-type').value === 'health') table(target, ['时间', '页面', '状态', '耗时', '异常'], data.items, item => [date(item.checked_at), item.path, item.status || '连接失败', number(item.duration) + ' ms', item.error || '—']);
  else table(target, ['时间', '级别', '分类', '消息'], data.items, item => [date(item.created_at), item.level, item.category, item.message]);
  pager($(events ? '#event-pager' : '#log-pager'), data, refresh);
}
async function renderUpdates() {
  const data = await (await api('/api/updates?' + params())).json();
  const cards = data.items.map(item => {
    const card = node('article', null, 'card update');
    const link = node('a', item.title);
    const url = new URL(item.url);
    if (url.origin === 'https://github.com') { link.href = url.href; link.target = '_blank'; link.rel = 'noopener noreferrer'; }
    const title = node('h3'); title.append(link);
    const meta = node('div', null, 'update-meta'); meta.append(node('span', date(item.updated_at)), node('span', item.kind === 'commit' ? '内容提交' : '构建 / 发布任务'), status(item.status));
    card.append(title, meta);
    const detail = JSON.parse(item.details);
    if (Array.isArray(detail) && detail.length) {
      const disclosure = node('details'), list = node('ul');
      disclosure.append(node('summary', '查看 ' + detail.length + ' 个变更文件'));
      detail.forEach(file => list.append(node('li', file.status + ' · ' + file.name)));
      disclosure.append(list); card.append(disclosure);
    } else if (detail.sha) card.append(node('small', '提交 ' + detail.sha.slice(0, 8)));
    return card;
  });
  $('#update-list').replaceChildren(...(cards.length ? cards : [node('p', '所选范围内暂无更新记录。', 'empty')]));
}
async function refresh() {
  if (!active || loading) return;
  loading = true;
  $('#error').hidden = true;
  try {
    if (tab === 'overview') await renderOverview();
    else if (tab === 'updates') await renderUpdates();
    else await renderRecords();
    $('#refreshed').textContent = '读取于 ' + new Date().toLocaleTimeString('zh-CN');
  } catch (error) {
    $('#error').textContent = '读取失败，当前显示可能是上次成功读取的数据。' + error.message;
    $('#error').hidden = false;
  } finally { loading = false; }
}
function enter() { active = true; $('#login').hidden = true; $('#dashboard').hidden = false; refresh(); }
$('#from').value = new Date(Date.now() - 29 * 86400000).toISOString().slice(0, 10);
$('#to').value = new Date().toISOString().slice(0, 10);
$('#login-form').onsubmit = async event => {
  event.preventDefault();
  const button = $('#login-form button'); button.disabled = true;
  try {
    await api('/api/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password: $('#password').value }) });
    $('#password').value = ''; enter();
  } catch (error) { $('#login-error').textContent = error.message; }
  finally { button.disabled = false; }
};
$('#logout').onclick = async () => {
  try { await api('/api/logout', { method: 'POST' }); showLogin(); }
  catch (error) { $('#error').textContent = error.message; $('#error').hidden = false; }
};
$('#filters').onsubmit = event => { event.preventDefault(); page = 1; refresh(); };
document.querySelectorAll('[data-tab]').forEach(button => button.onclick = async () => {
  if (loading) return;
  tab = button.dataset.tab; page = 1;
  document.querySelectorAll('[data-tab]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  document.querySelectorAll('.panel').forEach(panel => { panel.hidden = panel.id !== tab; });
  await refresh();
});
document.querySelectorAll('.search-form').forEach(form => form.onsubmit = event => { event.preventDefault(); page = 1; refresh(); });
$('#log-type').onchange = () => { page = 1; refresh(); };
$('#export').onclick = async () => {
  const button = $('#export'); button.disabled = true;
  try {
    const response = await api('/api/export?' + params());
    const url = URL.createObjectURL(await response.blob()), link = node('a');
    link.href = url; link.download = 'site-visits.csv'; link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  } catch (error) { $('#error').textContent = error.message; $('#error').hidden = false; }
  finally { button.disabled = false; }
};
$('#check').onclick = async () => {
  const button = $('#check'); button.disabled = true;
  try {
    await api('/api/check', { method: 'POST' });
    $('#notice').textContent = '检查请求已提交。请稍后查询结果，或等待自动刷新。';
    setTimeout(refresh, 15000);
  } catch (error) { $('#error').textContent = error.message; $('#error').hidden = false; }
  finally { button.disabled = false; }
};
setInterval(() => { if ($('#auto-refresh').checked && !document.hidden) refresh(); }, 60000);
window.addEventListener('resize', () => { if (active && tab === 'overview' && trendData) trend(trendData); });
api('/api/session').then(enter).catch(error => { $('#login-error').textContent = error.message === '请先登录' ? '' : error.message; });
