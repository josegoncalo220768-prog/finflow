// Service worker mínimo: permite instalar o app. Sempre busca da rede
// para que index.html e dados.json estejam sempre atualizados.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) { e.respondWith(fetch(e.request)); });
