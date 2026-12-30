// Keeps the app's own files on the device so it opens fast and also without a connection.
// Pages always come from the network first, so an update shows at once. Ads and sign-in are never stored here.
const C='iww-1';
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['/','vendor/d3-array.min.js','vendor/d3-geo.min.js','vendor/topojson-client.min.js','vendor/supabase.js','vendor/rubik-latin-wght-normal.woff2','vendor/rubik-latin-ext-wght-normal.woff2','geo/low.json','geo/earth.jpg','icons/192.png'])))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin)return;
  const save=x=>{if(x.ok&&x.type==='basic'){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put(u.pathname,y)).catch(()=>{}))}return x};
  if(r.mode==='navigate')return e.respondWith(fetch(r).then(save).catch(async()=>await caches.match(u.pathname)||await caches.match('/')||Response.error()));
  if(/^\/(vendor|geo|icons)\//.test(u.pathname)){
    const net=fetch(r).then(save);net.catch(()=>{});e.waitUntil(net.catch(()=>{}));
    e.respondWith(caches.match(u.pathname).then(x=>x||net));
  }
});
