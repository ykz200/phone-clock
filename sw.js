/* 活 · Clock — Service Worker v20.0 Lumen 浮光 */
const CACHE_NAME = 'clock-v20-lumen';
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

/* 跨域数据（天气 / 空气 / 资讯）网络优先，失败回退缓存；
   同源资源网络优先 + no-cache 校验，刷新即拿最新版，断网回退缓存 */
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  /* file:// 等非 http(s) 场景直接放行，避免本地预览被离线回退拦截 */
  if (!/^https?:/i.test(e.request.url)) return;

  let crossOrigin = false;
  try { crossOrigin = new URL(e.request.url).origin !== self.location.origin; } catch (err) {}

  if (crossOrigin) {
    e.respondWith(
      fetch(e.request).then(res => {
        if (res && res.status === 200 && res.type === 'basic') {
          const clone = res.clone();
          caches.open(CACHE_NAME).then(c => c.put(e.request, clone)).catch(() => {});
        }
        return res;
      }).catch(() => caches.match(e.request).then(hit => hit || new Response('Offline', { status: 503 })))
    );
    return;
  }

  e.respondWith(
    fetch(e.request, { cache: 'no-cache' }).then(res => {
      if (res && res.status === 200) {
        const clone = res.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(e.request, clone)).catch(() => {});
      }
      return res;
    }).catch(() =>
      caches.match(e.request).then(cached => cached || new Response('Offline', { status: 503 }))
    )
  );
});

/* 消息中心通知点击回到页面 */
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
      for (const client of list) {
        if ('focus' in client) return client.focus();
      }
      return self.clients.openWindow ? self.clients.openWindow('./index.html') : undefined;
    })
  );
});
