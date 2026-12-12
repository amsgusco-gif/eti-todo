/* ETI To-do — Service Worker
 * เก็บเฉพาะหน้า wrapper และไอคอนไว้ในเครื่อง (ให้ติดตั้งเป็นแอปได้ และเปิดหน้าแรกได้เร็ว)
 * ข้อมูลงานจริงโหลดจาก Apps Script ทุกครั้ง — ไม่เก็บแคช
 * ถ้าแก้ไฟล์ใน repo แล้วมือถือยังเห็นของเก่า ให้เปลี่ยนเลขเวอร์ชันด้านล่าง
 */
const CACHE = 'eti-todo-v2';
const FILES = [
  './', 'index.html', 'manifest.webmanifest', 'icon.svg',
  'icon-192.png', 'icon-512.png', 'icon-maskable-512.png',
  'apple-touch-icon.png', 'favicon-32.png', 'favicon-16.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;   // Apps Script / Google ไม่ผ่าน SW
  // หน้า HTML: เอาของใหม่จากเน็ตก่อน ถ้าออฟไลน์ค่อยใช้แคช · ไฟล์อื่น: ใช้แคชก่อน
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).then(r => {
      const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r;
    }).catch(() => caches.match('index.html')));
    return;
  }
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
