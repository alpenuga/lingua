const C='lingua-master-v38',AC='lingua-audio-v2',A=['./','./index.html','./app.js','./situations-data.js','./data-lessons.js','./data-words.js','./style.css','./manifest.webmanifest','./icon.svg'];

self.addEventListener('install',e=>{
  e.waitUntil(caches.open(C).then(c=>c.addAll(A)));
  self.skipWaiting();
});

self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>(x.startsWith('lingua-master-')&&x!==C)||(x.startsWith('lingua-audio-')&&x!==AC)).map(x=>caches.delete(x)))));
  self.clients.claim();
});

self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;

  // 1. Перехват и кэширование живой озвучки (Google TTS)
  if(e.request.url.includes('translate_tts')){
    e.respondWith(
      caches.open(AC).then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(res=>{
        if(res&&res.status===200)c.put(e.request,res.clone());
        return res;
      }).catch(()=>new Response('',{status:408})))));
    return;
  }

  // 2. Локальные файлы приложения
  if(new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});