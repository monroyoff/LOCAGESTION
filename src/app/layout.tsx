import type { Metadata, Viewport } from 'next';
import './globals.css';
import '@/styles/landing.css';
import { SpaceProvider } from '@/lib/context/space-context';
import { GlobalDownloadToast } from '@/components/ui/GlobalDownloadToast';
import { GlobalCenterToast } from '@/components/ui/GlobalCenterToast';
import { GlobalSyncProvider } from '@/components/layout/GlobalSyncProvider';
import { FedaPayReturnHandler } from '@/components/layout/FedaPayReturnHandler';
import { SuperAdminImpersonationBanner } from '@/components/layout/SuperAdminImpersonationBanner';
import { LockScreenPushPrompt } from '@/components/notifications/LockScreenPushPrompt';

import { SITE_CONFIG } from '@/lib/config/site';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: 'LOCAGESTION — Plateforme de Gestion Locative & Immobilière UEMOA & CEMAC',
    template: '%s | LOCAGESTION',
  },
  description:
    'SaaS moderne de gestion locative, baux électroniques certifiés OHADA, encaissement de loyers Mobile Money & devises FCFA, et annonces immobilières en Afrique.',
  applicationName: 'LOCAGESTION',
  keywords: [
    'gestion locative Afrique',
    'baux certifiés OHADA',
    'quittances de loyer numériques',
    'Mobile Money Wave MTN Moov Orange',
    'immobilier UEMOA CEMAC',
    'Bénin',
    'Côte d’Ivoire',
    'Sénégal',
    'Togo',
    'Cameroun',
    'locagestion.site',
  ],
  authors: [{ name: 'LOCAGESTION', url: 'https://locagestion.site' }],
  creator: 'LOCAGESTION',
  publisher: 'LOCAGESTION',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'LOCAGESTION',
  },
  manifest: '/manifest.json',
  openGraph: {
    title: 'LOCAGESTION — Plateforme de Gestion Locative & Immobilière UEMOA & CEMAC',
    description:
      'SaaS moderne de gestion locative, baux électroniques certifiés OHADA, encaissement de loyers Mobile Money & devises FCFA, et annonces immobilières en Afrique.',
    url: 'https://locagestion.site',
    siteName: 'LOCAGESTION',
    locale: 'fr_FR',
    type: 'website',
    images: [
      {
        url: '/feature-graphic-1024x500.png',
        width: 1024,
        height: 500,
        alt: 'LOCAGESTION — Plateforme de Gestion Locative UEMOA & CEMAC',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LOCAGESTION — Gestion Locative & Baux OHADA',
    description:
      'Plateforme PropTech tout-en-un de gestion locative et immobilière en Afrique francophone (UEMOA & CEMAC).',
    images: ['/feature-graphic-1024x500.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0e1117',
};

// Sous-ensemble strictement trié par ordre alphabétique des icônes Material Symbols utilisées (4,03 Mo -> 11,1 Ko, -99,72 %)
// Règle d'Or 64 : Toute nouvelle icône material-symbols-outlined doit être ajoutée ici par ordre alphabétique exact.
const MATERIAL_SYMBOLS_ICONS = [
  'account_balance',
  'apartment',
  'arrow_forward',
  'arrow_upward',
  'balance',
  'beach_access',
  'bolt',
  'call_split',
  'chat',
  'check_circle',
  'chevron_left',
  'chevron_right',
  'close',
  'contract_delete',
  'credit_card',
  'currency_exchange',
  'dashboard',
  'devices',
  'directions_bus',
  'directions_walk',
  'domain',
  'electric_bolt',
  'expand_more',
  'flight_takeoff',
  'gavel',
  'handshake',
  'home',
  'info',
  'local_fire_department',
  'location_on',
  'lock',
  'login',
  'menu',
  'near_me',
  'notifications_active',
  'pause',
  'payments',
  'person',
  'play_arrow',
  'point_of_sale',
  'public',
  'qr_code',
  'qr_code_2',
  'qr_code_scanner',
  'savings',
  'school',
  'search',
  'search_check',
  'search_off',
  'shield',
  'shield_lock',
  'smartphone',
  'speed',
  'store',
  'storefront',
  'support_agent',
  'sync',
  'timer_off',
  'travel_explore',
  'verified',
  'verified_user',
  'water_drop',
  'widgets',
  'wifi',
].join(',');

const MATERIAL_SYMBOLS_STYLESHEET_URL = `https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0..1,0&icon_names=${MATERIAL_SYMBOLS_ICONS}&display=block`;

// Script anti-FOUT synchrone : masque les ligatures brutes (ex: contract_delete) tant que la police n'est pas réellement chargée
const MATERIAL_SYMBOLS_GUARD_SCRIPT = `(function(){try{if(!document.fonts)return;var r=document.documentElement;function isReady(){var ok=false;document.fonts.forEach(function(f){if(f.family&&f.family.indexOf('Material Symbols Outlined')!==-1&&f.status==='loaded')ok=true;});return ok;}function mark(){if(isReady()){r.setAttribute('data-ms-icons','ready');return true;}return false;}if(mark())return;r.setAttribute('data-ms-icons','loading');if(document.fonts.addEventListener){document.fonts.addEventListener('loadingdone',mark);}function triggerLoad(){if(mark())return;if(document.fonts.load){document.fonts.load('400 24px "Material Symbols Outlined"','home').then(mark).catch(function(){});}}if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',triggerLoad,{once:true});}else{triggerLoad();}window.addEventListener('load',triggerLoad,{once:true});}catch(e){}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className="h-full" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <link
          href={MATERIAL_SYMBOLS_STYLESHEET_URL}
          rel="stylesheet"
        />
        <script
          dangerouslySetInnerHTML={{ __html: MATERIAL_SYMBOLS_GUARD_SCRIPT }}
        />
      </head>
      <body
        className="h-full bg-[#F4F6F9] text-slate-900 antialiased selection:bg-brand-500 selection:text-white"
        suppressHydrationWarning
      >
        <SpaceProvider>
          <SuperAdminImpersonationBanner />
          <GlobalSyncProvider>
            {children}
            <GlobalDownloadToast />
            <GlobalCenterToast />
            <FedaPayReturnHandler />
            <LockScreenPushPrompt />
          </GlobalSyncProvider>
        </SpaceProvider>
      </body>
    </html>
  );
}
