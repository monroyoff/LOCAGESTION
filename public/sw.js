// ===================================================================
// LOCAGESTION — Service Worker PWA & Web Push Notifications
// Affichage des alertes sur écran de verrouillage (Android, iOS 16.4+, Desktop)
// ===================================================================

const CACHE_NAME = 'locagestion-cache-v1';

// Installation immédiate
self.addEventListener('install', (event) => {
  self.skipWaiting();
});

// Activation et prise de contrôle des clients
self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

// Réception des notifications Push du serveur (même écran verrouillé)
self.addEventListener('push', (event) => {
  let data = {};
  if (event.data) {
    try {
      data = event.data.json();
    } catch (e) {
      data = { title: 'LOCAGESTION', body: event.data.text() };
    }
  }

  const title = data.title || 'LOCAGESTION — Alerte';
  const body = data.body || data.message || 'Nouvelle notification sur votre espace.';
  const url = data.url || data.link || '/';

  const options = {
    body: body,
    icon: data.icon || '/icon-192.png',
    badge: data.badge || '/icon-192.png',
    image: data.image,
    // Motif de vibration standard pour réveiller le téléphone : vibre, pause, vibre
    vibrate: data.vibrate || [250, 100, 250, 100, 250],
    tag: data.tag || `locagestion-notif-${Date.now()}`,
    renotify: true,
    requireInteraction: true, // Reste visible sur l'écran de verrouillage jusqu'à interaction
    data: {
      url: url,
      timestamp: Date.now(),
      ...data,
    },
    actions: data.actions || [
      { action: 'open', title: 'Ouvrir' },
      { action: 'close', title: 'Fermer' },
    ],
  };

  event.waitUntil(self.registration.showNotification(title, options));
});

// Clic sur la notification (sur écran de verrouillage ou dans le centre de notifications)
self.addEventListener('notificationclick', (event) => {
  event.notification.close();

  if (event.action === 'close') {
    return;
  }

  const targetUrl = event.notification.data?.url || '/';

  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((windowClients) => {
      // Si une fenêtre de LOCAGESTION est déjà ouverte, l'amener au premier plan
      for (const client of windowClients) {
        if (client.url.includes('locagestion') || client.url.includes('localhost') || client.url.includes('127.0.0.1')) {
          if ('focus' in client) {
            client.focus();
            if ('navigate' in client && targetUrl !== '/') {
              client.navigate(targetUrl);
            }
            return;
          }
        }
      }
      // Sinon, ouvrir une nouvelle fenêtre vers l'URL cible
      if (self.clients.openWindow) {
        return self.clients.openWindow(targetUrl);
      }
    })
  );
});

// Écoute des messages locaux depuis la page web
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SHOW_NOTIFICATION') {
    const { title, options } = event.data;
    self.registration.showNotification(title, options);
  }
});
