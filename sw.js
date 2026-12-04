const CACHE='docregistry-v9-1-7';
const FONT_CACHE='docregistry-fonts-v1';
const FONT_CSS='https://fonts.googleapis.com/css2?family=Inter:wght@400..700&family=Kantumruy+Pro:wght@400..700&display=swap';
const ASSETS=['./','./index.html','./app.js','./cloud.js','./office.js','./productivity.js','./manifest.webmanifest','./icon-192.png','./icon-512.png','./party-logo.png'];
const isFontURL=url=>{try{const u=new URL(url);return u.protocol==='https:'&&(u.href===FONT_CSS||u.hostname==='fonts.gstatic.com')}catch{return false}};
async function fetchFont(url){
  const cache=await caches.open(FONT_CACHE);
  const request=new Request(url,{mode:'cors',credentials:'omit',referrerPolicy:'no-referrer'});
  const hit=await cache.match(request);if(hit)return hit;
  const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),10000);
  try{const response=await fetch(request,{signal:controller.signal});if(!response.ok)throw Error('Font request failed: '+response.status);try{await cache.put(request,response.clone())}catch(err){console.warn('Font cache write:',err)}return response;}finally{clearTimeout(timer)}
}
let warming=null;
function warmFonts(){
  if(!warming)warming=warmFontAssets().finally(()=>{warming=null});
  return warming;
}
async function warmFontAssets(){
  const css=await fetchFont(FONT_CSS);const source=await css.text();
  const urls=[...new Set([...source.matchAll(/url\(\s*['"]?(https:\/\/fonts\.gstatic\.com\/[^)'"\s]+)['"]?\s*\)/g)].map(m=>m[1]))];
  if(!urls.length)throw Error('No downloadable font URLs');
  const results=await Promise.allSettled(urls.map(fetchFont));
  if(results.some(r=>r.status==='rejected'))throw Error('Some font assets are not cached; will retry when online');
}
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const c=await caches.open(CACHE);await c.addAll(ASSETS.map(url=>new Request(url,{cache:'reload'})));
  await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  const keys=await caches.keys();await Promise.all(keys.filter(k=>k.startsWith('docregistry-')&&k!==CACHE&&k!==FONT_CACHE).map(k=>caches.delete(k)));await self.clients.claim();
})()));
self.addEventListener('message',e=>{if(e.data==='warm-fonts')e.waitUntil(warmFonts().catch(()=>{}))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  if(isFontURL(e.request.url)){
    e.respondWith(fetchFont(e.request.url));return;
  }
  if(!e.request.url.startsWith(self.registration.scope))return;
  e.respondWith(caches.open(CACHE).then(async c=>{let r=await c.match(e.request);if(r)return r;try{return await fetch(e.request)}catch(err){if(e.request.mode==='navigate')return c.match('./index.html');throw err}}));
});
