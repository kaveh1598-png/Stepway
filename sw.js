// Smart Sandero v37 Service Worker
var CACHE_NAME='sandero-v37';
var URLS=['./','./index.html','./nav.html','./manifest.webmanifest','./version.txt','./icon.png','./icon-512.png','./README.txt','./HANDOFF.txt'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(CACHE_NAME).then(function(c){return c.addAll(URLS)}));self.skipWaiting();});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==CACHE_NAME}).map(function(k){return caches.delete(k)}))}));self.clients.claim();});
self.addEventListener('fetch',function(e){e.respondWith(caches.match(e.request).then(function(r){return r||fetch(e.request)}));});
