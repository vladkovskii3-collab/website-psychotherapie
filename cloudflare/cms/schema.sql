CREATE TABLE IF NOT EXISTS site_content (
 id TEXT PRIMARY KEY CHECK(id='main'), content_json TEXT NOT NULL CHECK(json_valid(content_json)),
 revision INTEGER NOT NULL DEFAULT 1, updated_at TEXT NOT NULL DEFAULT(strftime('%Y-%m-%dT%H:%M:%fZ','now')), updated_by TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS content_revisions (
 revision INTEGER PRIMARY KEY, content_json TEXT NOT NULL CHECK(json_valid(content_json)),
 updated_at TEXT NOT NULL DEFAULT(strftime('%Y-%m-%dT%H:%M:%fZ','now')), updated_by TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_content_revisions_updated_at ON content_revisions(updated_at DESC);
CREATE TABLE IF NOT EXISTS admin_sessions (
 token_hash TEXT PRIMARY KEY, expires_at TEXT NOT NULL,
 created_at TEXT NOT NULL DEFAULT(strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);
CREATE INDEX IF NOT EXISTS idx_admin_sessions_expires_at ON admin_sessions(expires_at);
CREATE TABLE IF NOT EXISTS admin_login_attempts (
 id INTEGER PRIMARY KEY AUTOINCREMENT, ip_hash TEXT NOT NULL, attempted_at TEXT NOT NULL,
 succeeded INTEGER NOT NULL CHECK(succeeded IN(0,1))
);
CREATE INDEX IF NOT EXISTS idx_admin_login_attempts_ip_time ON admin_login_attempts(ip_hash,attempted_at);
