/* Polish Quest — core utilities. Everything hangs off one global namespace: window.PQ */
(function () {
  'use strict';
  const PQ = (window.PQ = window.PQ || {});

  const U = {};

  U.esc = function (s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  };

  const DIA = { 'ą': 'a', 'ć': 'c', 'ę': 'e', 'ł': 'l', 'ń': 'n', 'ó': 'o', 'ś': 's', 'ź': 'z', 'ż': 'z' };
  U.stripDia = function (s) { return String(s).replace(/[ąćęłńóśźż]/g, (c) => DIA[c]); };

  /** Lowercase, drop punctuation, collapse whitespace. Keeps Polish letters. */
  U.norm = function (s) {
    return String(s || '')
      .toLowerCase()
      .replace(/[.,!?;:"„”“«»()\-–—…']/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  };

  U.lev = function (a, b) {
    if (a === b) return 0;
    const m = a.length, n = b.length;
    if (!m) return n; if (!n) return m;
    let prev = new Array(n + 1), cur = new Array(n + 1);
    for (let j = 0; j <= n; j++) prev[j] = j;
    for (let i = 1; i <= m; i++) {
      cur[0] = i;
      for (let j = 1; j <= n; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
      [prev, cur] = [cur, prev];
    }
    return prev[n];
  };

  /* ---------- Polish numbers ---------- */
  const UNITS = ['zero', 'jeden', 'dwa', 'trzy', 'cztery', 'pięć', 'sześć', 'siedem', 'osiem', 'dziewięć'];
  const TEENS = ['dziesięć', 'jedenaście', 'dwanaście', 'trzynaście', 'czternaście', 'piętnaście', 'szesnaście', 'siedemnaście', 'osiemnaście', 'dziewiętnaście'];
  const TENS = ['', '', 'dwadzieścia', 'trzydzieści', 'czterdzieści', 'pięćdziesiąt', 'sześćdziesiąt', 'siedemdziesiąt', 'osiemdziesiąt', 'dziewięćdziesiąt'];
  const HUNDREDS = ['', 'sto', 'dwieście', 'trzysta', 'czterysta', 'pięćset', 'sześćset', 'siedemset', 'osiemset', 'dziewięćset'];

  U.numPl = function (n) {
    n = Math.floor(Math.abs(n));
    if (n < 10) return UNITS[n];
    if (n < 20) return TEENS[n - 10];
    if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? ' ' + UNITS[n % 10] : '');
    if (n < 1000) return HUNDREDS[Math.floor(n / 100)] + (n % 100 ? ' ' + U.numPl(n % 100) : '');
    return String(n);
  };
  U.digitsPl = function (str) { return String(str).split('').filter((c) => /\d/.test(c)).map((d) => UNITS[+d]).join(', '); };

  /** Polish plural form chooser: 1 → one, 2–4 (not 12–14) → few, else many. */
  U.plural = function (n, one, few, many) {
    n = Math.abs(n);
    if (n === 1) return one;
    const d = n % 10, t = n % 100;
    if (d >= 2 && d <= 4 && !(t >= 12 && t <= 14)) return few;
    return many;
  };
  U.ageWord = (n) => U.plural(n, 'rok', 'lata', 'lat');
  U.zloty = (n) => U.plural(n, 'złoty', 'złote', 'złotych');

  /* ---------- dates ---------- */
  U.dayKey = function (d) {
    d = d || new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  };
  U.weekKey = function (d) {
    d = d ? new Date(d) : new Date();
    const day = (d.getDay() + 6) % 7; // Monday = 0
    d.setDate(d.getDate() - day);
    return 'W' + U.dayKey(d);
  };
  U.daysBetween = function (k1, k2) {
    const p = (k) => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d).getTime(); };
    return Math.round((p(k2) - p(k1)) / 86400000);
  };

  /* ---------- random ---------- */
  U.seeded = function (seedStr) {
    let h = 2166136261;
    for (let i = 0; i < seedStr.length; i++) { h ^= seedStr.charCodeAt(i); h = Math.imul(h, 16777619); }
    return function () { h += 0x6D2B79F5; let t = h; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  };
  U.shuffle = function (arr, rnd) {
    rnd = rnd || Math.random;
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  U.pick = (arr, rnd) => arr[Math.floor((rnd || Math.random)() * arr.length)];
  U.sample = (arr, n, rnd) => U.shuffle(arr, rnd).slice(0, n);
  U.clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  /* ---------- DOM ---------- */
  U.$ = (sel, root) => (root || document).querySelector(sel);
  U.$$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  U.toast = function (msg, kind) {
    let box = document.getElementById('toasts');
    if (!box) { box = document.createElement('div'); box.id = 'toasts'; document.body.appendChild(box); }
    const t = document.createElement('div');
    t.className = 'toast ' + (kind || '');
    t.textContent = msg;
    box.appendChild(t);
    setTimeout(() => t.classList.add('out'), 2600);
    setTimeout(() => t.remove(), 3100);
  };

  PQ.U = U;

  /* Global error safety net: never leave the player on a blank screen. */
  window.addEventListener('error', function (e) {
    console.error('[PolishQuest]', e.error || e.message);
    try { U.toast('Something went wrong — your progress is safe.', 'bad'); } catch (_) { /* ignore */ }
  });
})();
