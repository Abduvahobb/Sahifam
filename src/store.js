// Foydalanuvchi ma'lumotlari va o'qish holati telefonning o'zida saqlanadi.
import { get as idbGet, set as idbSet, del as idbDel } from 'idb-keyval';
import { isNative, nativeDelete, bookPath } from './net.js';

const KEY = 'sahifam:v1';

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) { const value = JSON.parse(raw); if (value && typeof value === 'object' && !Array.isArray(value)) return value; }
  } catch (e) { /* xotira yopiq bo'lsa ham ilova ishlayveradi */ }
  return {};
}

const data = Object.assign(
  { lang: 'uz', user: null, progress: {}, certs: [], saved: {}, audio: {}, accounts: {} },
  load()
);

// Keep downloaded files shared; reading history belongs to each local profile.
const emptyProfile = () => ({ progress: Object.create(null), certs: [], audio: Object.create(null) });
const record = v => v && typeof v === 'object' && !Array.isArray(v) ? Object.assign(Object.create(null), v) : Object.create(null);
for (const key of ['profiles','progress','saved','audio','accounts']) data[key] = record(data[key]);
if (!Array.isArray(data.certs)) data.certs = [];
if (!data.user || typeof data.user !== 'object' || Array.isArray(data.user)) data.user = null;
if (data.user && !data.user.profileId) {
  data.user.profileId = 'legacy';
  data.profiles.legacy = { ...data.user };
}
function saveProfile() {
  if (data.user?.profileId) data.profiles[data.user.profileId] = { ...data.user, progress: data.progress, certs: data.certs, audio: data.audio };
}
function selectProfile(id) {
  saveProfile();
  const p = data.profiles[id]; if (!p || typeof p !== 'object') return false;
  const { progress = {}, certs = [], audio = {}, ...u } = p;
  Object.assign(data, { user: u, progress: record(progress), certs: Array.isArray(certs) ? certs : [], audio: record(audio) }); persist(); return true;
}
async function hashPass(key, password) {
  const text = 'kitobim:' + key + ':' + password;
  try {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
    return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
  } catch (e) {
    let h = 5381; for (let i = 0; i < text.length; i++) h = ((h << 5) + h + text.charCodeAt(i)) | 0;
    return 'x' + (h >>> 0).toString(16);
  }
}

const hex = bytes => Array.from(new Uint8Array(bytes), b => b.toString(16).padStart(2,'0')).join('');
async function secureHash(password, salt) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']);
  return hex(await crypto.subtle.deriveBits({name:'PBKDF2', hash:'SHA-256', salt:new TextEncoder().encode(salt), iterations:310000}, key, 256));
}
function persist() {
  saveProfile();
  try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) { console.error('Local storage write failed', e); window.dispatchEvent(new Event('app-storage-error')); }
}

export const store = {
  get lang() { return data.lang; },
  setLang(l) { data.lang = l; persist(); },

  get user() { return data.user; },
  setUser(u) { if (!u.profileId) { saveProfile(); const id = crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + '-' + Math.random().toString(36).slice(2); data.user = { ...u, profileId: id }; Object.assign(data, emptyProfile()); } else { data.user = u; } persist(); },
  profiles() { return Object.values(data.profiles).map(({progress, certs, audio, ...u}) => u); },
  selectProfile,
  profileKey(key) { const id = data.user?.profileId; return !id || id === 'legacy' ? key : key + ':' + id; },
  logout() { saveProfile(); data.user = null; Object.assign(data, emptyProfile()); persist(); },

  // O'quvchi paroli: shu qurilmada saqlanadi (o'zi emas, faqat izi — sha256).
  // Shu ism bilan birinchi kirishda parol eslab qolinadi, keyingi safar o'sha parol so'raladi.
  async checkPassword(name, password) {
    const key = String(name).toLowerCase().replace(/\s+/g, ' ').trim();
    if (!key || !crypto.subtle || !crypto.getRandomValues) return false;
    const old = data.accounts[key];
    if (typeof old === 'string' && old.startsWith('pbkdf2:')) {
      const [, salt, expected] = old.split(':');
      return !!salt && await secureHash(password, salt) === expected;
    }
    if (old && old !== await hashPass(key, password)) return false;
    const salt = hex(crypto.getRandomValues(new Uint8Array(16)));
    data.accounts[key] = 'pbkdf2:' + salt + ':' + await secureHash(password, salt);
    persist(); return true;
  },

  // O'qish joyi: har bir kitob uchun oxirgi ochilgan bet
  progress(id) { return data.progress[id]; },
  setProgress(id, info) {
    data.progress[id] = Object.assign({}, data.progress[id], info, { at: Date.now() });
    persist();
  },
  recent() {
    return Object.entries(data.progress)
      .map(([id, p]) => Object.assign({ id }, p))
      .sort((a, b) => b.at - a.at);
  },

  get certs() { return data.certs; },
  addCert(c) { data.certs.unshift(c); persist(); },
  cert(id) { return data.certs.find((c) => c.id === id); },

  audioPos(id) { return data.audio[id] || 0; },
  setAudioPos(id, t) { data.audio[id] = t; persist(); },

  // Oflayn saqlangan kitoblar: faylning o'zi IndexedDB'da, ro'yxat esa shu yerda
  isSaved(id) { return !!data.saved[id]; },
  savedList() { return Object.entries(data.saved).map(([id, s]) => Object.assign({ id }, s)); },
  async saveFile(id, meta, buffer) {
    await idbSet('file:' + id, buffer);
    data.saved[id] = Object.assign({}, meta, { size: buffer.byteLength, at: Date.now() });
    persist();
  },
  async loadFile(id) {
    if (!data.saved[id]) return null;
    try { return (await idbGet('file:' + id)) || null; } catch (e) { return null; }
  },
  // Android: fayl telefon xotirasiga yozilgan, bu yerda faqat belgilanadi
  markSaved(id, meta) {
    data.saved[id] = Object.assign({}, data.saved[id], meta, { at: Date.now() });
    persist();
  },
  async removeFile(id) {
    if (isNative()) await nativeDelete(bookPath(id));
    try { await idbDel('file:' + id); } catch (e) { /* e'tiborsiz */ }
    delete data.saved[id];
    persist();
  },

  // Oxirgi olingan katalog (internet bo'lmaganda ishlatiladi)
  cachedCatalog() {
    try { const c = localStorage.getItem(KEY + ':catalog'); return c ? JSON.parse(c) : null; } catch (e) { return null; }
  },
  setCachedCatalog(c) {
    try { localStorage.setItem(KEY + ':catalog', JSON.stringify(c)); } catch (e) { /* joy yetmasa ham ishlayveradi */ }
  },
  // "Kitoblar" bo'limi ro'yxati
  cachedLibrary() {
    try { const c = localStorage.getItem(KEY + ':library'); return c ? JSON.parse(c) : null; } catch (e) { return null; }
  },
  setCachedLibrary(c) {
    try { localStorage.setItem(KEY + ':library', JSON.stringify(c)); } catch (e) { /* e'tiborsiz */ }
  }
};
