/* Polish Quest — safe persistence. Falls back to memory if localStorage is blocked. */
(function () {
  'use strict';
  const PQ = window.PQ;
  const KEY = 'polishQuest.save';
  const VERSION = 1;
  let memory = null;
  let available = true;

  try {
    const t = '__pq_test__';
    window.localStorage.setItem(t, '1');
    window.localStorage.removeItem(t);
  } catch (e) { available = false; }

  const Storage = {
    VERSION,
    get available() { return available; },

    load() {
      try {
        const raw = available ? window.localStorage.getItem(KEY) : memory;
        if (!raw) return null;
        const data = JSON.parse(raw);
        return Storage.migrate(data);
      } catch (e) {
        console.warn('[PolishQuest] Save could not be read', e);
        return null;
      }
    },

    save(state) {
      const raw = JSON.stringify(Object.assign({}, state, { version: VERSION, savedAt: Date.now() }));
      if (!available) { memory = raw; return false; }
      try { window.localStorage.setItem(KEY, raw); return true; } catch (e) {
        available = false; memory = raw;
        PQ.U.toast('Browser storage is full or blocked — progress is kept for this session only.', 'bad');
        return false;
      }
    },

    clear() {
      memory = null;
      try { if (available) window.localStorage.removeItem(KEY); } catch (e) { /* ignore */ }
    },

    /** Upgrade older save formats here when VERSION changes. */
    migrate(data) {
      if (!data || typeof data !== 'object') return null;
      if (!data.version) data.version = 1;
      return data;
    },

    exportString(state) { return btoa(unescape(encodeURIComponent(JSON.stringify(state)))); },
    importString(str) {
      const data = JSON.parse(decodeURIComponent(escape(atob(String(str).trim()))));
      if (!data || !data.profile) throw new Error('Not a Polish Quest save');
      return Storage.migrate(data);
    }
  };

  PQ.Storage = Storage;
})();
