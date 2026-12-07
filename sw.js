// 最小 service worker：只是让浏览器愿意把它当 app 装。
// 不缓存任何东西——聊天内容和 key 都不进缓存。
self.addEventListener('install', function () {
  self.skipWaiting();
});
self.addEventListener('activate', function (event) {
  event.waitUntil(self.clients.claim());
});
self.addEventListener('fetch', function () {
  // 全部走网络，不拦截
});
