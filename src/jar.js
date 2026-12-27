export const JAR_KEY = 'gerald-lost-found-jar';

const memoryStore = {
  _data: {},
  getItem(key) { return this._data[key] || null; },
  setItem(key, value) { this._data[key] = String(value); },
  removeItem(key) { delete this._data[key]; }
};

function getStore() {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage;
    }
  } catch (e) {}
  return memoryStore;
}

let currentRoundId = null;

function ensureRoundId() {
  if (!currentRoundId) {
    currentRoundId = 'round-' + Date.now();
  }
  return currentRoundId;
}

export function getJar() {
  const raw = getStore().getItem(JAR_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw);
  } catch (e) {
    return [];
  }
}

function saveJar(jar) {
  getStore().setItem(JAR_KEY, JSON.stringify(jar));
}

export function clearJar() {
  getStore().removeItem(JAR_KEY);
  currentRoundId = null;
}

export function startRound() {
  currentRoundId = 'round-' + Date.now();
  logRestart();
}

export function logMatch(item, tray) {
  const jar = getJar();
  jar.push({
    type: 'match',
    item,
    tray,
    roundId: ensureRoundId(),
    ts: new Date().toISOString()
  });
  saveJar(jar);
  return jar;
}

export function logMisFile(item, tray, expected) {
  const jar = getJar();
  jar.push({
    type: 'mis-file',
    item,
    tray,
    expected,
    roundId: ensureRoundId(),
    ts: new Date().toISOString()
  });
  saveJar(jar);
  return jar;
}

export function logRestart() {
  const jar = getJar();
  jar.push({
    type: 'restart',
    roundId: ensureRoundId(),
    ts: new Date().toISOString()
  });
  saveJar(jar);
  return jar;
}

export function getSummary() {
  const id = currentRoundId || ensureRoundId();
  const entries = getJar().filter(e => e.roundId === id && e.type !== 'restart');
  const matches = entries.filter(e => e.type === 'match').length;
  const misFiles = entries.filter(e => e.type === 'mis-file').length;
  const totalActions = matches + misFiles;
  const tidy = totalActions ? Math.round((matches / totalActions) * 100) : 100;
  return { matches, misFiles, totalActions, tidy, roundId: id };
}

export function formatSummary(summary = getSummary()) {
  if (summary.totalActions === 0) {
    return 'No items filed yet.';
  }
  return `${summary.matches} matched, ${summary.misFiles} mis-filed. Tidy: ${summary.tidy}%`;
}
