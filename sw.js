// 服務工作者（Service Worker）：首次開啟時把所有檔案存入手機，之後即使沒有網絡也能使用。
// 更新網頁內容後，請把下面的版本號加一（例如 v2），手機才會下載新版本。
const CACHE_NAME = "zhconv-v3";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./lib/opencc-full.js",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(ASSETS.map((asset) => new Request(asset, { cache: "reload" }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys
        .filter((k) => /^zhconv-v\d+$/.test(k) && k !== CACHE_NAME)
        .map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// 先讀手機內的快取（最快、可離線）；快取沒有才上網取得。
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request, { cacheName: CACHE_NAME, ignoreSearch: true })
      .then((cached) => cached || fetch(event.request))
  );
});
