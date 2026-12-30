/* AOB Breaking service worker: keeps the app shell for quick starts; never caches data (that always comes live from Supabase). */
const SHELL = "aob-shell-v4";
const FILES = ["./", "index.html", "supabase.js", "manifest.webmanifest", "icon-192.png", "apple-touch-icon.png", "story/", "story/index.html", "story/manifest.webmanifest", "story/icon-192.png", "story/apple-touch-icon.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(SHELL).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== SHELL).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return; /* Supabase and pictures: straight to the network */
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(SHELL).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request)));
});
