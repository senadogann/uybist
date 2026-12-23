// UYBİST Ekip Paneli: arka plan dosyası. Yalnızca bildirimleri gösterir; sayfaları önbelleğe almaz.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch { d = { title: 'UYBİST', body: e.data && e.data.text() }; }
  e.waitUntil(self.registration.showNotification(d.title || 'UYBİST Ekip Paneli', {
    body: d.body || '',
    icon: 'icon-192.png',
    badge: 'icon-192.png',
    tag: d.tag,
    data: { url: d.url || '' },
  }));
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  const target = new URL(self.registration.scope + (e.notification.data && e.notification.data.url || ''));
  e.waitUntil((async () => {
    const wins = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const w of wins) {
      if (w.url.startsWith(self.registration.scope)) { await w.focus(); return w.navigate(target.href).catch(() => {}); }
    }
    return self.clients.openWindow(target.href);
  })());
});
