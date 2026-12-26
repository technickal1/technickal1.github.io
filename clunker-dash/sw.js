// The game moved to /clunker-dash-tv/. This takes over from the offline worker that games installed from the old address
// still have, and sends every request on to the new address, also without the internet (the new worker has the files).
// It leaves the saved files alone: the new worker shares them and clears the old ones itself.
const moved=u=>u.replace('/clunker-dash/','/clunker-dash-tv/');
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
  e.respondWith(r.mode==='navigate'?Response.redirect(moved(r.url)):fetch(moved(r.url),{cache:r.cache==='only-if-cached'?'default':r.cache}));
});
