self.addEventListener('install', (e) => {
  console.log('✅ [sw.js] installed');
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  console.log('✅ [sw.js] activated');
});

self.addEventListener('fetch', (e) => {
  // 何かをfetchするとこのログが出る
  console.log('🌐 [sw.js] fetch:', e.request.url);
});
