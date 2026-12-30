-- Independent content storage for each finalist. Apply once after 0002-admin-auth.sql.
CREATE TABLE IF NOT EXISTS finalist_content (
  site_id TEXT PRIMARY KEY CHECK(site_id IN ('f1','f2','f3','f4')),
  content_json TEXT NOT NULL CHECK(json_valid(content_json)),
  revision INTEGER NOT NULL DEFAULT 1,
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  updated_by TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS finalist_content_revisions (
  site_id TEXT NOT NULL CHECK(site_id IN ('f1','f2','f3','f4')),
  revision INTEGER NOT NULL,
  content_json TEXT NOT NULL CHECK(json_valid(content_json)),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  updated_by TEXT NOT NULL,
  PRIMARY KEY(site_id,revision)
);
CREATE INDEX IF NOT EXISTS idx_finalist_content_revisions_updated_at
  ON finalist_content_revisions(site_id,updated_at DESC);
