const CACHE='microguia-v0516';
const FILES=['./','./index.html','./manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png','./apple-touch-icon.png','./favicon-32.png',
'./media/preview/adultos.webp','./media/preview/pediatria.webp','./media/preview/material.webp','./media/preview/no-hacer.webp','./media/preview/transport.webp','./media/preview/cateter-procedimiento.webp','./media/preview/cateter-no-hacer.webp','./media/preview/snc-lcr.webp','./media/preview/snc-lumbar.webp','./media/preview/snc-externa.webp','./media/preview/snc-interna.webp',
...Array.from({length:10},(_,i)=>'./assets/sindrome-'+(i+1)+'.png'),...Array.from({length:6},(_,i)=>'./assets/snc-menu-'+(i+1)+'.webp'), './assets/resp-aspirado.webp',...['resp-aspirado-procedimiento','resp-aspirado-no-hacer','resp-aspirado-transporte','resp-enjuague-procedimiento','resp-enjuague-no-hacer','resp-enjuague-transporte','resp-esputo-procedimiento','resp-esputo-no-hacer','resp-esputo-transporte'].map(n=>'./media/preview/'+n+'.webp')];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('microguia-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{const request=event.request;
 if(request.method!=='GET'||request.headers.has('range')||new URL(request.url).pathname.endsWith('.mp4'))return;
 if(request.mode==='navigate'){event.respondWith(fetch(request).catch(()=>caches.match('./index.html')));return;}
 event.respondWith(caches.match(request).then(cached=>cached||fetch(request).then(resp=>{
  if(resp.ok && new URL(request.url).origin===self.location.origin){const clone=resp.clone();caches.open(CACHE).then(cache=>cache.put(request,clone)).catch(()=>{});}return resp;
 })));
});
self.addEventListener('message',e=>{if(e.data==='SKIP_WAITING')self.skipWaiting()});
