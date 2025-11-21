import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = path.join(__dirname, 'session.db');
const db = new Database(dbPath);

// Ensure table exists
db.exec(`
CREATE TABLE IF NOT EXISTS sessions (
  identifier TEXT PRIMARY KEY,
  contact_id INTEGER,
  source_id TEXT,
  conversation_id INTEGER,
  updated_at INTEGER
);
`);
export function upsertSession({ identifier, contact_id, source_id, conversation_id }) {
    const now = Date.now();
    const stmt = db.prepare(`INSERT INTO sessions (identifier, contact_id, source_id, conversation_id, updated_at)
    VALUES (?, ?, ?, ?, ?)
    ON CONFLICT(identifier) DO UPDATE SET
      contact_id = excluded.contact_id,
      source_id = excluded.source_id,
      conversation_id = excluded.conversation_id,
      updated_at = excluded.updated_at`);
    stmt.run(identifier, contact_id, source_id, conversation_id, now);
}

export function getSession(identifier) {
    const stmt = db.prepare('SELECT * FROM sessions WHERE identifier = ?');
    return stmt.get(identifier);
}

export function purgeOldSessions(maxAgeMs = 30 * 24 * 60 * 60 * 1000) {
    const cutoff = Date.now() - maxAgeMs;
    db.prepare('DELETE FROM sessions WHERE updated_at < ?').run(cutoff);
}
