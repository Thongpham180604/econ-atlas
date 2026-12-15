/* Econ Atlas service worker: lets the site open offline after the first visit.
   Pages: network first (so updates show at once), cached copy when offline.
   Libraries and fonts from CDNs: cache first (they never change at a pinned version).
   Live data (OpenAlex, World Bank) is never cached. */
const V = "atlas-v2.5";
const CORE = ["./", "./index.html", "./en.html", "./manifest.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png"];
const CDN = /^https:\/\/(cdn\.jsdelivr\.net|cdnjs\.cloudflare\.com|unpkg\.com|fonts\.googleapis\.com|fonts\.gstatic\.com)\//;
self.addEventListener("install", e => { e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const r = e.request; if (r.method !== "GET") return;
  const u = new URL(r.url);
  if (u.origin === location.origin) {
    if (r.mode === "navigate" || /\.(html|webmanifest)$/.test(u.pathname) || u.pathname.endsWith("/")) {
      e.respondWith(fetch(r).then(res => { const c = res.clone(); caches.open(V).then(k => k.put(r, c)); return res; })
        .catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || caches.match("./index.html"))));
    } else {
      e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => { const c = res.clone(); caches.open(V).then(k => k.put(r, c)); return res; })));
    }
    return;
  }
  if (CDN.test(r.url)) {
    e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => { if (res.ok || res.type === "opaque") { const c = res.clone(); caches.open(V).then(k => k.put(r, c)); } return res; })));
  }
});
