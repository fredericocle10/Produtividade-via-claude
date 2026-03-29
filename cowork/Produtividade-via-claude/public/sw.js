const CACHE_NAME = 'sg-produtividade-v2';
const STATIC_ASSETS = [
    '/',
    '/index.html',
    '/dados-atividades.js',
    '/manifest.json',
    '/icons/icon-192.png',
    '/icons/icon-512.png'
];

const CDN_ASSETS = [
    'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap',
    'https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js',
    'https://www.gstatic.com/firebasejs/10.12.0/firebase-auth-compat.js',
    'https://cdn.jsdelivr.net/npm/chart.js@4.5.1',
    'https://cdn.sheetjs.com/xlsx-0.20.1/package/dist/xlsx.full.min.js'
];

// Install: cache static + CDN assets
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => {
            return cache.addAll([...STATIC_ASSETS, ...CDN_ASSETS]);
        }).then(() => self.skipWaiting())
    );
});

// Activate: clean old caches
self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(keys =>
            Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
        ).then(() => self.clients.claim())
    );
});

// Fetch: network-first for API/Firestore, cache-first for assets
self.addEventListener('fetch', event => {
    const url = new URL(event.request.url);

    // Skip non-GET requests
    if (event.request.method !== 'GET') return;

    // Firestore API & auth: network-only (don't cache auth/data calls)
    if (url.hostname.includes('firestore.googleapis.com') ||
        url.hostname.includes('securetoken.googleapis.com') ||
        url.hostname.includes('identitytoolkit.googleapis.com')) {
        return;
    }

    // Google Fonts files (woff2): cache-first (they never change)
    if (url.hostname === 'fonts.gstatic.com') {
        event.respondWith(
            caches.match(event.request).then(cached => cached || fetch(event.request).then(resp => {
                const clone = resp.clone();
                caches.open(CACHE_NAME).then(c => c.put(event.request, clone));
                return resp;
            }))
        );
        return;
    }

    // Static assets & CDN: stale-while-revalidate
    event.respondWith(
        caches.match(event.request).then(cached => {
            const fetchPromise = fetch(event.request).then(resp => {
                if (resp && resp.status === 200) {
                    const clone = resp.clone();
                    caches.open(CACHE_NAME).then(c => c.put(event.request, clone));
                }
                return resp;
            }).catch(() => {
                // Network failed, cached version is all we have
                return cached;
            });
            // Return cached immediately, update in background
            return cached || fetchPromise;
        })
    );
});

// Listen for sync queue messages from the app
self.addEventListener('message', event => {
    if (event.data && event.data.type === 'CACHE_UPDATED') {
        // Bump cache version if needed
        console.log('[SW] Cache update acknowledged');
    }
});
