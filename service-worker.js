/* LWNG Members Register — offline service worker.
   The app is entirely self-contained: all records live in this browser's
   localStorage and nothing is sent to any server. This worker only keeps the
   app shell (the page, manifest and icons) available with no network.
   To ship an update, bump CACHE_VERSION. Old caches are cleared automatically. */
var CACHE_VERSION = 'att-3';
var SHELL_FILES = ['./', './index.html', './manifest.json', './icons/icon-192.png', './icons/icon-512.png',
  './icons/icon-192-maskable.png', './icons/icon-512-maskable.png', './icons/apple-touch-icon.png', './icons/favicon-32.png'];

self.addEventListener('install', function(event){
  event.waitUntil(caches.open(CACHE_VERSION).then(function(c){ return c.addAll(SHELL_FILES); }).then(function(){ return self.skipWaiting(); }));
});
self.addEventListener('activate', function(event){
  event.waitUntil(caches.keys().then(function(names){
    return Promise.all(names.filter(function(n){ return n !== CACHE_VERSION; }).map(function(n){ return caches.delete(n); }));
  }).then(function(){ return self.clients.claim(); }));
});
/* Network-first so you get the latest version when online; cached copy when offline. */
self.addEventListener('fetch', function(event){
  if(event.request.method !== 'GET') return;
  var url = new URL(event.request.url);
  if(url.origin !== self.location.origin) return;
  event.respondWith(fetch(event.request).then(function(res){
    var copy = res.clone(); caches.open(CACHE_VERSION).then(function(c){ c.put(event.request, copy); }); return res;
  }).catch(function(){
    return caches.match(event.request).then(function(hit){ return hit || caches.match('./index.html'); });
  }));
});
