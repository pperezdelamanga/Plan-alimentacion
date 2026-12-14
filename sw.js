// Menú familiar · service worker (red primero; sin conexión, lo guardado)
const CACHE_NAME = 'mealplan-cache-v15';
const ASSETS = ['./', './index.html', './config.js', './manifest.json', './icon-192.png', './icon-512.png'];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  // cada archivo por separado: si uno falta, la instalación no falla entera
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => Promise.all(ASSETS.map((a) => cache.add(a).catch(() => {})))));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))));
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  if (new URL(event.request.url).origin !== self.location.origin) return; // Firebase y Google, sin caché
  event.respondWith(
    fetch(event.request)
      .then((res) => { const copia = res.clone(); caches.open(CACHE_NAME).then((c) => c.put(event.request, copia)); return res; })
      .catch(() => caches.match(event.request, { ignoreSearch: true }).then((r) => r || caches.match('./index.html')))
  );
});
