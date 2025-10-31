self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',()=>self.clients.claim());
self.addEventListener('push',e=>{
  let payload={};
  try{payload=e.data.json();}catch(err){payload={title:'TimeBlocker',body:'Check your schedule'}};
  e.waitUntil(self.registration.showNotification(payload.title,{body:payload.body}));
});