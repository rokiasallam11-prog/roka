// زوّدي الرقم ده (v3, v4...) كل مرة تغيّري ملفات التطبيق، عشان التحديث يوصلك
const CACHE_NAME = "ishara-app-v3";

const FILES_TO_CACHE = [
    "./",
    "./index.html",
    "./letters.html",
    "./words.html",
    "./quiz.html",
    "./style.css",
    "./script.js",
    "./manifest.json"
];

// حفظ الملفات الأساسية
self.addEventListener("install", function(event) {
    event.waitUntil(
        caches.open(CACHE_NAME).then(function(cache) {
            return cache.addAll(FILES_TO_CACHE);
        })
    );

    self.skipWaiting();
});

// تفعيل النسخة الجديدة
self.addEventListener("activate", function(event) {
    event.waitUntil(
        caches.keys().then(function(cacheNames) {
            return Promise.all(
                cacheNames.map(function(cacheName) {
                    if (cacheName !== CACHE_NAME) {
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );

    self.clients.claim();
});

// حفظ الصور والملفات عند تحميلها
self.addEventListener("fetch", function(event) {
    if (event.request.method !== "GET") return;

    const url = new URL(event.request.url);

    if (url.origin !== self.location.origin) return;

    event.respondWith(
        caches.match(event.request).then(function(cachedResponse) {
            if (cachedResponse) {
                return cachedResponse;
            }

            return fetch(event.request).then(function(response) {
                if (response.ok) {
                    const responseCopy = response.clone();

                    caches.open(CACHE_NAME).then(function(cache) {
                        cache.put(event.request, responseCopy);
                    });
                }

                return response;
            });
        })
    );
});