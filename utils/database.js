const Database = require('better-sqlite3');

const db = new Database('termine.sqlite');

db.pragma('journal_mode = WAL');

db.exec(`
  CREATE TABLE IF NOT EXISTS termine (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    guild_id TEXT NOT NULL,
    channel_message_id TEXT,
    player_id TEXT NOT NULL,
    player_tag TEXT NOT NULL,
    grund TEXT NOT NULL,
    datum TEXT NOT NULL,
    uhrzeit TEXT NOT NULL,
    teamler_id TEXT,
    teamler_tag TEXT,
    status TEXT NOT NULL DEFAULT 'offen',
    erstellt_am TEXT NOT NULL,
    zugewiesen_am TEXT
  )
`);

const insertTermin = db.prepare(`
  INSERT INTO termine (
    guild_id, channel_message_id, player_id, player_tag, grund, datum, uhrzeit, status, erstellt_am
  ) VALUES (
    @guild_id, @channel_message_id, @player_id, @player_tag, @grund, @datum, @uhrzeit, @status, @erstellt_am
  )
`);

const setMessageId = db.prepare(`
  UPDATE termine
  SET channel_message_id = ?
  WHERE id = ?
`);

const getTerminById = db.prepare(`
  SELECT * FROM termine WHERE id = ?
`);

const assignTermin = db.prepare(`
  UPDATE termine
  SET status = 'zugewiesen', teamler_id = ?, teamler_tag = ?, zugewiesen_am = ?
  WHERE id = ?
`);

const closeTermin = db.prepare(`
  UPDATE termine
  SET status = 'erledigt'
  WHERE id = ?
`);

const listOpenTermine = db.prepare(`
  SELECT * FROM termine
  WHERE guild_id = ? AND status != 'erledigt'
  ORDER BY id DESC
`);

module.exports = {
  insertTermin,
  setMessageId,
  getTerminById,
  assignTermin,
  closeTermin,
  listOpenTermine,
};