'use client';

import { SoundService } from './sound-service';

export interface PushNotificationPayload {
  title: string;
  message: string;
  link?: string;
  tag?: string;
  icon?: string;
  badge?: string;
  data?: Record<string, any>;
}

const STORAGE_KEY_PUSH_CONSENT = 'locagestion:push_notification_consent:v1';
const STORAGE_KEY_PROMPT_DISMISSED = 'locagestion:push_prompt_dismissed:v1';

export const PushNotificationService = {
  /**
   * Vérifie si les notifications Push et Service Worker sont supportés par le navigateur
   */
  isSupported(): boolean {
    if (typeof window === 'undefined') return false;
    return 'serviceWorker' in navigator && 'Notification' in window;
  },

  /**
   * Retourne l'état de permission actuel ('granted' | 'denied' | 'default' | 'unsupported')
   */
  getPermissionState(): NotificationPermission | 'unsupported' {
    if (!this.isSupported()) return 'unsupported';
    return Notification.permission;
  },

  /**
   * Initialise et enregistre le Service Worker en arrière-plan
   */
  async init(): Promise<ServiceWorkerRegistration | null> {
    if (!this.isSupported()) return null;

    try {
      const registration = await navigator.serviceWorker.register('/sw.js', {
        scope: '/',
      });

      // Synchroniser l'état si déjà autorisé
      if (Notification.permission === 'granted') {
        localStorage.setItem(STORAGE_KEY_PUSH_CONSENT, 'granted');
      }

      return registration;
    } catch (error) {
      console.warn('[PushNotification] Échec enregistrement Service Worker:', error);
      return null;
    }
  },

  /**
   * Demande l'autorisation native à l'utilisateur pour afficher les alertes sur écran verrouillé
   */
  async requestPermission(): Promise<boolean> {
    if (!this.isSupported()) return false;

    try {
      // 1. Enregistrement préalable du Service Worker
      await this.init();

      // 2. Demande native de permission du système (Android / iOS / Desktop)
      const permission = await Notification.requestPermission();
      localStorage.setItem(STORAGE_KEY_PUSH_CONSENT, permission);

      if (permission === 'granted') {
        localStorage.removeItem(STORAGE_KEY_PROMPT_DISMISSED);

        // Confirmation immédiate sur l'écran pour certifier le bon fonctionnement
        await this.showLockScreenNotification({
          title: 'LOCAGESTION — Alertes Écran Actives',
          message: 'Vos notifications de loyers, baux et interventions s’afficheront désormais directement sur votre écran verrouillé.',
          link: '/dashboard',
          tag: 'welcome-lock-screen',
        });

        // Déclencher un événement pour synchroniser l'UI de la cloche
        if (typeof window !== 'undefined') {
          window.dispatchEvent(new CustomEvent('locagestion:push_permission_changed', { detail: { permission: 'granted' } }));
        }

        return true;
      }

      return false;
    } catch (e) {
      console.error('[PushNotification] Erreur demande de permission:', e);
      return false;
    }
  },

  /**
   * Affiche une notification réveillant l'écran et s'affichant sur l'écran de verrouillage
   */
  async showLockScreenNotification(payload: PushNotificationPayload): Promise<boolean> {
    if (typeof window === 'undefined') return false;

    // Toujours jouer la vibration tactile sur smartphone
    try {
      if ('vibrate' in navigator) {
        navigator.vibrate([250, 100, 250, 100, 250]);
      }
    } catch {}

    // Toujours jouer le carillon sonore officiel
    try {
      SoundService.playNotificationSound();
    } catch {}

    // Si les notifications ne sont pas autorisées ou non supportées
    if (!this.isSupported() || Notification.permission !== 'granted') {
      return false;
    }

    try {
      const options: any = {
        body: payload.message,
        icon: payload.icon || '/icon-192.png',
        badge: payload.badge || '/icon-192.png',
        vibrate: [250, 100, 250, 100, 250],
        tag: payload.tag || `loca-${Date.now()}`,
        renotify: true,
        requireInteraction: true, // Primordial pour rester épinglé sur l'écran verrouillé
        silent: false,
        data: {
          url: payload.link || '/',
          timestamp: Date.now(),
          ...payload.data,
        },
      };

      // 1. Privilégier le Service Worker pour réveiller le téléphone et garantir l'affichage verrouillé
      if ('serviceWorker' in navigator) {
        const registration = await navigator.serviceWorker.ready;
        if (registration && registration.showNotification) {
          await registration.showNotification(payload.title, options);
          return true;
        }
      }

      // 2. Fallback direct via l'API Notification standard
      new Notification(payload.title, options);
      return true;
    } catch (error) {
      console.warn('[PushNotification] Erreur déclenchement notification écran verrouillé:', error);
      return false;
    }
  },

  /**
   * Vérifie si le bandeau d'invitation doit être affiché
   */
  shouldShowPrompt(): boolean {
    if (!this.isSupported()) return false;
    if (Notification.permission === 'granted' || Notification.permission === 'denied') return false;
    if (typeof window === 'undefined') return false;
    return localStorage.getItem(STORAGE_KEY_PROMPT_DISMISSED) !== 'true';
  },

  /**
   * Enregistre le rejet temporaire du bandeau
   */
  dismissPrompt(): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem(STORAGE_KEY_PROMPT_DISMISSED, 'true');
    window.dispatchEvent(new CustomEvent('locagestion:push_prompt_dismissed'));
  },
};
