const { existsSync, mkdirSync, readFileSync, writeFileSync } = require('fs');
const { join } = require('path');

const DATA_DIR = join(process.cwd(), 'data');
const STORE_PATH = join(DATA_DIR, 'links.json');

function ensureStore() {
  if (!existsSync(DATA_DIR)) mkdirSync(DATA_DIR, { recursive: true });
  if (!existsSync(STORE_PATH)) writeFileSync(STORE_PATH, JSON.stringify({ seq: 0, items: [] }, null, 2));
}

function load() {
  const raw = readFileSync(STORE_PATH, 'utf8');
  try { return JSON.parse(raw); } catch (e) { return { seq: 0, items: [] }; }
}

function save(db) {
  writeFileSync(STORE_PATH, JSON.stringify(db, null, 2));
}

function addLink({ url, tags = [], note = '' }) {
  const db = load();
  const id = ++db.seq;
  const now = new Date().toISOString();
  const entry = { id: `L`, url, tags, note, createdAt: now };
  db.items.push(entry);
  save(db);
  return entry;
}

function listLinks() {
  return load().items;
}

function searchLinks(q) {
  const needle = q.toLowerCase();
  return load().items.filter((it) => {
    return (
      it.url.toLowerCase().includes(needle) ||
      it.note.toLowerCase().includes(needle) ||
      it.tags.join(',').toLowerCase().includes(needle)
    );
  });
}

module.exports = { ensureStore, addLink, listLinks, searchLinks, STORE_PATH };

