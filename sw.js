// Service worker pembungkus PWA: menyimpan file pembungkus untuk dibuka tanpa internet.
// Studio sendiri (Google Apps Script) tidak pernah di-cache.
const CACHE = 'studio-pwa-v1';
const ASET = ['./', 'index.html', 'app.js', 'config.js', 'offline.html', 'manifest.webmanifest',
  'ikon-192.png', 'ikon-512.png', 'ikon-maskable-512.png', 'apple-touch-icon.png'];

self.addEventListener('install', (ev) => {
  ev.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASET)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (ev) => {
  ev.waitUntil(caches.keys()
    .then((kunci) => Promise.all(kunci.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (ev) => {
  const req = ev.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  // Jaringan lebih dulu (perubahan di GitHub langsung terpakai), salinan cache saat offline.
  ev.respondWith(fetch(req)
    .then((res) => {
      if (res.ok) {
        const salinan = res.clone();
        caches.open(CACHE).then((c) => c.put(req, salinan));
      }
      return res;
    })
    .catch(() => caches.match(req).then((ada) => ada || (req.mode === 'navigate' ? caches.match('offline.html') : Response.error()))));
});
