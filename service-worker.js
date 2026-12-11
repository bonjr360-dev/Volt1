const CACHE_NAME = "voltedge-v2";

const FILES_TO_CACHE = [
    "./",
    "./index.html",
    "./style.css",
    "./script.js",
    "./manifest.json",
    "./icons/icon-192.png",
    "./icons/icon-512.png"
];

// Install service worker
self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(FILES_TO_CACHE))
    );

    self.skipWaiting();
});

// Activate service worker
self.addEventListener("activate", event => {
    event.waitUntil(
        caches.keys().then(cacheNames =>
            Promise.all(
                cacheNames
                    .filter(name => name !== CACHE_NAME)
                    .map(name => caches.delete(name))
            )
        )
    );

    self.clients.claim();
});

// Fetch: serve from cache first, then refresh the cache in the background
// so updated files are picked up on the next visit without going stale.
self.addEventListener("fetch", event => {

    if (event.request.method !== "GET") return;

    const request = event.request;

    // Only handle same-origin requests
    if (new URL(request.url).origin !== self.location.origin) return;

    event.respondWith(

        caches.match(request).then(cachedResponse => {

            const networkFetch = fetch(request)
                .then(networkResponse => {
                    if (networkResponse && networkResponse.status === 200 &&
                        networkResponse.type === "basic") {
                        const copy = networkResponse.clone();
                        caches.open(CACHE_NAME)
                            .then(cache => cache.put(request, copy));
                    }
                    return networkResponse;
                })
                .catch(() => cachedResponse);

            return cachedResponse || networkFetch;

        })

    );

});
