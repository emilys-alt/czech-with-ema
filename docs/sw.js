// Made by build.py. Saves the whole app on the device, then serves it from there.
const CACHE = 'ema-2ec3953cee', FILES = ["./", "index.html", "lessons.js", "clips.js", "app.js", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"];
addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache:'reload' }))))));
addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('ema-') && k !== CACHE).map(k => caches.delete(k))))));
addEventListener('fetch', e => { if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request, { ignoreSearch:true })).then(r => r || fetch(e.request))); });
