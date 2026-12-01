// guarda o app no celular pra abrir rápido e funcionar sem internet
const CACHE='minhas-notas-v2';
const FILES=['./','index.html','manifest.json','icone-192.png','icone-512.png','img/fundo.jpg',
 'img/p-azul.png','img/p-roxo.png','img/p-cinza.png','img/p-vermelho.png','img/p-magenta.png','img/p-violeta.png',
 'img/i-treino.png','img/i-ingles.png','img/i-codigo.png','img/i-compra.png','img/i-remedio.png','img/i-coroa.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp)).catch(()=>{});return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))));
});
