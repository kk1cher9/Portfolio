const CACHE="portfolio-v4-uk";
const ASSETS=["./", "index.html","style.css", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "icons/apple-touch-icon.png", "works/01-neverlie-2011.webp", "works/02-lovers-quarrel.webp", "works/03-creativity.webp", "works/04-japan.webp", "works/05-yehor-kirdan.webp", "works/06-ohayou.webp", "works/07-design.webp", "works/08-reveal.webp", "works/09-summer-collection.webp", "works/10-summer-collection-2.webp", "works/11-design-hard.webp", "works/12-collection-new.webp", "works/13-summer-drop-sale.webp", "works/14-summer-drop-2.webp", "works/15-nl-stockholm.webp", "works/16-pacifik.webp", "works/17-lumos.webp", "works/app-2.webp", "works/app.webp", "works/brumos.webp", "works/cinema-2.webp", "works/cinema.webp", "works/coffee.webp", "works/fashion-festival-2.webp", "works/fashion-festival.webp", "works/fashion-for-those.webp", "works/fashion.webp", "works/grind.webp", "works/merch.webp", "works/move-on.webp", "works/now-or-never-2.webp", "works/now-or-never-3.webp", "works/now-or-never.webp", "works/protect-water.webp", "works/velel.webp", "works/vintage.webp", "works/water-banner.webp", "works/water-story.webp", "works/website.webp", "works/zenel.webp"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const req=e.request;if(req.method!=="GET")return;
  const url=new URL(req.url);
  // Google Fonts: stale-while-revalidate
  if(url.hostname.endsWith("fonts.googleapis.com")||url.hostname.endsWith("fonts.gstatic.com")){
    e.respondWith(caches.open(CACHE).then(c=>c.match(req).then(hit=>{const net=fetch(req).then(r=>{c.put(req,r.clone());return r}).catch(()=>hit);return hit||net})));return;
  }
  if(url.origin!==location.origin)return;
  // pages: network first, fallback to cache
  if(req.mode==="navigate"){e.respondWith(fetch(req).then(r=>{const cp=r.clone();caches.open(CACHE).then(c=>c.put("index.html",cp));return r}).catch(()=>caches.match("index.html")));return}
  // assets: cache first
  e.respondWith(caches.match(req).then(hit=>hit||fetch(req).then(r=>{const cp=r.clone();caches.open(CACHE).then(c=>c.put(req,cp));return r})));
});
