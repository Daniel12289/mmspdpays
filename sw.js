// MMSPD Pays — minimal service worker.
// Its only job is to satisfy the browser's install criteria (a registered
// service worker + a web app manifest) so the "Install app" / "Add to Home
// Screen" prompt becomes available. It does not cache anything, so the app
// always loads fresh over the network.
self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  // Pass-through: just let the network handle every request as normal.
  event.respondWith(fetch(event.request));
});
