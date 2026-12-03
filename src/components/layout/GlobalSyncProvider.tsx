'use client';

import { useEffect } from 'react';
import { SyncService } from '@/lib/services/sync-service';
import { PushNotificationService } from '@/lib/services/push-notification-service';
import { AuthService } from '@/lib/services/auth-service';

export function GlobalSyncProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // 1. N'activer la synchronisation de fond que pour un utilisateur connecté (0 fuite sur la Landing Page publique)
    const currentUser = AuthService.getCurrentUser();
    if (currentUser) {
      SyncService.init();
      PushNotificationService.init();
    } else if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
      // Enregistrer le Service Worker PWA même hors session (sans demander la permission Push)
      navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(() => {});
    }

    const handleAuthReady = () => {
      if (AuthService.getCurrentUser()) {
        SyncService.init();
        PushNotificationService.init();
      }
    };
    window.addEventListener('locagestion:auth_changed', handleAuthReady);

    // 2. Détection légère de nouvelle version avec ETag / HTTP 304 (0 octet si inchangé)
    // Ne recharge JAMAIS pendant la saisie d'un formulaire (ex: création de bail / état des lieux)
    let lastVersionEtag = '';
    const checkVersion = async () => {
      if (typeof document !== 'undefined' && document.visibilityState !== 'visible') return;
      if (typeof navigator !== 'undefined' && !navigator.onLine) return;
      try {
        const res = await fetch('/api/version', {
          cache: 'no-cache',
          headers: lastVersionEtag ? { 'If-None-Match': lastVersionEtag } : {},
        });
        if (res.status === 304) return;
        if (res.ok) {
          const etag = res.headers.get('etag');
          if (etag) lastVersionEtag = etag;
          const data = await res.json();
          const savedVersion = localStorage.getItem('locagestion_app_version');
          if (savedVersion && data.version && savedVersion !== data.version) {
            localStorage.setItem('locagestion_app_version', data.version);
            const activeTag = document.activeElement?.tagName?.toLowerCase();
            const isEditingForm =
              activeTag === 'input' ||
              activeTag === 'textarea' ||
              activeTag === 'select' ||
              window.location.pathname.includes('/new');
            if (!isEditingForm) {
              window.location.reload();
            }
          } else if (data.version) {
            localStorage.setItem('locagestion_app_version', data.version);
          }
        }
      } catch {}
    };

    const initTimer = setTimeout(checkVersion, 5000);
    const interval = setInterval(checkVersion, 120000);
    return () => {
      clearTimeout(initTimer);
      clearInterval(interval);
      window.removeEventListener('locagestion:auth_changed', handleAuthReady);
    };
  }, []);

  return <>{children}</>;
}
