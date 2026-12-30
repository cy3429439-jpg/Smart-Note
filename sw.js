const CACHE = "smart-notes-v3";

const files = [
    "./",
    "./index.html",
    "./css/style.css",
    "./js/script.js",
    "./images/logo.svg",
    "./images/icon-192.png",
    "./images/icon-512.png",
    "./manifest.json"
];

self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(CACHE).then(cache => {
            return cache.addAll(files);
        })
    );
});

self.addEventListener("fetch", event => {
    event.respondWith(
        fetch(event.request).catch(() => {
            return caches.match(event.request);
        })
    );
});
