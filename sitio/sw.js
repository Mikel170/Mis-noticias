// Guarda la página y los últimos datos para poder leerlos sin conexión.
const CACHE = "noticias-v1";
const BASE = ["./", "index.html", "data.json", "historial.json", "manifest.webmanifest", "icono.png"];
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => Promise.allSettled(BASE.map(u => c.add(u))))); });
self.addEventListener("activate", e => e.waitUntil(clients.claim()));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  const propio = u.origin === location.origin;
  const datos = ["dolarapi.com", "api.argentinadatos.com", "apis.datos.gob.ar"].includes(u.hostname);
  if (e.request.method !== "GET" || !(propio || datos)) return;
  const clave = propio ? u.origin + u.pathname : e.request.url;
  // Primero internet; si falla, lo guardado.
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copia = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(clave, copia))); }
    return r;
  }).catch(async () => (await caches.match(clave, {ignoreSearch: propio})) || Response.error()));
});
