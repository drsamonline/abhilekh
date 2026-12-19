/* Service worker — cache the app so it opens with no network. */
const CACHE = 'abhilekh-v8';
const ASSETS = [
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./repertory-kit.js",
  "./packs/repertory-boericke.pack.js",
  './', 'index.html', 'manifest.webmanifest', 'app.css',
  'web-kit.js', 'export-kit.js', 'print-css.js', 'abhilekh.js',
  'packs/homoeopathy-nch.pack.js', 'packs/shco-3rd.pack.js', 'packs/nabh-6.pack.js', 'packs/ayush-1.pack.js', 'packs/nabh-entry-2.pack.js', 'packs/ayush-entry-1.pack.js', 'icons/icon.svg', 'fonts/noto-devanagari-regular.woff2', 'fonts/noto-devanagari-bold.woff2'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {});
      return res;
    }).catch(() => caches.match('index.html')))
  );
});
