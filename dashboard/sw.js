/* SmileTracker v17.0 — Service Worker · Soft Tide 柔汐 */
const CACHE_NAME = 'st-v17-soft-tide';
const ASSETS = ['./', './index.html', './icon.svg', './manifest.webmanifest'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ASSETS)).catch(() => {}));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('message', e => {
  if (e.data === 'SKIP_WAITING') self.skipWaiting();
});

/* 同源资源：网络优先 + no-cache 校验（刷新即最新，离线回退缓存） */
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  if (!/^https?:/i.test(e.request.url)) return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return; /* 天气 API 不缓存，走浏览器策略 */
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' }).then(res => {
      if (res && res.status === 200) {
        const clone = res.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(e.request, clone)).catch(() => {});
      }
      return res;
    }).catch(() => {
      return caches.match(e.request).then(cached => cached || new Response('Offline', { status: 503 }));
    })
  );
});
