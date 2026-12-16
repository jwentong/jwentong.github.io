(function () {
  'use strict';
  var script = document.currentScript;
  var endpoint = script && script.dataset.endpoint;
  if (!endpoint || navigator.doNotTrack === '1' || navigator.globalPrivacyControl === true) return;
  var visitor, session;
  try {
    // 随机浏览器标识用于估计访客数，不推断真实身份，也不读取站内表单。
    visitor = localStorage.getItem('site-monitor-visitor');
    if (!visitor) { visitor = crypto.randomUUID(); localStorage.setItem('site-monitor-visitor', visitor); }
    var previous = JSON.parse(sessionStorage.getItem('site-monitor-session') || 'null');
    session = previous && Date.now() - previous.at < 1800000 ? previous.id : crypto.randomUUID();
    sessionStorage.setItem('site-monitor-session', JSON.stringify({ id: session, at: Date.now() }));
  } catch (error) {
    console.warn('Site monitor could not initialize browser storage', error.name);
    return;
  }
  function send(kind, detail, duration) {
    var event = { id: crypto.randomUUID(), visitor: visitor, session: session, kind: kind, path: location.pathname, referrer: document.referrer, detail: detail || '', duration: duration };
    fetch(endpoint + '/collect', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(event), mode: 'cors', credentials: 'omit', keepalive: true })
      .then(function (response) { if (!response.ok) console.warn('Site monitor collection failed, HTTP ' + response.status); })
      .catch(function (error) { console.warn('Site monitor collection failed', error.name); });
  }
  send('view');
  var errorCount = 0;
  window.addEventListener('error', function (event) {
    if (errorCount++ >= 5) return;
    var source = '';
    try { source = new URL(event.filename).pathname; } catch (error) { source = 'unknown-script'; }
    send('error', 'script-error ' + source.slice(0, 120) + ':' + (event.lineno || 0) + ':' + (event.colno || 0));
  });
  window.addEventListener('unhandledrejection', function () {
    if (errorCount++ < 5) send('error', 'unhandled-promise-rejection');
  });
  function performanceEvent() {
    var entry = performance.getEntriesByType('navigation')[0];
    if (entry && entry.loadEventEnd > 0) send('performance', 'page-load', Math.round(entry.loadEventEnd));
  }
  if (document.readyState === 'complete') setTimeout(performanceEvent, 0);
  else window.addEventListener('load', function () { setTimeout(performanceEvent, 0); }, { once: true });
}());
