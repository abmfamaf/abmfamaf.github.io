/* Apunteca FAMAF · ABM — funciona sin conexión para lo que ya visitaste.
   Páginas y datos: primero la red (siempre lo último), si no hay conexión, la copia guardada.
   CSS, JS con versión, imágenes y fuentes: primero la copia guardada. */
const V = 'abm-famaf-v4';
const BASE = ['/', '/manifest.webmanifest', '/img/logo-abm-famaf-oficial.png', '/img/logo-abm-famaf.webp', '/icon-192.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(BASE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;           // Apps Script, Drive, CDN: siempre por la red
  const estatico = /\.(css|js|png|webp|svg|jpg|woff2|ico)$/.test(u.pathname) && !u.pathname.endsWith('/sw.js');
  if (estatico) {
    e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => { if (res.ok) { const c = res.clone(); caches.open(V).then(x => x.put(r, c)); } return res; })));
    return;
  }
  e.respondWith(fetch(r).then(res => { if (res.ok) { const c = res.clone(); caches.open(V).then(x => x.put(r, c)); } return res; })
    .catch(() => caches.match(r).then(m => m || caches.match('/'))));
});
