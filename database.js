const { DatabaseSync } = require("node:sqlite");
const fs = require("node:fs");
const path = require("node:path");
const config = require("./config");

const folder =
  process.env.RAILWAY_VOLUME_MOUNT_PATH ||
  process.env.DATA_DIR ||
  "./data";

fs.mkdirSync(folder, { recursive: true });

const db = new DatabaseSync(
  path.join(folder, "escrow.sqlite")
);

db.exec(`
  PRAGMA journal_mode = WAL;
  PRAGMA busy_timeout = 5000;

  CREATE TABLE IF NOT EXISTS counter (
    id INTEGER PRIMARY KEY,
    number INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS tickets (
    id TEXT PRIMARY KEY,
    creator TEXT NOT NULL,
    stage TEXT NOT NULL,
    data TEXT NOT NULL,
    transactionKey TEXT UNIQUE
  );

  CREATE TABLE IF NOT EXISTS cooldowns (
    userId TEXT PRIMARY KEY,
    time INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS audit (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ticket TEXT NOT NULL,
    actor TEXT NOT NULL,
    action TEXT NOT NULL,
    time INTEGER NOT NULL
  );
`);

db.prepare(`
  INSERT OR IGNORE INTO counter
  (id, number) VALUES (1, ?)
`).run(config.startNumber - 1);

function nextNumber() {
  return db.prepare(`
    UPDATE counter
    SET number = number + 1
    WHERE id = 1
    RETURNING number
  `).get().number;
}

function get(id) {
  const row = db.prepare(
    "SELECT data FROM tickets WHERE id = ?"
  ).get(id);

  return row ? JSON.parse(row.data) : null;
}

function save(ticket) {
  const coin = config.coins[ticket.coin];

  const transactionKey = ticket.hash
    ? `${coin.network}:${ticket.hash}`
    : null;

  db.prepare(`
    INSERT INTO tickets
    (id, creator, stage, data, transactionKey)
    VALUES (?, ?, ?, ?, ?)
    ON CONFLICT(id) DO UPDATE SET
      stage = excluded.stage,
      data = excluded.data,
      transactionKey = excluded.transactionKey
  `).run(
    ticket.id,
    ticket.creator,
    ticket.stage,
    JSON.stringify(ticket),
    transactionKey
  );
}

function activeCount(userId) {
  return db.prepare(`
    SELECT COUNT(*) AS total
    FROM tickets
    WHERE creator = ?
    AND stage != 'closed'
  `).get(userId).total;
}

function getActiveTickets() {
  return db.prepare(`
    SELECT data FROM tickets
    WHERE stage != 'closed'
  `).all().map(row => JSON.parse(row.data));
}

function duplicateTransaction(key) {
  return Boolean(
    db.prepare(`
      SELECT id FROM tickets
      WHERE transactionKey = ?
    `).get(key)
  );
}

function getCooldown(userId) {
  const result = db.prepare(`
    SELECT time FROM cooldowns
    WHERE userId = ?
  `).get(userId);

  return result?.time || 0;
}

function setCooldown(userId) {
  db.prepare(`
    INSERT INTO cooldowns (userId, time)
    VALUES (?, ?)
    ON CONFLICT(userId)
    DO UPDATE SET time = excluded.time
  `).run(userId, Date.now());
}

function audit(ticket, actor, action) {
  db.prepare(`
    INSERT INTO audit
    (ticket, actor, action, time)
    VALUES (?, ?, ?, ?)
  `).run(ticket.id, actor, action, Date.now());
}

function history(ticketId) {
  return db.prepare(`
    SELECT actor, action, time
    FROM audit
    WHERE ticket = ?
    ORDER BY id ASC
  `).all(ticketId);
}

module.exports = {
  nextNumber,
  get,
  save,
  activeCount,
  getActiveTickets,
  duplicateTransaction,
  getCooldown,
  setCooldown,
  audit,
  history
};
