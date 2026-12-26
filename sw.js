self.addEventListener('push', e => {
  const d = e.data ? e.data.json() : {};
  e.waitUntil(self.registration.showNotification('حلاقي ستايل', { body: d.body, dir: 'rtl', lang: 'ar', vibrate: [300, 100, 300] }));
});
self.addEventListener('notificationclick', e => { e.notification.close(); e.waitUntil(clients.openWindow('./')); });
