// Minimal service worker so the app can be installed to the home screen.
// It doesn't cache anything: the page always loads fresh from the network.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
