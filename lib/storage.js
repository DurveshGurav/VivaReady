/**
 * VivaReady storage layer: versioned localStorage with migration safety,
 * JSON export backup and import/merge. All data stays on the device.
 */
export const SRS_KEY = 'vivaready-srs-v1';
export const SCHEMA_VERSION = 1;

export function emptyState() {
  return { version: SCHEMA_VERSION, cards: {}, settings: { theme: 'system', byok: '' }, updatedAt: Date.now() };
}

/** Migrate any older/partial shape to the current schema. Never throws. */
export function migrate(raw) {
  const base = emptyState();
  if (!raw || typeof raw !== 'object') return base;
  // v0 guess: a bare cards map
  if (!raw.version && raw.cards === undefined && Object.values(raw).every((v) => v && typeof v === 'object')) {
    return { ...base, cards: raw };
  }
  return {
    version: SCHEMA_VERSION,
    cards: raw.cards && typeof raw.cards === 'object' ? raw.cards : {},
    settings: { ...base.settings, ...(raw.settings || {}) },
    updatedAt: raw.updatedAt || Date.now(),
  };
}

export function loadState(storage = globalThis.localStorage) {
  try { return migrate(JSON.parse(storage.getItem(SRS_KEY) || 'null')); }
  catch { return emptyState(); }
}

export function saveState(state, storage = globalThis.localStorage) {
  const next = { ...migrate(state), updatedAt: Date.now() };
  try { storage.setItem(SRS_KEY, JSON.stringify(next)); } catch { /* quota/private mode: keep in-memory */ }
  return next;
}

export function exportBackup(state) {
  return JSON.stringify({ app: 'VivaReady', exportedAt: new Date().toISOString(), ...migrate(state) }, null, 2);
}

/** Merge imported backup into current: newer lastReviewed wins per card. */
export function importMerge(current, importedJson) {
  const cur = migrate(current);
  let inc;
  try { inc = migrate(JSON.parse(importedJson)); } catch { throw new Error('Invalid backup file'); }
  const cards = { ...cur.cards };
  for (const [id, card] of Object.entries(inc.cards)) {
    const existing = cards[id];
    if (!existing || (card.lastReviewed || 0) >= (existing.lastReviewed || 0)) cards[id] = card;
  }
  return { ...cur, cards, settings: { ...cur.settings, ...inc.settings }, updatedAt: Date.now() };
}
