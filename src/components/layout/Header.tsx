'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  Menu,
  Search,
  Plus,
  Calendar,
  Sparkles,
  Receipt,
  Smartphone,
  Wrench,
  ShieldCheck,
  Bell,
  Mail,
  CheckCircle2,
  Clock,
  FileText,
  X,
  ExternalLink,
  MessageSquare,
  ShieldAlert,
  Phone,
  Globe,
  Zap,
} from 'lucide-react';
import { notifySave } from '@/lib/notifications/action-notifier';
import { formatDateFR, formatNotificationTime, compareNotificationsDesc } from '@/lib/money/format';
import { useSpace } from '@/lib/context/space-context';
import { GlobalSearchModal } from '@/components/search/GlobalSearchModal';
import { ModerationService } from '@/lib/services/moderation-service';
import {
  LeaseService,
  LandlordNotification,
} from '@/lib/services/lease-service';
import { PlanService } from '@/lib/services/plan-service';
import { UpgradePlanModal } from '@/components/plans/UpgradePlanModal';
import { UserSubscriptionDetails } from '@/lib/types';
import { PushNotificationService } from '@/lib/services/push-notification-service';
import { SoundService } from '@/lib/services/sound-service';
import {
  TenantNotificationService,
  TenantNotification,
  STORAGE_KEY_TENANT_NOTIFS,
} from '@/lib/services/tenant-notification-service';
import {
  ConversationService,
  getUnreadConversationsCount,
} from '@/lib/services/conversation-service';
import { SyncService } from '@/lib/services/sync-service';

interface HeaderProps {
  onToggleSidebar: () => void;
  onOpenQuickAction?: (action: 'new_lease' | 'new_payment' | 'new_property') => void;
  onOpenTenantAction?: (action: 'declare_payment' | 'report_issue') => void;
  activePortalTab?: 'accueil' | 'quittances' | 'bail' | 'edl' | 'solvabilite' | 'preavis' | 'historique';
  onPortalTabChange?: (tab: 'accueil' | 'quittances' | 'bail' | 'edl' | 'solvabilite' | 'preavis' | 'historique') => void;
}

let hasHydratedHeaderSub = false;

export function Header({
  onToggleSidebar,
  onOpenQuickAction,
  onOpenTenantAction,
  activePortalTab,
  onPortalTabChange,
}: HeaderProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [todayFormatted, setTodayFormatted] = useState('02/11/2026');

  useEffect(() => {
    setTodayFormatted(formatDateFR(new Date()));
  }, []);
  const { isLandlord, isTenant, isDemarcheur, isAdmin, activeSpace, user } = useSpace();
  const [searchVal, setSearchVal] = useState('');
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState(false);
  const [upgradeInitialTab, setUpgradeInitialTab] = useState<'serenite' | 'pro'>('pro');

  // Notifications Bailleur
  const [notifications, setNotifications] = useState<LandlordNotification[]>([]);
  // Notifications Locataire
  const [tenantNotifs, setTenantNotifs] = useState<TenantNotification[]>([]);
  // Alertes Sécurité Super-Admin
  const [unreadAlertsCount, setUnreadAlertsCount] = useState(0);
  const [unreadCount, setUnreadCount] = useState(0);
  const [userSub, setUserSub] = useState<UserSubscriptionDetails | null>(() => {
    if (typeof window !== 'undefined' && hasHydratedHeaderSub) {
      return PlanService.getUserSubscription(user?.id);
    }
    return null;
  });

  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [notifPos, setNotifPos] = useState<{ top: number; right: number; isMobile: boolean }>({
    top: 72,
    right: 16,
    isMobile: false,
  });
  const notifRef = useRef<HTMLDivElement | null>(null);
  const notifPanelRef = useRef<HTMLDivElement | null>(null);
  const prevUnreadRef = useRef<number | null>(null);
  const [pushPermission, setPushPermission] = useState<string>('default');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setPushPermission(PushNotificationService.getPermissionState());
      const handlePermChange = (e: any) => {
        setPushPermission(e.detail?.permission || PushNotificationService.getPermissionState());
      };
      window.addEventListener('locagestion:push_permission_changed', handlePermChange);
      return () => window.removeEventListener('locagestion:push_permission_changed', handlePermChange);
    }
  }, []);

  const handleEnablePush = async () => {
    const granted = await PushNotificationService.requestPermission();
    if (granted) {
      setPushPermission('granted');
    }
  };

  const isLandlordView = isLandlord || isDemarcheur || isAdmin || activeSpace !== 'locataire';

  const updateNotifications = () => {
    hasHydratedHeaderSub = true;
    PlanService.checkAndGenerateSubscriptionAlerts(user);
    setUserSub(PlanService.getUserSubscription(user?.id));
    const nextLandlordNotifs = LeaseService.getLandlordNotifications(user);
    const nextTenantNotifs = TenantNotificationService.getNotifications(user);
    setNotifications(nextLandlordNotifs);
    setTenantNotifs(nextTenantNotifs);
    const alertsCount = ModerationService.getUnreadAlertsCount();
    setUnreadAlertsCount(alertsCount);

    // Calcul universel des éléments non lus (notifications + messages + alertes sécurité)
    const allConvs = typeof window !== 'undefined' ? ConversationService.getAllConversations() : [];
    const convUnread = getUnreadConversationsCount(allConvs, user, activeSpace);

    const baseUnread = isLandlordView
      ? nextLandlordNotifs.filter((n) => !n.read).length
      : nextTenantNotifs.filter((n) => !n.read).length;

    // Déduplication pour les messages déjà répertoriés dans les notifications
    const msgNotifs = isLandlordView
      ? nextLandlordNotifs.filter((n) => !n.read && (n.type === 'message_received' || (n as unknown as { link?: string }).link?.includes('/messages'))).length
      : nextTenantNotifs.filter((n) => !n.read && (n.type === 'chat_message' || n.link?.includes('/messages'))).length;

    const extraConvs = Math.max(0, convUnread - msgNotifs);
    const adminAlerts = (isAdmin || user?.role === 'admin') ? alertsCount : 0;
    const totalUnread = baseUnread + extraConvs + adminAlerts;

    setUnreadCount(totalUnread);

    if (prevUnreadRef.current !== null && totalUnread > prevUnreadRef.current) {
      try {
        SoundService.playNotificationSound();
      } catch {}
    }
    prevUnreadRef.current = totalUnread;
  };

  useEffect(() => {
    updateNotifications();
    // Synchronisation automatique en arrière-plan (Pull serveur instantané)
    SyncService.sync().then(() => updateNotifications()).catch(() => {});

    const handleStorage = () => updateNotifications();
    const handleVisibility = () => {
      if (typeof document !== 'undefined' && document.visibilityState === 'visible') {
        SyncService.sync().then(() => updateNotifications()).catch(() => {});
      }
    };
    window.addEventListener('locagestion:leases_updated', handleStorage);
    window.addEventListener('locagestion:notices_updated', handleStorage);
    window.addEventListener('locagestion:tenant_notifs_updated', handleStorage);
    window.addEventListener('locagestion:tenant_notifications_updated', handleStorage);
    window.addEventListener('locagestion:notifications_updated', handleStorage);
    window.addEventListener('locagestion:incidents_updated', handleStorage);
    window.addEventListener('locagestion:conversations_updated', handleStorage);
    window.addEventListener('locagestion:security_alerts_updated', handleStorage);
    window.addEventListener('locagestion:plan_changed', handleStorage);
    window.addEventListener('locagestion:auth_changed', handleStorage);
    window.addEventListener('storage', handleStorage);
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', handleVisibility);
    }

    // Écoute temps réel multi-onglets via BroadcastChannel
    let bc: BroadcastChannel | null = null;
    try {
      if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
        bc = new BroadcastChannel('locagestion_realtime');
        bc.onmessage = () => updateNotifications();
      }
    } catch {}

    // Polling de sécurité haute réactivité (5s, strictement en pause si onglet masqué)
    const interval = setInterval(() => {
      if (typeof document !== 'undefined' && document.visibilityState === 'visible') {
        updateNotifications();
      }
    }, 5000);

    return () => {
      window.removeEventListener('locagestion:leases_updated', handleStorage);
      window.removeEventListener('locagestion:notices_updated', handleStorage);
      window.removeEventListener('locagestion:tenant_notifs_updated', handleStorage);
      window.removeEventListener('locagestion:tenant_notifications_updated', handleStorage);
      window.removeEventListener('locagestion:notifications_updated', handleStorage);
      window.removeEventListener('locagestion:incidents_updated', handleStorage);
      window.removeEventListener('locagestion:conversations_updated', handleStorage);
      window.removeEventListener('locagestion:security_alerts_updated', handleStorage);
      window.removeEventListener('locagestion:plan_changed', handleStorage);
      window.removeEventListener('locagestion:auth_changed', handleStorage);
      window.removeEventListener('storage', handleStorage);
      if (typeof document !== 'undefined') {
        document.removeEventListener('visibilitychange', handleVisibility);
      }
      clearInterval(interval);
      try {
        bc?.close();
      } catch {}
    };
  }, [user, isLandlordView]);

  // Positionnement dynamique du popover (rendu via Portal hors du stacking context du header)
  useEffect(() => {
    if (!isNotifOpen) return;
    const updatePosition = () => {
      const btn = notifRef.current;
      if (!btn) return;
      const rect = btn.getBoundingClientRect();
      const vw = window.innerWidth;
      const isMobile = vw < 640;
      const top = Math.max(56, Math.round(rect.bottom + 8));
      const right = Math.max(12, Math.round(vw - rect.right));
      setNotifPos({ top, right, isMobile });
    };
    updatePosition();
    window.addEventListener('resize', updatePosition);
    window.addEventListener('scroll', updatePosition, true);
    return () => {
      window.removeEventListener('resize', updatePosition);
      window.removeEventListener('scroll', updatePosition, true);
    };
  }, [isNotifOpen]);

  // Fermeture du menu de notifications au clic extérieur ou Escape (Desktop & Mobile)
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent | TouchEvent) => {
      const target = e.target as Node;
      if (
        notifRef.current &&
        !notifRef.current.contains(target) &&
        (!notifPanelRef.current || !notifPanelRef.current.contains(target))
      ) {
        setIsNotifOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsNotifOpen(false);
    };
    if (isNotifOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('touchstart', handleClickOutside, { passive: true });
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isNotifOpen]);

  const sortedNotifications = useMemo(() => {
    return [...notifications].sort(compareNotificationsDesc);
  }, [notifications]);

  const sortedTenantNotifs = useMemo(() => {
    return [...tenantNotifs].sort(compareNotificationsDesc);
  }, [tenantNotifs]);

  const handleMarkAllRead = () => {
    if (isLandlordView) {
      LeaseService.markNotificationsAsRead();
      updateNotifications();
    } else {
      TenantNotificationService.markAllAsRead(user);
      setTenantNotifs(TenantNotificationService.getNotifications(user));
    }
  };

  const handleLandlordNotifClick = (n: LandlordNotification) => {
    setIsNotifOpen(false);
    LeaseService.markNotificationAsRead(n.id);
    updateNotifications();

    if (n.type === 'subscription_alert' || n.type === 'subscription_expired' || n.type === 'subscription_activated') {
      setIsUpgradeModalOpen(true);
    } else if (n.type === 'visit_requested' || n.type === 'message_received') {
      const url = n.convId
        ? `/messages?convId=${encodeURIComponent(n.convId)}`
        : n.listingId
          ? `/messages?listingId=${encodeURIComponent(n.listingId)}`
          : '/messages';
      router.push(url);
    } else if (n.type === 'incident_reported') {
      router.push('/incidents');
    } else if (n.type === 'listing_approved' || n.type === 'listing_rejected') {
      router.push('/listings?view=my_listings');
    } else if (n.type === 'payment_declared' || n.type === 'payout_disbursed') {
      router.push('/payments');
      const targetId = n.paymentId || 'decl-initial-01';
      router.push(`/payments?tab=pending&verify=${targetId}`);
    } else if (n.type === 'notice_received') {
      const url = '/reminders?tab=preavis' + (n.noticeId ? `&noticeId=${encodeURIComponent(n.noticeId)}` : '');
      router.push(url);
    } else {
      router.push('/leases');
    }
  };

  const handleTenantNotifClick = (n: TenantNotification) => {
    setIsNotifOpen(false);
    TenantNotificationService.markAsRead(n.id);
    setTenantNotifs(TenantNotificationService.getNotifications(user));

    if (n.link?.includes('tab=preavis') && onPortalTabChange) {
      onPortalTabChange('preavis');
    } else if (n.link?.includes('tab=quittances') && onPortalTabChange) {
      onPortalTabChange('quittances');
    } else if (n.link?.includes('tab=bail') && onPortalTabChange) {
      onPortalTabChange('bail');
    } else if (n.link?.includes('tab=solvabilite') && onPortalTabChange) {
      onPortalTabChange('solvabilite');
    } else if (n.link?.includes('tab=edl') && onPortalTabChange) {
      onPortalTabChange('edl');
    } else if (n.link?.includes('tab=historique') && onPortalTabChange) {
      onPortalTabChange('historique');
    } else if (n.type === 'incident_update' || n.link?.includes('/incidents') || n.link?.includes('incident')) {
      router.push('/incidents');
    } else if (n.link) {
      router.push(n.link);
    }
  };

  // Redirection immédiate vers la section Annonces & Visites (/listings)
  const handleOpenSearch = () => {
    if (pathname === '/listings') {
      const searchInput = document.getElementById('listings-search-input') as HTMLInputElement | null;
      if (searchInput) {
        searchInput.focus();
        searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    } else {
      router.push('/listings');
    }
  };

  // Global ⌘K / Ctrl+K keyboard shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        handleOpenSearch();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [pathname]);

  const getPageTitle = () => {
    if (isTenant) {
      if (activePortalTab === 'quittances') return 'Mes Quittances & Reçus';
      if (activePortalTab === 'bail') return 'Mon Bail & Contrat';
      if (activePortalTab === 'edl') return 'États des Lieux Contradictoires';
      if (activePortalTab === 'solvabilite') return 'Mon Passeport Solvabilité';
      if (activePortalTab === 'preavis') return 'Relances & Préavis';
      if (activePortalTab === 'historique') return 'Historique des Baux & EDL';
      return 'Mon Espace Locataire';
    }
    if (pathname === '/payments') return 'Paiements & Encaissements';
    if (pathname === '/incidents') return 'Pannes & Interventions';
    if (pathname === '/properties') return 'Parc Immobilier';
    if (pathname === '/tenants') return 'Gestion des Locataires';
    if (pathname === '/leases') return 'Contrats de Bail';
    if (pathname === '/leases/new') return 'Création de Bail';
    if (pathname === '/listings') return 'Annonces & Visites';
    if (pathname === '/reminders') return 'Relances & Préavis';
    if (pathname === '/messages') return 'Messagerie Directe';
    return isDemarcheur ? 'Annonces & Visites' : 'Tableau de bord';
  };

  // Navigation universelle vers l'accueil au clic sur le titre de l'en-tête (Web & Mobile)
  const handleGoHome = (e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    if (isTenant) {
      if (pathname === '/portal') {
        if (onPortalTabChange) {
          onPortalTabChange('accueil');
        }
        if (typeof window !== 'undefined') {
          const url = new URL(window.location.href);
          url.searchParams.delete('tab');
          url.hash = '';
          window.history.pushState({}, '', url.toString());
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      } else {
        router.push('/portal');
      }
    } else if (isDemarcheur) {
      if (pathname === '/listings') {
        if (typeof window !== 'undefined') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      } else {
        router.push('/listings');
      }
    } else {
      if (pathname === '/dashboard') {
        if (typeof window !== 'undefined') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      } else {
        router.push('/dashboard');
      }
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#F4F6F9]/90 backdrop-blur-md px-2.5 sm:px-8 py-2.5 sm:py-4 border-b border-slate-200/80 flex items-center justify-between gap-1.5 sm:gap-6 w-full max-w-full overflow-visible">
        {/* Left: Mobile Menu & Space Title */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0 min-w-0">
          <button
            onClick={onToggleSidebar}
            className="relative lg:hidden p-2 sm:p-2.5 rounded-2xl bg-white border border-slate-200 text-slate-700 hover:text-slate-900 shadow-sm transition-colors cursor-pointer shrink-0"
            aria-label="Ouvrir le menu"
            title="Menu principal"
          >
            <Menu className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-rose-500 text-white font-black text-[10px] flex items-center justify-center shadow-md animate-pulse">
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </button>

          <div className="flex flex-col justify-center min-w-0">
            <button
              type="button"
              onClick={handleGoHome}
              className="flex items-center gap-1.5 sm:gap-2.5 text-left cursor-pointer group active:scale-95 transition-all py-0.5 focus:outline-hidden touch-manipulation select-none min-w-0"
              title="Retourner à l'accueil"
              aria-label="Retourner à l'accueil"
            >
              <h1 className="text-xs sm:text-base lg:text-xl font-black text-slate-900 tracking-tight truncate max-w-[125px] xs:max-w-[180px] sm:max-w-none group-hover:text-brand-600 transition-colors">
                {getPageTitle()}
              </h1>
              <span
                className={`hidden md:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-black border shrink-0 ${isDemarcheur
                  ? 'bg-amber-50 text-amber-700 border-amber-200'
                  : isLandlord
                    ? 'bg-brand-50 text-brand-600 border-brand-200'
                    : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  }`}
              >
                {isDemarcheur ? (
                  <Sparkles className="w-3 h-3 text-amber-600" />
                ) : isLandlord ? (
                  <Sparkles className="w-3 h-3 text-brand-600" />
                ) : (
                  <ShieldCheck className="w-3 h-3 text-emerald-600" />
                )}
                {isDemarcheur
                  ? 'Espace Démarcheur • UEMOA & CEMAC'
                  : isLandlord
                    ? 'Espace Bailleur • UEMOA & CEMAC'
                    : 'Locataire Titulaire'}
              </span>
            </button>

            <div className="hidden sm:flex items-center gap-2 text-xs text-slate-500 font-medium">
              <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span className="whitespace-nowrap" suppressHydrationWarning>
                Aujourd’hui : {todayFormatted}
              </span>
            </div>
          </div>
        </div>

        {/* Middle: Global Search Bar (Affichée sur grand écran xl+, bouton compact en dessous) */}
        <div className="hidden xl:flex items-center justify-center flex-1 max-w-xs mx-4">
          <button
            type="button"
            onClick={handleOpenSearch}
            className="w-full relative flex items-center justify-between px-3.5 py-2.5 rounded-2xl bg-white border border-slate-200/90 hover:border-brand-400 hover:shadow-sm text-xs text-slate-500 shadow-xs transition-all cursor-pointer group text-left"
            title="Aller à la section Annonces & Visites"
          >
            <div className="flex items-center gap-2.5 min-w-0 pr-2">
              <Search className="w-4 h-4 text-slate-400 group-hover:text-brand-500 transition-colors flex-shrink-0" />
              <span className="truncate text-slate-400 group-hover:text-slate-600 font-medium">
                Rechercher une location...
              </span>
            </div>
            <div className="flex items-center gap-1.5 flex-shrink-0">
              <span className="text-[10px] font-bold text-brand-600 bg-brand-50 px-2 py-0.5 rounded-md border border-brand-200/60 group-hover:bg-brand-500 group-hover:text-white transition-colors">
                Annonces
              </span>
              <kbd className="px-1.5 py-0.5 text-[10px] font-mono font-bold text-slate-400 bg-slate-100 border border-slate-200/80 rounded-md group-hover:text-slate-600">
                ⌘K
              </kbd>
            </div>
          </button>
        </div>

        {/* Right: Space-Specific Action Buttons */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Bouton de recherche compact (Mobile, Tablettes et Laptops < xl) */}
          <button
            type="button"
            onClick={handleOpenSearch}
            className="xl:hidden p-2.5 rounded-2xl bg-white border border-slate-200 text-slate-700 hover:text-brand-600 shadow-sm transition-colors cursor-pointer shrink-0"
            aria-label="Aller à la section Annonces & Visites"
            title="Rechercher"
          >
            <Search className="w-4 h-4 text-slate-600" />
          </button>

          {/* Cloche de Notifications Universelle (Bailleur & Locataire) */}
          <div className={`relative shrink-0 ${isNotifOpen ? 'z-50' : ''}`} ref={notifRef}>
            <button
              type="button"
              onClick={() => setIsNotifOpen((prev) => !prev)}
              className="p-2.5 rounded-2xl bg-white border border-slate-200 text-slate-700 hover:text-brand-600 hover:border-brand-300 shadow-sm transition-colors cursor-pointer relative"
              aria-label={
                unreadCount > 0
                  ? `(${unreadCount}) Notification${unreadCount > 1 ? 's' : ''}`
                  : isTenant ? 'Notifications Locataire' : isDemarcheur ? 'Notifications Démarcheur' : 'Notifications Bailleur'
              }
              title={
                unreadCount > 0
                  ? `(${unreadCount}) Notification${unreadCount > 1 ? 's' : ''} non lue${unreadCount > 1 ? 's' : ''}`
                  : 'Notifications'
              }
            >
              <Bell className="w-4 h-4 text-slate-600" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 bg-rose-500 text-white rounded-full text-[10px] font-black flex items-center justify-center animate-pulse shadow-md border-2 border-white">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
            </button>

            {/* Popover des Notifications Universel — rendu via Portal dans document.body pour passer au-dessus de toute Hero Section */}
            {isNotifOpen && typeof document !== 'undefined' && createPortal(
              <>
                {/* Backdrop sur mobile pour fermer au clic en dehors */}
                <div
                  className="fixed inset-0 z-[9998] bg-black/30 backdrop-blur-[2px] sm:hidden"
                  onClick={() => setIsNotifOpen(false)}
                />
                <div
                  ref={notifPanelRef}
                  style={
                    notifPos.isMobile
                      ? { top: notifPos.top, left: 12, right: 12 }
                      : { top: notifPos.top, right: notifPos.right }
                  }
                  className="fixed sm:w-96 sm:max-w-[calc(100vw-24px)] max-h-[calc(100dvh-88px)] flex flex-col bg-white rounded-3xl shadow-2xl border border-slate-200 z-[9999] overflow-hidden animate-in fade-in slide-in-from-top-2 duration-150"
                >
                  <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Bell className="w-4 h-4 text-amber-400" />
                      <span className="text-xs font-black tracking-tight">
                        {isTenant ? 'Notifications Locataire' : isDemarcheur ? 'Notifications Démarcheur' : isAdmin ? 'Notifications Administration' : 'Notifications Bailleur'}
                      </span>
                      {unreadCount > 0 && (
                        <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-rose-500 text-white">
                          {unreadCount} nouv.
                        </span>
                      )}
                    </div>
                    {unreadCount > 0 && (
                      <button
                        type="button"
                        onClick={handleMarkAllRead}
                        className="text-[11px] text-slate-300 hover:text-white font-bold transition-colors cursor-pointer"
                      >
                        Tout marquer lu
                      </button>
                    )}
                  </div>

                  {/* Barre d'état Notification Écran Verrouillé Smartphone */}
                  <div className="px-4 py-2 bg-slate-950 border-b border-slate-800 flex items-center justify-between text-xs">
                    <span className="text-[10px] text-slate-400 font-medium flex items-center gap-1.5">
                      <span className={`w-2 h-2 rounded-full ${pushPermission === 'granted' ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`} />
                      <span>Écran verrouillé :</span>
                    </span>
                    {pushPermission === 'granted' ? (
                      <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                        <span>Actif (Push Mobile)</span>
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={handleEnablePush}
                        className="text-[10px] text-brand-300 hover:text-brand-200 bg-brand-500/20 hover:bg-brand-500/30 px-2 py-0.5 rounded-lg border border-brand-500/40 font-bold flex items-center gap-1 cursor-pointer transition-all active:scale-95"
                      >
                        <Bell className="w-2.5 h-2.5" />
                        <span>Activer sur l'écran</span>
                      </button>
                    )}
                  </div>

                  <div className="max-h-[min(30rem,calc(100vh-8rem))] overflow-y-auto divide-y divide-slate-100 p-1">
                  {isLandlordView ? (
                    sortedNotifications.length === 0 ? (
                      <div className="p-6 text-center text-slate-400 text-xs">
                        <CheckCircle2 className="w-8 h-8 text-slate-300 mx-auto mb-2 opacity-50" />
                        <span>Aucune notification récente</span>
                      </div>
                    ) : (
                      sortedNotifications.map((n) => (
                        <div
                          key={n.id}
                          onClick={() => handleLandlordNotifClick(n)}
                          className={`p-3.5 rounded-2xl transition-all space-y-1.5 cursor-pointer group ${!n.read
                            ? n.type === 'lease_signed' || n.type === 'subscription_activated'
                              ? 'bg-emerald-50/90 border border-emerald-300 hover:bg-emerald-100/70 shadow-xs'
                              : n.type === 'subscription_expired'
                              ? 'bg-rose-50 border border-rose-300 hover:bg-rose-100/70 shadow-xs'
                              : n.type === 'subscription_alert'
                                ? 'bg-amber-50/90 border border-amber-300 hover:bg-amber-100/70 shadow-xs'
                                : n.type === 'incident_reported' || n.type === 'listing_rejected'
                                  ? 'bg-rose-50/70 border border-rose-200/80 hover:bg-rose-50'
                                  : n.type === 'listing_approved'
                                    ? 'bg-emerald-50/70 border border-emerald-200/80 hover:bg-emerald-50'
                                    : n.type === 'visit_requested' || n.type === 'message_received'
                                      ? 'bg-brand-50/80 border border-brand-200/90 shadow-xs hover:bg-brand-50'
                                      : 'bg-amber-50/70 border border-amber-200/60 hover:bg-amber-50'
                            : 'hover:bg-slate-50 border border-transparent'
                            }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-black text-slate-900 flex items-center gap-1.5 truncate">
                              <span
                                className={`w-2 h-2 rounded-full shrink-0 ${n.type === 'lease_signed' || n.type === 'subscription_activated'
                                  ? 'bg-emerald-500 animate-pulse ring-2 ring-emerald-200'
                                  : n.type === 'subscription_expired'
                                  ? 'bg-rose-600 animate-ping'
                                  : n.type === 'subscription_alert'
                                    ? 'bg-amber-500 animate-pulse'
                                    : n.type === 'incident_reported' || n.type === 'listing_rejected'
                                      ? 'bg-rose-500 animate-pulse'
                                      : n.type === 'listing_approved'
                                        ? 'bg-emerald-500'
                                        : n.type === 'visit_requested' || n.type === 'message_received'
                                          ? 'bg-brand-500 animate-pulse ring-2 ring-brand-200'
                                          : 'bg-amber-500'
                                  }`}
                              />
                              <span className="truncate">{n.title}</span>
                            </span>
                            <div className="flex items-center gap-1.5 shrink-0">
                              <span className="text-[10px] text-slate-400 font-medium shrink-0">{formatNotificationTime(n)}</span>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  LeaseService.deleteNotification(n.id);
                                  updateNotifications();
                                }}
                                className="p-1 rounded-md text-slate-300 hover:text-rose-500 hover:bg-rose-50 transition-colors"
                                title="Supprimer la notification"
                              >
                                <X className="w-3 h-3" />
                              </button>
                            </div>
                          </div>

                          <p className="text-xs text-slate-600 leading-snug">{n.message}</p>

                          {/* Badge Visite demandée ou Message reçu */}
                          {(n.type === 'visit_requested' || n.type === 'message_received') && (
                            <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                              {n.visitDate && (
                                <span className="text-[10px] font-bold text-brand-700 bg-brand-100/80 px-2 py-0.5 rounded-md flex items-center gap-1">
                                  <Calendar className="w-3 h-3 text-brand-600" />
                                  <span>{n.visitDate} ({n.visitTimeSlot || 'Créneau'})</span>
                                </span>
                              )}
                              {n.visitorPhone && (
                                <span className="text-[10px] font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded-md flex items-center gap-1">
                                  <Phone className="w-3 h-3 text-slate-500" />
                                  <span>{n.visitorPhone}</span>
                                </span>
                              )}
                            </div>
                          )}

                          {/* Badge Photos si incident */}
                          {n.photos && n.photos.length > 0 && (
                            <div className="flex items-center gap-1.5 pt-0.5">
                              <span className="text-[10px] font-bold text-amber-800 bg-amber-100/80 px-2 py-0.5 rounded-md flex items-center gap-1">
                                <Wrench className="w-3 h-3 text-amber-600" />
                                <span>{n.photos.length} photo{n.photos.length > 1 ? 's' : ''} constatée{n.photos.length > 1 ? 's' : ''}</span>
                              </span>
                            </div>
                          )}

                          <div className="pt-1 flex items-center justify-between">
                            <span className="text-[10px] font-mono font-bold text-slate-400">
                              {n.incidentId || n.leaseId || n.listingId || n.convId}
                            </span>
                            <span className="text-xs font-black text-brand-600 group-hover:text-brand-700 flex items-center gap-1 cursor-pointer">
                              <span>
                                {n.type === 'subscription_activated'
                                  ? 'Gérer mon abonnement'
                                  : n.type === 'subscription_alert' || n.type === 'subscription_expired'
                                    ? 'Surclasser / Renouveler'
                                    : n.type === 'visit_requested'
                                      ? 'Voir la demande & Répondre'
                                      : n.type === 'message_received'
                                        ? 'Lire le message & Répondre'
                                        : n.type === 'incident_reported'
                                          ? 'Traiter la panne'
                                          : (n.type === 'listing_approved' || n.type === 'listing_rejected')
                                            ? 'Gérer mon annonce'
                                            : n.type === 'payment_declared'
                                              ? 'Vérifier le paiement'
                                              : n.type === 'notice_received'
                                                ? 'Voir le préavis'
                                                : 'Voir le bail'}
                              </span>
                              <ExternalLink className="w-3 h-3" />
                            </span>
                          </div>
                        </div>
                      ))
                    )
                  ) : (
                    sortedTenantNotifs.length === 0 ? (
                      <div className="p-6 text-center text-slate-400 text-xs">
                        <CheckCircle2 className="w-8 h-8 text-slate-300 mx-auto mb-2 opacity-50" />
                        <span>Aucune notification pour le moment</span>
                      </div>
                    ) : (
                      sortedTenantNotifs.map((n) => {
                        const isNotice = n.type === 'notice_issued';
                        const isReminder = n.type === 'reminder_received';
                        const cardBg = !n.read
                          ? isNotice
                            ? 'bg-rose-50/80 border border-rose-200/90'
                            : isReminder
                              ? 'bg-amber-50/80 border border-amber-200/90'
                              : 'bg-emerald-50/70 border border-emerald-200/80'
                          : 'hover:bg-slate-50 border border-transparent';
                        const dotColor = !n.read
                          ? isNotice
                            ? 'bg-rose-500 animate-pulse ring-2 ring-rose-200'
                            : isReminder
                              ? 'bg-amber-500 animate-pulse ring-2 ring-amber-200'
                              : 'bg-emerald-500 animate-pulse ring-2 ring-emerald-200'
                          : 'bg-slate-300';
                        const linkColor = isNotice
                          ? 'text-rose-600 hover:text-rose-700'
                          : isReminder
                            ? 'text-amber-600 hover:text-amber-700'
                            : 'text-emerald-600 hover:text-emerald-700';

                        return (
                          <div
                            key={n.id}
                            onClick={() => handleTenantNotifClick(n)}
                            className={`p-3.5 rounded-2xl transition-all space-y-1.5 cursor-pointer group hover:shadow-xs active:scale-[0.99] ${cardBg}`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-black text-slate-900 flex items-center gap-1.5 truncate">
                                <span className={`w-2 h-2 rounded-full shrink-0 ${dotColor}`} />
                                {n.title}
                              </span>
                              <span className="text-[10px] text-slate-400 font-medium shrink-0">{formatNotificationTime(n)}</span>
                            </div>

                            <p className="text-xs text-slate-600 leading-snug">{n.message}</p>

                            <div className="pt-1 flex items-center justify-between text-[11px]">
                              <span className="text-[10px] text-slate-400 font-semibold italic">
                                De : {n.actor || 'Bailleur'}
                              </span>
                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    TenantNotificationService.deleteNotification(n.id);
                                    setTenantNotifs(TenantNotificationService.getNotifications(user));
                                  }}
                                  className="p-1 rounded-md text-slate-300 hover:text-rose-500 hover:bg-rose-50 transition-colors"
                                  title="Supprimer la notification"
                                >
                                  <X className="w-3 h-3" />
                                </button>
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleTenantNotifClick(n);
                                  }}
                                  className={`text-xs font-bold flex items-center gap-1 cursor-pointer ${linkColor}`}
                                >
                                  <span>{n.actionLabel || 'Consulter'}</span>
                                  <ExternalLink className="w-3 h-3" />
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })
                    )
                  )}
                </div>
              </div>
              </>,
              document.body
            )}
          </div>

          {/* ============================================================== */}
          {/* ACCÈS DIRECT CONSOLE SUPER-ADMIN (SÉCURITÉ & MODÉRATION)       */}
          {/* ============================================================== */}
          {isAdmin && (
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2 sm:py-2.5 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-black shadow-md shadow-rose-900/20 active:scale-95 transition-all shrink-0 cursor-pointer"
            >
              <ShieldAlert className="w-4 h-4" />
              <span className="hidden sm:inline">Console Sécurité</span>
              <span className="sm:hidden">Admin</span>
              {unreadAlertsCount > 0 && (
                <span className="px-1.5 py-0.2 rounded-full bg-white text-rose-700 text-[10px] font-black animate-pulse">
                  {unreadAlertsCount}
                </span>
              )}
            </Link>
          )}

          {/* ============================================================== */}
          {/* ACTIONS STRICTEMENT RÉSERVÉES AU BAILLEUR                      */}
          {/* ============================================================== */}
          {isLandlord && (
            <>
              {/* Badge Formule Actuelle & Accès Surclassement 1-Clic à tout moment */}
              {userSub === null ? (
                <div
                  aria-hidden="true"
                  className="inline-flex items-center w-24 sm:w-36 h-7 sm:h-8 rounded-xl sm:rounded-2xl bg-slate-100/90 dark:bg-slate-800/70 border border-slate-200/70 dark:border-slate-700/60 shrink-0"
                />
              ) : userSub.plan === 'pro' ? (
                <button
                  type="button"
                  onClick={() => setIsUpgradeModalOpen(true)}
                  className={`inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-xl sm:rounded-2xl text-[11px] sm:text-xs font-bold border transition-all cursor-pointer active:scale-95 shrink-0 shadow-2xs ${
                    userSub.isExpired
                      ? 'bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border-rose-300 shadow-sm animate-pulse'
                      : userSub.daysRemaining === 0
                      ? 'bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border-rose-300 animate-pulse'
                      : userSub.daysRemaining === 1
                      ? 'bg-orange-50 dark:bg-orange-950/40 text-orange-700 dark:text-orange-300 border-orange-300'
                      : userSub.daysRemaining === 2
                      ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border-amber-300'
                      : 'bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800 hover:bg-indigo-100'
                  }`}
                  title="Formule Entreprise & Pro active (5 000 FCFA / 30 jours). Cliquez pour gérer ou renouveler."
                >
                  <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-indigo-600 shrink-0" />
                  <span className="hidden sm:inline">
                    {userSub.isExpired
                      ? '🔴 Pro Expiré (Réactiver)'
                      : userSub.daysRemaining === 0
                      ? '🚨 Pro : Expire aujourd’hui'
                      : userSub.daysRemaining === 1
                      ? '⚠️ Pro : Expire demain (J-1)'
                      : userSub.daysRemaining === 2
                      ? '⏳ Pro : 2j restants (J-2)'
                      : typeof userSub.daysRemaining === 'number' && Number.isFinite(userSub.daysRemaining)
                      ? `👑 Formule Pro (${userSub.daysRemaining}j)`
                      : '👑 Formule Pro (Actif)'}
                  </span>
                  <span className="sm:hidden font-extrabold text-[10.5px]">
                    {userSub.isExpired
                      ? '🔴 Pro'
                      : typeof userSub.daysRemaining === 'number' && Number.isFinite(userSub.daysRemaining)
                      ? `👑 Pro (${userSub.daysRemaining}j)`
                      : '👑 Pro • Actif'}
                  </span>
                </button>
              ) : userSub?.plan === 'serenite' ? (
                <button
                  type="button"
                  onClick={() => setIsUpgradeModalOpen(true)}
                  className="inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-xl sm:rounded-2xl text-[11px] sm:text-xs font-bold border border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 transition-all cursor-pointer active:scale-95 shrink-0 shadow-2xs"
                  title="Formule Sérénité active : Baux illimités (2% / loyer perçu). Cliquez pour surclasser en Formule Pro."
                >
                  <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-600 fill-emerald-500 shrink-0" />
                  <span className="hidden sm:inline">⚡ Sérénité (Illimité)</span>
                  <span className="sm:hidden font-extrabold text-[10.5px]">⚡ Sérénité</span>
                  <span className="text-[9.5px] sm:text-[10px] text-emerald-700 dark:text-emerald-400 font-extrabold underline ml-0.5">
                    Surclasser
                  </span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsUpgradeModalOpen(true)}
                  className="inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-xl sm:rounded-2xl text-[11px] sm:text-xs font-bold border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 hover:bg-amber-100 transition-all cursor-pointer active:scale-95 shrink-0 shadow-2xs"
                  title="Formule Découverte active : 2 baux inclus. Cliquez pour activer Sérénité ou Pro (illimité)."
                >
                  <Zap className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-amber-600 fill-amber-500 shrink-0" />
                  <span className="hidden sm:inline">🌱 Formule Découverte</span>
                  <span className="sm:hidden font-extrabold text-[10.5px]">🌱 Découverte</span>
                  <span className="text-[9.5px] sm:text-[10px] text-amber-700 dark:text-amber-400 font-extrabold underline ml-0.5">
                    Surclasser
                  </span>
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  const check = PlanService.canLandlordRecordManualPayment(user?.id);
                  if (!check.allowed) {
                    notifySave(
                      check.reason || 'Encaissement manuel réservé à la Formule Pro.',
                      'Formule Sérénité • Encaissement bloqué'
                    );
                    setUpgradeInitialTab('pro');
                    setIsUpgradeModalOpen(true);
                    return;
                  }
                  if (onOpenQuickAction) {
                    onOpenQuickAction('new_payment');
                  } else {
                    router.push('/payments?action=new');
                  }
                }}
                className={`hidden sm:inline-flex items-center gap-2 px-3.5 py-2.5 rounded-2xl text-xs font-bold transition-all cursor-pointer ${
                  userSub?.plan === 'serenite'
                    ? 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700 hover:border-amber-400'
                    : 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-md shadow-emerald-500/20 active:scale-95'
                }`}
                title={
                  userSub?.plan === 'serenite'
                    ? 'Formule Sérénité : Encaissement manuel bloqué (100% Mobile Money). Cliquez pour passer en Pro.'
                    : 'Encaisser un loyer'
                }
              >
                {userSub?.plan === 'serenite' ? (
                  <ShieldAlert className="w-4 h-4 text-amber-600" />
                ) : (
                  <Receipt className="w-4 h-4" />
                )}
                <span>Encaisser loyer</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  const check = PlanService.canLandlordSignNewLease(user);
                  if (!check.allowed) {
                    setIsUpgradeModalOpen(true);
                    return;
                  }
                  router.push('/leases/new');
                }}
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-2xl bg-gradient-to-r from-brand-500 to-brand-600 hover:from-brand-600 hover:to-brand-700 text-white text-xs font-extrabold shadow-pink-glow active:scale-95 transition-all cursor-pointer shrink-0"
              >
                <Plus className="w-4 h-4 stroke-[3]" />
                <span>Nouveau bail</span>
              </button>
            </>
          )}

          {/* ============================================================== */}
          {/* ACTIONS STRICTEMENT RÉSERVÉES AU LOCATAIRE                     */}
          {/* ============================================================== */}
          {isTenant && (
            <>
              <button
                type="button"
                onClick={() => {
                  if (onOpenTenantAction) {
                    onOpenTenantAction('declare_payment');
                  } else {
                    router.push('/portal?action=declare_payment');
                  }
                }}
                className="hidden sm:inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black shadow-md shadow-emerald-600/25 active:scale-95 transition-all cursor-pointer shrink-0"
              >
                <Smartphone className="w-4 h-4" />
                <span>
                  Déclarer<span className="hidden sm:inline"> un paiement</span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  if (onOpenTenantAction) {
                    onOpenTenantAction('report_issue');
                  } else {
                    router.push('/incidents?action=new');
                  }
                }}
                className="hidden xl:inline-flex items-center gap-2 px-3.5 py-2.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shadow-sm active:scale-95 transition-all cursor-pointer"
              >
                <Wrench className="w-4 h-4 text-brand-400" />
                <span>Signaler une panne</span>
              </button>
            </>
          )}
        </div>
      </header>

      {/* Global Search & Multi-Criteria Filters Modal */}
      <GlobalSearchModal
        isOpen={isSearchModalOpen}
        onClose={() => setIsSearchModalOpen(false)}
        initialQuery={searchVal}
      />

      {/* Upgrade Plan Modal */}
      <UpgradePlanModal
        isOpen={isUpgradeModalOpen}
        onClose={() => setIsUpgradeModalOpen(false)}
        initialPlanTab={upgradeInitialTab}
        onSuccess={() => {
          setIsUpgradeModalOpen(false);
          router.push('/leases/new');
        }}
      />
    </>
  );
}
