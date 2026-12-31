const C='balanca-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.json','icone-192.png','icone-512.png','produtos.json'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.location.origin))return;
 // a lista de precos nunca vem da copia guardada: sem internet o app avisa 'Sem conexao'
 if(r.url.split('?')[0].endsWith('produtos.json'))return;
 e.respondWith(fetch(r).then(res=>{if(res.ok){const k=r.url.split('?')[0],copia=res.clone();caches.open(C).then(c=>c.put(k,copia))}return res})
 .catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||Response.error())))});