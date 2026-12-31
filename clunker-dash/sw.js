// The game moved to tv.clunkerdash.com. This takes over from the offline worker that games installed from the old address
// still have, and sends every page they open on to the new address. It leaves their saved files alone.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.mode==='navigate')e.respondWith(Response.redirect(e.request.url.replace(self.registration.scope,'https://tv.clunkerdash.com/')));
});
