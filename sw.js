
const CACHE = 'stride-v6';
const CORE = [
  './index.html',
  './manifest.webmanifest'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(CORE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(key => key.startsWith('stride-') && key !== CACHE)
          .map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  const appPath = new URL('./', self.location).pathname;
  const indexPath = new URL('./index.html', self.location).pathname;

  if (event.request.mode === 'navigate' &&
      (url.pathname === appPath || url.pathname === indexPath)) {
    event.respondWith(
      fetch('./index.html', { cache: 'no-store' })
        .catch(() => caches.match('./index.html'))
    );
  }
});
