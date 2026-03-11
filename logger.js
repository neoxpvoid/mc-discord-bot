// ─── logger.js ────────────────────────────────────────────────────────────────
// Persists session results to logs/sessions.json

const fs   = require('fs');
const path = require('path');

const LOG_DIR  = path.join(__dirname, 'logs');
const LOG_FILE = path.join(LOG_DIR, 'sessions.json');

function ensureDir() {
  if (!fs.existsSync(LOG_DIR)) fs.mkdirSync(LOG_DIR, { recursive: true });
}

function readAll() {
  ensureDir();
  try {
    return JSON.parse(fs.readFileSync(LOG_FILE, 'utf8'));
  } catch {
    return [];
  }
}

function writeAll(entries) {
  ensureDir();
  fs.writeFileSync(LOG_FILE, JSON.stringify(entries, null, 2));
}

/**
 * Log a completed session.
 * @param {object} entry
 * @param {string} entry.userId
 * @param {string} entry.type        - 'scan' | 'crack' | 'probe'
 * @param {string} entry.host
 * @param {number} entry.port
 * @param {string} [entry.username]
 * @param {string} [entry.prefix]
 * @param {string} [entry.password]  - if cracked
 * @param {string} entry.outcome     - 'success' | 'fail' | 'cancelled' | 'exhausted'
 * @param {number} entry.attempts
 * @param {number} entry.durationMs
 */
function logSession(entry) {
  const all = readAll();
  all.unshift({ ...entry, timestamp: new Date().toISOString() });
  // Keep last 500 entries
  writeAll(all.slice(0, 500));
}

/**
 * Get recent sessions for a user.
 * @param {string} userId
 * @param {number} limit
 */
function getUserHistory(userId, limit = 10) {
  return readAll()
    .filter(e => e.userId === userId)
    .slice(0, limit);
}

/**
 * Get all cracked credentials (for /cracked command).
 * @param {string} userId
 */
function getCracked(userId) {
  return readAll().filter(e => e.userId === userId && e.outcome === 'success' && e.password);
}

module.exports = { logSession, getUserHistory, getCracked };
