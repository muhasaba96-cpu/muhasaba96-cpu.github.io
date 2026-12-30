const CACHE = 'muhasaba-v16';
const FILES = ["./", "index.html", "app.css", "html2pdf.bundle.min.js", "manifest.webmanifest", "privacy.html", "amiri-arabic-400-normal.woff2", "amiri-arabic-700-normal.woff2", "amiri-latin-400-normal.woff2", "amiri-latin-700-normal.woff2", "tajawal-arabic-400-normal.woff2", "tajawal-arabic-500-normal.woff2", "tajawal-arabic-700-normal.woff2", "tajawal-arabic-800-normal.woff2", "tajawal-arabic-900-normal.woff2", "tajawal-latin-400-normal.woff2", "tajawal-latin-500-normal.woff2", "tajawal-latin-700-normal.woff2", "tajawal-latin-800-normal.woff2", "tajawal-latin-900-normal.woff2", "logo.png", "muamalat.js", "pdf.js", "icon-192.png", "icon-512.png", "maskable-512.png"];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
// الشبكة أولاً عشان التحديثات توصل، ولو مفيش نت نستخدم النسخة المحفوظة
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.location.origin)) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
