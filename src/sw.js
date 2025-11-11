import { clientsClaim } from 'workbox-core';
import { precacheAndRoute } from 'workbox-precaching';

self.skipWaiting();
clientsClaim();
precacheAndRoute(self.__WB_MANIFEST);

self.addEventListener('push', (event) => {
  let payload = {};
  let rawText = '';

  if (event.data) {
    try {
      rawText = event.data.text() || '';
    } catch (error) {
      console.warn('[sw] push data read error', error);
    }
  }

  const trimmed = rawText.trim();
  if (trimmed) {
    if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
      try {
        payload = JSON.parse(trimmed);
      } catch (error) {
        console.warn('[sw] push JSON parse error', error);
        payload = { body: rawText };
      }
    } else {
      payload = { body: rawText };
    }
  }

  console.log('[sw] push event', payload);

  const title = payload.title || 'PWA Push Notification';
  const options = {
    body: payload.body || 'Push notification received.',
    icon: payload.icon || 'icons/icon-192x192.png',
    badge: payload.badge || 'icons/icon-192x192.png',
    data: payload.data || {}
  };

  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const targetUrl = event.notification?.data?.url || '/';

  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((windowClients) => {
      const matchingClient = windowClients.find((client) => client.url.includes(targetUrl));
      if (matchingClient) {
        return matchingClient.focus();
      }
      return clients.openWindow(targetUrl);
    })
  );
});
