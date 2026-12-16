// This game moved to /bluegrass-links/. Retire the old offline copy.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(caches.delete("pinhigh-v1").then(() => self.registration.unregister())));
