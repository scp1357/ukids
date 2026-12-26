/* 하늘영광교회 유치부 · 입구 페이지 서비스 워커
   휴대폰에 ‘홈 화면에 추가(앱 설치)’를 할 수 있게 해 주고, 입구 화면과 아이콘을 기억해 둬요.
   내용(웹앱)은 늘 인터넷에서 새로 불러와요. 이 파일을 고치면 CACHE 이름의 숫자를 하나 올려 주세요. */
const CACHE = 'ukids-v1';
const SHELL = ['./', './index.html', './manifest.webmanifest?v=3', './icon-192.png?v=2', './icon-512.png?v=2', './icon-180.png?v=2', './favicon.png?v=2'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).catch(() => {}).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;   // 구글 웹앱 같은 바깥 주소는 건드리지 않아요
  e.respondWith(
    fetch(req).then(res => {                                                 // 먼저 인터넷에서 새로 받아요
      if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: req.mode === 'navigate' }).then(r => r || caches.match('./')))  // 인터넷이 안 되면 기억해 둔 것
  );
});
