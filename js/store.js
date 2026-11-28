// Abhilekh — local storage, settings, audit chain, backup
const DB_NAME = 'abhilekh';
const DB_VER = 1;

let _db = null;

function openDB() {
  if (_db) return Promise.resolve(_db);
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VER);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains('kv')) db.createObjectStore('kv');
      if (!db.objectStoreNames.contains('docs')) db.createObjectStore('docs', { keyPath: 'id' });
      if (!db.objectStoreNames.contains('audit')) db.createObjectStore('audit', { keyPath: 'id', autoIncrement: true });
    };
    req.onsuccess = () => { _db = req.result; resolve(_db); };
    req.onerror = () => reject(req.error);
  });
}

function tx(store, mode) {
  return openDB().then(db => db.transaction(store, mode).objectStore(store));
}

function req(r) {
  return new Promise((res, rej) => { r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
}

export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

export const DEFAULT_SETTINGS = {
  hospital: {
    name: '', shortName: '', address: '', phone: '', email: '', website: '',
    regNo: '', accNo: '', accValidTo: '', beds: '', logo: '', accLogo: '',
    standardLabel: 'NCH Minimum Essential Standards'
  },
  people: [],
  departments: [],
  committees: [],
  licences: [],
  numbering: { prefix: '', counters: {} }
};

export async function getSettings() {
  const s = await tx('kv', 'readonly');
  const v = await req(s.get('settings'));
  return Object.assign({}, DEFAULT_SETTINGS, v || {}, {
    hospital: Object.assign({}, DEFAULT_SETTINGS.hospital, (v && v.hospital) || {})
  });
}

const plain = o => JSON.parse(JSON.stringify(o));

export async function saveSettings(settings) {
  const s = await tx('kv', 'readwrite');
  await req(s.put(plain(settings), 'settings'));
  return settings;
}

export async function listDocs() {
  const s = await tx('docs', 'readonly');
  const all = await req(s.getAll());
  return (all || []).sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
}

export async function getDoc(id) {
  const s = await tx('docs', 'readonly');
  return req(s.get(id));
}

export async function putDoc(doc) {
  doc.updatedAt = Date.now();
  const s = await tx('docs', 'readwrite');
  await req(s.put(plain(doc)));
  return doc;
}

export async function delDoc(id) {
  const s = await tx('docs', 'readwrite');
  await req(s.delete(id));
}

// ---------- audit chain ----------
async function sha256(str) {
  const buf = new TextEncoder().encode(str);
  const h = await crypto.subtle.digest('SHA-256', buf);
  return [...new Uint8Array(h)].map(b => b.toString(16).padStart(2, '0')).join('');
}

export async function audit(action, target, detail) {
  const s = await tx('audit', 'readonly');
  const all = await req(s.getAll()) || [];
  const prev = all.length ? all[all.length - 1].hash : '0'.repeat(64);
  const entry = {
    at: Date.now(), action, target: target || '', detail: detail || '',
    actor: localStorage.getItem('abhilekh.actor') || 'local user', prev
  };
  entry.hash = await sha256(JSON.stringify({ ...entry, prev }));
  const w = await tx('audit', 'readwrite');
  await req(w.add(entry));
  return entry;
}

export async function auditLog() {
  const s = await tx('audit', 'readonly');
  return req(s.getAll()) || [];
}

export async function verifyAudit() {
  const all = await auditLog();
  let prev = '0'.repeat(64);
  for (const e of all) {
    if (e.prev !== prev) return { ok: false, at: e.at, reason: 'chain break' };
    const h = await sha256(JSON.stringify({ at: e.at, action: e.action, target: e.target, detail: e.detail, actor: e.actor, prev: e.prev }));
    if (h !== e.hash) return { ok: false, at: e.at, reason: 'entry altered' };
    prev = e.hash;
  }
  return { ok: true, count: all.length };
}

// ---------- backup ----------
export async function exportAll() {
  const [settings, docs, log] = await Promise.all([getSettings(), listDocs(), auditLog()]);
  return { app: 'abhilekh', version: 1, exportedAt: new Date().toISOString(), settings, docs, audit: log };
}

export async function importAll(payload, mode) {
  if (!payload || payload.app !== 'abhilekh') throw new Error('Not an Abhilekh backup file.');
  if (mode === 'replace') {
    const ds = await tx('docs', 'readwrite'); await req(ds.clear());
    const as = await tx('audit', 'readwrite'); await req(as.clear());
  }
  await saveSettings(payload.settings || DEFAULT_SETTINGS);
  let n = 0;
  for (const d of payload.docs || []) { await putDoc(d); n++; }
  const as = await tx('audit', 'readwrite');
  for (const e of payload.audit || []) { const { id, ...rest } = e; await req(as.add(rest)); }
  await audit('import', '', `${n} documents imported (${mode})`);
  return n;
}
