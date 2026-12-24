/* 온투의 크리스마스 수호대 — 그림 보관함 (서비스 워커)
   - a/ 폴더 그림은 이름에 내용 해시가 붙어 있어 바뀌지 않아요 → 한 번 받으면 기기에 보관하고 다음부터는 바로 꺼내 써요.
   - index.html 은 늘 새것을 먼저 받아 보고, 인터넷이 안 되면 보관해 둔 것을 써요.
   반 친구들이 한꺼번에 접속해도 두 번째부터는 인터넷을 거의 쓰지 않아서 덜 멈춰요. */
const CACHE='ontu-xmas-v1';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET')return;
  const url=new URL(req.url);if(url.origin!==location.origin)return;
  if(url.pathname.includes('/a/')){
    e.respondWith(caches.open(CACHE).then(async c=>{
      const key=url.origin+url.pathname,hit=await c.match(key);if(hit)return hit;
      const res=await fetch(req);if(res.ok)c.put(key,res.clone());return res}));
    return}
  if(req.mode==='navigate'||url.pathname.endsWith('/')||url.pathname.endsWith('index.html')){
    e.respondWith(fetch(req).then(res=>{if(res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(req,cp))}return res})
      .catch(()=>caches.match(req).then(r=>r||caches.match('./'))));
  }
});
