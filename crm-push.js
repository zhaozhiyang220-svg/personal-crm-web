self.addEventListener('push', event => {
  event.waitUntil(self.registration.showNotification('个人 CRM · 待跟进提醒', {
    body:'打开提醒页查看需要跟进的联系人和机会点。', tag:'crm-reminders', icon:'/personal-crm-web/icon-192.png',
  }));
});
self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil((async () => {
    const url=new URL('/personal-crm-web/#/reminders', self.location.origin).href;
    const windows=await self.clients.matchAll({type:'window',includeUncontrolled:true});
    const app=windows.find(client=>new URL(client.url).origin===self.location.origin);
    if(app){const page=await app.navigate(url);if(page) return page.focus();}
    return self.clients.openWindow(url);
  })());
});
