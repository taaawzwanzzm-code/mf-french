const CACHE='mf-cache-507';
const ASSETS='mf-assets-v1'; 
const MEDIA='mf-media-v3'; /* Stage447: purge old cached audio so no pre-female-voice clip can play from phone cache */; 
const CORE=['index.html' ,'css/style.min.css?v=507','js/app.min.js?v=507','js/boot-head.js?v=507','js/boot-auth.js?v=507','js/boot-route.js?v=507','data/meta.js?v=507','assets/logo-mf-book-xs.png?v=507','assets/photos/welcome-eiffel-mobile500.webp','app-manifest.webmanifest?v=507'] ;
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(async c=>{
 const critical=CORE.filter(u=>/^(index\.html|css\/style\.min\.css|js\/(app\.min|boot-head|boot-route)\.js|data\/meta\.js)/.test(u));
 const assets=await caches.open(ASSETS);
 await Promise.all(critical.map(async u=>{
  if(u==='index.html')return c.add(new Request(u,{cache:'reload'}));
  if(await assets.match(u))return;
  const res=await fetch(u);if(!res.ok)throw new Error(u+' '+res.status);
  await assets.put(u,res)}));
 await Promise.allSettled(CORE.filter(u=>!critical.includes(u)).map(async u=>{
  if(/[?&]v=\d+/.test(u)){if(!(await assets.match(u))){const r=await fetch(u);if(r.ok)await assets.put(u,r)}}
  else await c.add(u)}));
}).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil((self.registration.navigationPreload?self.registration.navigationPreload.enable():Promise.resolve()).then(()=>caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('mf-')&&k!==CACHE&&k!==MEDIA&&k!==ASSETS&&k!=='mf-freedict').map(k=>caches.delete(k))))).then(()=>Promise.all([caches.open(MEDIA),caches.open(ASSETS)])).then(async cs=>{for(const c of cs){const ks=await c.keys();await Promise.all(ks.filter(r=>/(logo|favicon|icon|mf-francais)[^/]*\.(png|ico)$/.test(new URL(r.url).pathname)).map(r=>c.delete(r)))}}).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const url=new URL(e.request.url);
 if(url.origin!==self.location.origin)return; 
 if(url.pathname.startsWith('/__/'))return;
 if(url.pathname.includes('/data/bigdict/')&&url.pathname.endsWith('.txt'))return;  
 const isAsset=/\.(mp3|mp4|png|jpg|jpeg|webp|svg|woff2?|ttf)$/i.test(url.pathname);
 const stamped=/[?&]v=\d+/.test(url.search)&&/\.(js|css|png|jpg|jpeg|webp|svg)$/i.test(url.pathname);  
 if(isAsset||stamped){ 
  const range=e.request.headers.get('range');
  if(range&&isAsset){let bgDone;e.waitUntil(new Promise(r=>bgDone=r));
   e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(async hit=>{
   if(!hit){const net=fetch(e.request).catch(()=>new Response('',{status:504,statusText:'Offline'}));
    if(/\.mp3$/i.test(url.pathname))fetch(url.href).then(async res=>{
     if(res.status!==200||(+res.headers.get('content-length')||0)>10486760)return;
     const c=await caches.open(MEDIA);await c.put(url.href,res);
     const ks=await c.keys();let over=ks.length-400;
     for(const r of ks){if(over<=0)break;
      if(/hero-eiffel[^/]*\.webp$/.test(new URL(r.url).pathname))continue;
      await c.delete(r);over--}}).catch(()=>{}).then(bgDone,bgDone);
    else bgDone();
    return net}
   bgDone();
   const buf=await hit.arrayBuffer();const m=/bytes=(\d*)-(\d*)/.exec(range);
   let start,end;
   if(m&&!m[1]&&m[2]){const n=+m[2];start=Math.max(0,buf.byteLength-n);end=buf.byteLength-1}
   else{start=m&&m[1]?+m[1]:0;end=m&&m[2]?Math.min(+m[2],buf.byteLength-1):buf.byteLength-1}
   if(start>=buf.byteLength||start>end)return new Response('',{status:416,headers:{'Content-Range':'bytes */'+buf.byteLength}});
   return new Response(buf.slice(start,end+1),{status:206,headers:{
    'Content-Type':hit.headers.get('Content-Type')||'application/octet-stream',
    'Content-Range':`bytes ${start}-${end}/${buf.byteLength}`,
    'Content-Length':String(end-start+1),'Accept-Ranges':'bytes'}})}).catch(()=>{bgDone();return new Response('',{status:504,statusText:'Offline'})}));
   return}
  e.respondWith(caches.match(e.request,{ignoreSearch:!stamped}).then(hit=>{
   if(hit)return hit;
   const net=fetch(e.request).then(res=>{
    const len=+res.headers.get('content-length')||0;
    if(res.status===200&&!e.request.headers.get('range')&&len<=10486760){
     const copy=res.clone();caches.open(stamped?ASSETS:MEDIA).then(async c=>{await c.put(e.request,copy);
      {const ks=await c.keys();const cap=stamped?120:400;let over=ks.length-cap;const keep=/\/(app\.min\.js|auth\.min\.js|auth-config\.js|boot-[a-z]+\.js|style\.min\.css|meta\.js|logo-mf-book-sm\.png|hero-eiffel[^/]*\.webp)$/;for(const r of ks){if(over<=0)break;if(keep.test(new URL(r.url).pathname))continue;await c.delete(r);over--}}}).catch(()=>{})}
    return res});
   if(stamped&&/\.(js|css)$/i.test(url.pathname)){
    return net.catch(async()=>await caches.match(e.request,{ignoreSearch:true})
      ||new Response('',{status:504,statusText:'Offline'}))}
   return net.catch(async()=>stamped
    ?await caches.match(e.request,{ignoreSearch:true})||new Response('',{status:504,statusText:'Offline'})
    :new Response('',{status:504,statusText:'Offline'}))}));
  return;
 }
 const rawNet=url.pathname.endsWith('version.json')
  ?fetch(url.href,{cache:'no-store'})
  :(e.preloadResponse?e.preloadResponse.then(r=>r||fetch(url.href,{cache:'no-cache',credentials:'same-origin'})):fetch(url.href,{cache:'no-cache',credentials:'same-origin'}));
 const net=rawNet.then(res=>{
   if(res.ok&&!url.pathname.endsWith('version.json')){const copy=res.clone();caches.open(CACHE).then(c=>c.put(url.searchParams.has('mfbuild')?'index.html':e.request,copy)).catch(()=>{})}
   return res});
 const timed=e.request.mode==='navigate'
  ?Promise.race([net,new Promise((_,rej)=>setTimeout(()=>rej(new Error('slow')),url.searchParams.has('mfbuild')?10000:1200))])
  :net;
 e.respondWith(timed.catch(()=>caches.match(e.request,{ignoreSearch:true}).then(async hit=>{
    if(hit)return hit;
    if(e.request.mode==='navigate'){
     const shell=await caches.match('index.html');
     if(shell)return shell;
     try{return await net}catch(_){}
     return new Response('<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><title>Mafrench-Online</title><p>الموقع مش متاح من غير نت لسه — افتحه مرة وانت متصل وبعدين هيشتغل من غير نت.</p>',{status:504,headers:{'Content-Type':'text/html; charset=utf-8'}})}
    return new Response('',{status:504,statusText:'Offline'});})));
});
