// واجهة Ohda دون اتصال: الشبكة أولا، والنسخة المحفوظة عند انقطاعها. البيانات (POST) لا تحفظ أبدا.
const CACHE = 'ohda-v1';
const SHELL = ['./', 'index.html', 'app.js', 'xlsx.js', 'config.js', 'ohda.css', 'logo.svg', 'manifest.json', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(ks => Promise.all(ks.filter(k => k.startsWith('ohda-') && k !== CACHE).map(k => caches.delete(k))))
  .then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || !u.href.startsWith(self.registration.scope)) return;
  e.respondWith(fetch(r.url, { cache: 'no-cache' })
    .then(res => { if (res.ok) { const copy = res.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(r, copy))); } return res; })
    .catch(() => caches.open(CACHE).then(c => c.match(r, { ignoreSearch: true })).then(hit => hit || Response.error())));
});
