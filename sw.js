const CACHE_NAME = 'misterios-v3';
const ASSETS = [
  './',
  './index.html',
  './style.css',
  './script.js',
  './additions.js',
  './manifest.json'
];

// Установка (скачиваем файлы в кэш)
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME)
      .then(c => c.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

// Активация (удаляем старые версии кэша, если они были)
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

// Перехват запросов (Network First)
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;

  e.respondWith(
    fetch(e.request)
      .then(resp => {
        // Если скачали из сети — сохраняем копию в кэш
        const copy = resp.clone();
        caches.open(CACHE_NAME).then(c => c.put(e.request, copy));
        return resp;
      })
      .catch(() => {
        // Если нет интернета — отдаем из кэша
        return caches.match(e.request).then(cached => {
          return cached || caches.match('./index.html');
        });
      })
  );
});

// Уведомления
self.addEventListener('push', (e) => {
  const data = e.data ? e.data.json() : { title: 'Misterios Block', body: 'Загляни в игру!' };
  e.waitUntil(self.registration.showNotification(data.title, {
    body: data.body,
    icon: 'icons/icon-192.png',
    badge: 'icons/icon-192.png',
    vibrate: [100, 50, 100]
  }));
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(clients.openWindow('./index.html'));
});