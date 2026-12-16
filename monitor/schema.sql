CREATE TABLE IF NOT EXISTS events (
  id TEXT PRIMARY KEY,
  occurred_at TEXT NOT NULL,
  kind TEXT NOT NULL CHECK(kind IN ('view', 'error', 'performance')),
  visitor TEXT NOT NULL,
  session TEXT NOT NULL,
  path TEXT NOT NULL,
  referrer TEXT NOT NULL,
  country TEXT NOT NULL,
  browser TEXT NOT NULL,
  device TEXT NOT NULL,
  detail TEXT NOT NULL,
  duration REAL
);
CREATE INDEX IF NOT EXISTS events_time_kind ON events(occurred_at, kind);
CREATE TABLE IF NOT EXISTS health_checks (
  id INTEGER PRIMARY KEY,
  checked_at TEXT NOT NULL,
  path TEXT NOT NULL,
  status INTEGER NOT NULL,
  duration REAL NOT NULL,
  error TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS health_time ON health_checks(checked_at);
CREATE TABLE IF NOT EXISTS logs (
  id INTEGER PRIMARY KEY,
  created_at TEXT NOT NULL,
  level TEXT NOT NULL,
  category TEXT NOT NULL,
  message TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS logs_time ON logs(created_at);
CREATE TABLE IF NOT EXISTS updates (
  id TEXT PRIMARY KEY,
  updated_at TEXT NOT NULL,
  kind TEXT NOT NULL,
  title TEXT NOT NULL,
  status TEXT NOT NULL,
  url TEXT NOT NULL,
  details TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS updates_time ON updates(updated_at);
CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL);
