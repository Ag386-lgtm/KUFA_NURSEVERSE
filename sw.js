const CACHE_NAME = 'nursing-app-v1';
const urlsToCache = [
  './',
  './index.html',
  './style.css',
  './script.js',
  './data.js',
  './manifest.json'
  // يمكنك إضافة مسارات الصور هنا لاحقاً إذا أردت أن تعمل بدون إنترنت
];

// تثبيت التطبيق وحفظ الملفات
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        return cache.addAll(urlsToCache);
      })
  );
});

// تشغيل التطبيق وجلب الملفات من الذاكرة
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        if (response) {
          return response; // إرجاع الملف من الذاكرة
        }
        return fetch(event.request); // جلب من الإنترنت إذا لم يكن موجوداً
      })
  );
});

// تحديث الذاكرة عند وجود إصدار جديد
self.addEventListener('activate', event => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});
