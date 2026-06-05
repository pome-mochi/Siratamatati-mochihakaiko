const CACHE_NAME = "connect-puzzle-game-v20260605-3";
const APP_SHELL = [
  "./",
  "./index.html",
  "./Connect_Puzzle_Todai98Q6_fixed_v3.html",
  "./manifest.json",
  "./app-icon.png"
];

self.addEventListener("install",event=>{
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache=>cache.addAll(APP_SHELL))
      .then(()=>self.skipWaiting())
  );
});

self.addEventListener("activate",event=>{
  event.waitUntil(
    caches.keys()
      .then(keys=>Promise.all(keys.filter(key=>key!==CACHE_NAME).map(key=>caches.delete(key))))
      .then(()=>self.clients.claim())
  );
});

function cacheableResponse(response){
  return response && (response.ok || response.type === "opaque");
}

async function networkThenCache(request){
  const cache = await caches.open(CACHE_NAME);
  const response = await fetch(request);
  if(cacheableResponse(response))cache.put(request,response.clone());
  return response;
}

self.addEventListener("fetch",event=>{
  if(event.request.method !== "GET")return;

  if(event.request.mode === "navigate"){
    event.respondWith(
      networkThenCache(event.request)
        .catch(()=>caches.match("./Connect_Puzzle_Todai98Q6_fixed_v3.html"))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request)
      .then(cached=>cached || networkThenCache(event.request))
      .catch(()=>new Response("",{status:504,statusText:"Offline"}))
  );
});

