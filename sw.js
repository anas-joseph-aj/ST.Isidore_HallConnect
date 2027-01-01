const CACHE = "hall-admin-v16";
const ASSETS = [
  "./", "./index.html", "./styles.css?v=6", "./app.js?v=7",
  "./manifest.webmanifest?v=5", "./icon-192.png", "./icon-512.png", "./icon.svg",
  "./customer/", "./customer/index.html", "./customer/styles.css?v=13",
  "./customer/app.js?v=14", "./customer/manifest.webmanifest"
];

self.addEventListener("install", event => {
  const assets = ASSETS.map(asset => new Request(new URL(asset, self.registration.scope), { cache: "reload" }));
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(assets)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  event.respondWith(caches.match(event.request).then(result => result || fetch(event.request)));
});
