/* Monthly Cost service worker – offline app shell + optional local CSS */
const CACHE = 'pharmasia-v66';
const SHELL = [
  './',
  './index.html',
  './pharmasia_hisab_app.html',
  './manifest.webmanifest',
  './tailwind.css',
  './icon-192.png',
  './icon-512.png',
  './icon-180.png'
];
const OPTIONAL = [];
const CDN_HOSTS = ['cdn.tailwindcss.com', 'fonts.googleapis.com', 'fonts.gstatic.com', 'www.gstatic.com'];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE).then(async (c) => {
      await c.addAll(SHELL);
      for (const u of OPTIONAL) {
        try { await c.add(u); } catch (err) { /* optional offline CSS not built yet */ }
      }
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      // Only remove caches owned by this app; preserve other apps on the same origin.
      Promise.all(keys.filter((k) => k.startsWith('pharmasia-') && k !== CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  const sameOrigin = url.origin === self.location.origin;
  // Firebase / Google login / Firestore: always network.
  if (!sameOrigin && !CDN_HOSTS.includes(url.hostname)) return;

  const cachePromise = caches.open(CACHE);

  if (req.mode === 'navigate') {
    const network = fetch(req);
    // Keep the offline shell fresh without making cache writes part of response latency.
    e.waitUntil(network.then((res) => {
      if (res && res.ok) return cachePromise.then((cache) => cache.put(req, res.clone()));
    }).catch(() => {}));
    e.respondWith(
      network.catch(() => cachePromise.then((cache) =>
        cache.match(req).then((hit) => hit || cache.match('./pharmasia_hisab_app.html'))
      ))
    );
    return;
  }

  e.respondWith(
    cachePromise.then((cache) => cache.match(req)).then((hit) => {
      // Return cached content immediately, while refreshing it in the background.
      const refresh = fetch(req).then((res) => {
        if (res && (res.ok || res.type === 'opaque')) {
          return cachePromise.then((cache) => cache.put(req, res.clone())).then(() => res);
        }
        return res;
      });
      e.waitUntil(refresh.catch(() => {}));
      return hit || refresh.catch(() => hit);
    })
  );
});
self.addEventListener('message', (e) => {
  if (e.data === 'SKIP_WAITING') self.skipWaiting();
});
