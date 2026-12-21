// Cântece de Chitară: aplicația merge și fără semnal.
// Pagina și config.js se iau întâi de pe internet (ca să vezi mereu ultima versiune),
// iar din copia de pe telefon doar când nu ai semnal. Iconițele și fonturile se țin în cache.
const CACHE = "cantece-v8";
const SHELL = ["./", "index.html", "config.js", "manifest.webmanifest", "icons/icon-192.png", "icons/apple-touch-icon.png"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
function fresh(req) {
  return caches.open(CACHE).then(c =>
    Promise.race([
      fetch(req, {cache: "no-store"}).then(r => { if (r.ok) c.put(req, r.clone()); return r; }),
      new Promise((_, rej) => setTimeout(rej, 4000))
    ]).catch(() => c.match(req, {ignoreSearch: true}).then(hit => hit || c.match("index.html")))
  );
}
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.hostname.endsWith("google.com") || u.hostname.endsWith("googleusercontent.com")) return;
  const own = u.origin === location.origin;
  if (e.request.mode === "navigate" || (own && /(\/|\.html|config\.js)$/.test(u.pathname))) { e.respondWith(fresh(e.request)); return; }
  // restul: întâi din cache, apoi actualizat din rețea pentru data viitoare
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(e.request, {ignoreSearch: own});
    const net = fetch(e.request).then(r => { if (r.ok || r.type === "opaque") c.put(e.request, r.clone()); return r; }).catch(() => hit);
    return hit || net;
  }));
});
