/**
 * TDUSA - Service Worker
 * Offline caching and performance optimization
 */

const VERSION = 'v2.2.0';
const STATIC_CACHE = `tdusa-static-${VERSION}`;
const DYNAMIC_CACHE = `tdusa-dynamic-${VERSION}`;
const IMAGE_CACHE = `tdusa-images-${VERSION}`;

// Assets to cache on install (best-effort: a missing file never blocks installation)
const STATIC_ASSETS = [
    '/',
    '/index.html',
    '/css/styles.css',
    '/js/main.js',
    '/manifest.json',
    '/favicon.ico',
    '/assets/favicon-32x32.png',
    '/assets/apple-touch-icon.png',
    '/assets/icon-192.png',
    '/assets/icon-512.png',
    '/assets/logo-icon.svg',
    '/data/content.json',
    '/data/committee.json',
    '/data/monitoring-committee.json',
    '/data/patrons.json',
    '/data/auditor.json',
    '/data/events.json',
    '/data/gallery.json',
    '/data/past-papers.json',
    '/data/vizhuthuhal.json',
    '/data/event-slide.json'
];

// Install event - cache static assets
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(STATIC_CACHE)
            .then((cache) => Promise.all(
                STATIC_ASSETS.map((asset) =>
                    fetch(asset, { cache: 'reload' })
                        .then((response) => (response && response.ok ? cache.put(asset, response) : undefined))
                        .catch(() => undefined)
                )
            ))
            .then(() => self.skipWaiting())
    );
});

// Activate event - clean old caches
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys()
            .then((cacheNames) => Promise.all(
                cacheNames
                    .filter((name) => name !== STATIC_CACHE && name !== DYNAMIC_CACHE && name !== IMAGE_CACHE)
                    .map((name) => caches.delete(name))
            ))
            .then(() => self.clients.claim())
    );
});

// Fetch event
self.addEventListener('fetch', (event) => {
    const { request } = event;
    const url = new URL(request.url);

    // Only handle same-origin GET requests
    if (request.method !== 'GET') return;
    if (!url.protocol.startsWith('http')) return;

    // Never intercept API calls, admin pages, or cross-origin requests (except fonts)
    if (url.origin !== self.location.origin) {
        if (isFontRequest(request)) {
            event.respondWith(cacheFirst(request, STATIC_CACHE));
        }
        return;
    }
    if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/admin')) {
        return;
    }

    if (isImageRequest(request)) {
        event.respondWith(cacheFirst(request, IMAGE_CACHE));
    } else if (isContentRequest(request)) {
        // HTML, JS, CSS, JSON data: always try the network first so admin edits show up immediately
        event.respondWith(networkFirst(request, DYNAMIC_CACHE));
    } else if (isFontRequest(request)) {
        event.respondWith(cacheFirst(request, STATIC_CACHE));
    } else {
        event.respondWith(staleWhileRevalidate(request, DYNAMIC_CACHE));
    }
});

// Cache-first strategy (for images and fonts)
async function cacheFirst(request, cacheName) {
    const cache = await caches.open(cacheName);
    const cached = await cache.match(request);

    if (cached) {
        return cached;
    }

    try {
        const response = await fetch(request);
        if (response && response.ok) {
            cache.put(request, response.clone());
        }
        return response;
    } catch (error) {
        console.error('[SW] Cache-first failed:', error);
        return new Response('Offline', { status: 503 });
    }
}

// Network-first strategy (for HTML, JS, CSS and JSON data)
async function networkFirst(request, cacheName) {
    const cache = await caches.open(cacheName);

    try {
        const response = await fetch(request);
        if (response && response.ok) {
            cache.put(request, response.clone());
        }
        return response;
    } catch (error) {
        const cached = await cache.match(request);
        if (cached) {
            return cached;
        }
        if (request.mode === 'navigate') {
            const shell = await caches.match('/index.html');
            if (shell) return shell;
        }
        return new Response('Offline', { status: 503 });
    }
}

// Stale-while-revalidate (for other same-origin resources)
async function staleWhileRevalidate(request, cacheName) {
    const cache = await caches.open(cacheName);
    const cached = await cache.match(request);

    const fetchPromise = fetch(request).then((response) => {
        if (response && response.ok) {
            cache.put(request, response.clone());
        }
        return response;
    }).catch(() => cached || new Response('Offline', { status: 503 }));

    return cached || fetchPromise;
}

// Helper functions
function isContentRequest(request) {
    const url = new URL(request.url);
    if (request.mode === 'navigate') return true;
    return url.pathname.endsWith('.html') ||
           url.pathname.endsWith('.css') ||
           url.pathname.endsWith('.js') ||
           url.pathname.endsWith('.json') ||
           url.pathname === '/' ||
           url.pathname === '/manifest.json';
}

function isImageRequest(request) {
    const url = new URL(request.url);
    return /\.(jpg|jpeg|png|gif|webp|svg|ico)$/i.test(url.pathname) ||
           url.pathname.includes('/assets/images/');
}

function isFontRequest(request) {
    const url = new URL(request.url);
    return url.hostname.includes('fonts.gstatic.com') ||
           url.hostname.includes('fonts.googleapis.com') ||
           /\.(woff|woff2|ttf|eot)$/i.test(url.pathname);
}

// Message handling from clients
self.addEventListener('message', (event) => {
    if (event.data === 'skipWaiting') {
        self.skipWaiting();
    }

    if (event.data === 'clearCache') {
        caches.keys().then((names) => {
            names.forEach((name) => caches.delete(name));
        });
    }
});

console.log('[SW] Service Worker loaded');
