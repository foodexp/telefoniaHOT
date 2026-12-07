const CACHE = 'telefonia-05a64bc405';
const FILES = ["./", "Instalar no Windows.bat", "LEIA-ME.txt", "config.js", "icons/app.ico", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "icons/icon.svg", "icons/maskable-512.png", "index.html", "manifest.webmanifest", "vendor/fontawesome/css/all.min.css", "vendor/fontawesome/webfonts/fa-brands-400.woff2", "vendor/fontawesome/webfonts/fa-regular-400.woff2", "vendor/fontawesome/webfonts/fa-solid-900.woff2", "vendor/fontawesome/webfonts/fa-v4compatibility.woff2", "vendor/fonts/fonts.css", "vendor/fonts/inter-latin-300-normal.woff2", "vendor/fonts/inter-latin-400-normal.woff2", "vendor/fonts/inter-latin-500-normal.woff2", "vendor/fonts/inter-latin-600-normal.woff2", "vendor/fonts/inter-latin-700-normal.woff2", "vendor/fonts/inter-latin-800-normal.woff2", "vendor/fonts/jetbrains-mono-latin-500-normal.woff2", "vendor/fonts/jetbrains-mono-latin-700-normal.woff2", "vendor/supabase.js", "vendor/tailwind.css"];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('telefonia-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
// Rede primeiro (recebe atualizações); sem internet usa a cópia salva
self.addEventListener('fetch', e => {
    if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
    e.respondWith(fetch(e.request).then(r => {
        if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
        return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
