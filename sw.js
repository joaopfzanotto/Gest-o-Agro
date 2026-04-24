const CACHE_NAME = 'agro-pro-v1';
// Lista de arquivos vitais para salvar no cache e rodar offline
const urlsToCache = [
  './index.html',
  './manifest.json',
  './icon.png'
];

// Instalação: Salva arquivos no cache do celular
self.addEventListener('install', event => {
  self.skipWaiting(); // Ativa imediatamente
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        return cache.addAll(urlsToCache);
      })
  );
});

// Ativação: Limpa caches antigos
self.addEventListener('activate', event => {
  event.waitUntil(caches.claim());
});

// Interceptação: Responde com o cache se estiver offline
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Retorna do cache se encontrar, senão busca na rede internet
        return response || fetch(event.request);
      })
  );
});