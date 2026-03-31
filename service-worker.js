const CACHE_NAME = "temp-app-v1";

const urlsToCache = [
  "/",
  "/index.html",
  "/style.css",
  "/main.js",
  "/firebaseConfig.js",
  "https://cdn.jsdelivr.net/npm/chart.js",
];

// instala e salva no cache
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(urlsToCache);
    })
  );
});

// responde requisições
self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});
