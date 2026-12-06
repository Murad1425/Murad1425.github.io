/* Polish Quest — service worker: makes the game installable and playable offline. Bump VERSION on every release. */
const VERSION = 'pq-v1.0.0';
const SHELL = ["./", "index.html", "manifest.webmanifest", "css/style.css", "js/core/audio.js", "js/core/checker.js", "js/core/rewards.js", "js/core/srs.js", "js/core/state.js", "js/core/storage.js", "js/core/util.js", "js/data/grammar.js", "js/data/missions.js", "js/data/vocab.js", "js/data/world.js", "js/ui/app.js", "js/ui/art.js", "js/ui/dialogue.js", "js/ui/exercise.js", "js/ui/screens.js", "icons/apple-touch-icon.png", "icons/favicon-32.png", "icons/icon-192-maskable.png", "icons/icon-192.png", "icons/icon-512-maskable.png", "icons/icon-512.png"];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Google Fonts: cache on first use so the game keeps its look offline
  if (url.host === 'fonts.googleapis.com' || url.host === 'fonts.gstatic.com') {
    e.respondWith(caches.open(VERSION).then((c) => c.match(req).then((hit) => hit || fetch(req).then((res) => { c.put(req, res.clone()); return res; }).catch(() => hit))));
    return;
  }
  if (url.origin !== location.origin) return;
  // App files: serve from cache instantly, refresh in the background (stale-while-revalidate)
  e.respondWith(caches.open(VERSION).then((c) => c.match(req, { ignoreSearch: true }).then((hit) => {
    const net = fetch(req).then((res) => { if (res.ok) c.put(req, res.clone()); return res; }).catch(() => hit || c.match('index.html'));
    return hit || net;
  })));
});
