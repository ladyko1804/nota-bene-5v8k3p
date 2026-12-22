const C='notabene-v83-app';
const ASSETS=['./','./index.html','./manifest.json?v=5','./icon-192.png?v=3','./icon-512.png?v=3','./icon-maskable-512.png?v=3','./icon-180.png?v=3','./icon.svg','./ear.png','./fonts/roboto-cyrillic.woff2','./fonts/roboto-latin.woff2'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(ASSETS)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==C}).map(function(k){caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
function timeoutFetch(req,ms){return new Promise(function(res,rej){var t=setTimeout(function(){rej(new Error('timeout'))},ms);fetch(req).then(function(r){clearTimeout(t);res(r)},function(e){clearTimeout(t);rej(e)})})}
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET')return;
  var url=e.request.url;
  if(url.indexOf('api.mymemory')>=0)return;
  var isPage = e.request.mode==='navigate' || /\.html(\?|$)/.test(url) || /nota-bene-5v8k3p\/$/.test(url) || /nota-bene-5v8k3p\/\?/.test(url);
  if(isPage){
    e.respondWith(fetch(e.request,{cache:'no-store'}).then(function(r){
      var cp=r.clone();caches.open(C).then(function(c){c.put('./index.html',cp).catch(function(){})});
      return r;
    }).catch(function(){
      return caches.match('./index.html').then(function(r){return r||caches.match(e.request)});
    }));
    return;
  }
  e.respondWith(timeoutFetch(e.request,3000).then(function(r){
    var cp=r.clone();caches.open(C).then(function(c){c.put(e.request,cp).catch(function(){})});
    return r;
  }).catch(function(){
    return caches.match(e.request).then(function(r){return r||caches.match('./index.html')});
  }));
});
