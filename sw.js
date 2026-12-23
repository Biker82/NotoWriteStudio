// NotoWrite Studio – Service Worker: hält alle App-Dateien für den Offline-Betrieb bereit.
// Bei jeder neuen Version CACHE_NAME erhöhen, damit die App die neuen Dateien lädt.
const CACHE_NAME = 'notowrite-4.8.1';
const APP_FILES = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/tailwind.css',
  './css/fonts.css',
  './lib/atom-one-dark.min.css',
  './lib/highlight.min.js',
  './lib/marked.min.js',
  './lib/turndown.js',
  './lib/jszip.min.js',
  './fonts/noto-sans-latin-wght-normal.woff2',
  './fonts/noto-sans-latin-ext-wght-normal.woff2',
  './fonts/noto-sans-latin-wght-italic.woff2',
  './fonts/noto-sans-latin-ext-wght-italic.woff2',
  './fonts/noto-sans-mono-latin-wght-normal.woff2',
  './fonts/noto-sans-mono-latin-ext-wght-normal.woff2',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/icon-180.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('notowrite-') && k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(req).catch(() => (req.mode === 'navigate' ? caches.match('./index.html') : Response.error()));
    })
  );
});
