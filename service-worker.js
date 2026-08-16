const CACHE_NAME = 'toy-haven-cache-v2';
const STATIC_ASSETS = [
  './',
  './index.html',
  './products.html',
  './cart.html',
  './checkout.html',
  './wishlist.html',
  './support.html',
  './css/styles.css',
  './js/common.js',
  './js/products.js',
  './js/cart.js',
  './js/checkout.js',
  './js/wishlist.js',
  './js/support.js',
  './favicon.svg',
  './manifest.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS))
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(
      keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
    ))
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
