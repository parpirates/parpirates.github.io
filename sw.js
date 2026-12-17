// Bluegrass Pixel Co. app: always tries the internet first so updates show up right away,
// and falls back to the saved copy so games you've already opened still play offline.
const CACHE = "bp-app-v1";
const CORE = ["/", "/offline.html", "/manifest.webmanifest", "/img/logo.svg", "/favicon.svg", "/lib/bug.js", "/lib/app.js"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith("bp-app-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== location.origin || r.headers.has("range") || u.pathname === "/bugs.html") return;
  const nav = r.mode === "navigate";
  // Pages are saved without their ?options, so one copy covers every link to them.
  const key = nav ? u.origin + u.pathname : r;
  e.respondWith(
    fetch(r).then(res => {
      if (res.status === 200 && res.type === "basic" && !res.redirected) {
        const copy = res.clone();
        e.waitUntil(caches.open(CACHE).then(c => c.put(key, copy)).catch(() => {}));
      }
      return res;
    }).catch(async () => {
      const c = await caches.open(CACHE);
      return (await c.match(key)) || (nav && (await c.match("/offline.html"))) || Response.error();
    })
  );
});
