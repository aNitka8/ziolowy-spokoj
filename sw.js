const CACHE = 'zs-0.19.1';
const FILES = ['./', 'index.html', 'css/style.css', 'js/days.js', 'js/dzis.js', 'js/alerts.js', 'js/herbs.js', 'js/herbs2.js', 'js/content.js', 'js/content2.js', 'js/content3.js', 'js/images.js', 'js/akupresura.js', 'js/banki.js', 'js/ald-foods.js', 'js/ald-micro.js', 'js/ald-nutri.js', 'js/ald-care.js', 'js/ald-symptoms.js', 'js/ald-labels.js', 'js/ald-plu.js', 'js/ald-health.js', 'js/ald-flour.js', 'js/ald-guide.js', 'js/aldona.js', 'js/sposoby.js', 'js/pomoc.js', 'fonts/lora-latin.woff2', 'fonts/lora-latin-ext.woff2', 'js/ph-icons.js', 'js/app.js', 'manifest.webmanifest', 'icons/akupresura-ikona.png', 'icons/ziolowy-spokoj-192.png', 'icons/ziolowy-spokoj-512.png', 'icons/ziolowy-spokoj-maskable-192.png', 'icons/ziolowy-spokoj-maskable-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('zs-') && x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; }).catch(() => caches.match(e.request)));
});
