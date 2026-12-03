import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Smartphone, ShieldCheck, CheckCircle2, ArrowRight, Download, Globe } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Télécharger l’Application Mobile Android & iOS',
  description:
    'Téléchargez l’application mobile officielle LOCAGESTION sur Android (Google Play) ou installez-la en 1 clic sur iPhone / Safari pour gérer vos baux et quittances.',
  alternates: {
    canonical: 'https://locagestion.site/download',
  },
};

export default function DownloadPage() {
  return (
    <div className="min-h-screen bg-[#0e1117] text-white flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto w-full space-y-6">
        <div className="text-center space-y-3">
          <Link href="/" className="inline-flex items-center gap-3 justify-center">
            <div className="w-12 h-12 rounded-2xl bg-white/10 p-1.5 border border-white/15 shadow-lg">
              <img src="/icon-192.png" alt="LOCAGESTION" className="w-full h-full object-contain" />
            </div>
            <div className="text-left">
              <span className="text-2xl font-black tracking-tight block">
                LOCA<span className="text-brand-400">GESTION</span>
              </span>
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">
                PROPTECH DE L&apos;IMMOBILIER
              </span>
            </div>
          </Link>

          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
            Installez LOCAGESTION sur votre smartphone
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-lg mx-auto leading-relaxed">
            Accédez à vos contrats de bail certifiés OHADA, vos quittances officielles PDF avec QR Code et vos alertes en temps réel depuis Android, iPhone ou navigateur Web.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Android */}
          <div className="bg-[#171b24] border border-white/10 rounded-3xl p-6 space-y-4 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-2xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center">
                <Smartphone className="w-5 h-5" />
              </div>
              <h2 className="text-base font-black text-white">Android (Google Play &amp; PWA)</h2>
              <p className="text-xs text-slate-400 leading-relaxed">
                Ouvrez <strong>locagestion.site</strong> dans Google Chrome sur Android, appuyez sur le menu <strong>⋮</strong> puis choisissez <strong>« Installer l&apos;application »</strong> ou téléchargez l&apos;app officielle sur Google Play.
              </p>
            </div>
            <a
              href="https://play.google.com/store/apps/details?id=com.locagestion.app"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-black text-xs transition-all"
            >
              <Download className="w-4 h-4" />
              <span>Ouvrir sur Google Play</span>
            </a>
          </div>

          {/* iPhone / Web */}
          <div className="bg-[#171b24] border border-white/10 rounded-3xl p-6 space-y-4 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-2xl bg-brand-500/15 text-brand-400 flex items-center justify-center">
                <Globe className="w-5 h-5" />
              </div>
              <h2 className="text-base font-black text-white">iPhone (Safari) &amp; Ordinateur</h2>
              <p className="text-xs text-slate-400 leading-relaxed">
                Dans Safari sur iPhone/iPad, appuyez sur le bouton <strong>Partager</strong> puis sur <strong>« Sur l&apos;écran d&apos;accueil »</strong> pour installer l&apos;icône LOCAGESTION en plein écran.
              </p>
            </div>
            <Link
              href="/auth/login"
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-black text-xs transition-all"
            >
              <span>Accéder à mon espace Web</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="bg-[#171b24] border border-white/10 rounded-2xl p-4 flex flex-wrap items-center justify-center gap-4 text-[11px] text-slate-300">
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>100% Gratuit pour les Locataires &amp; Démarcheurs</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-brand-400" />
            <span>Quittances &amp; Baux certifiés UEMOA / CEMAC</span>
          </span>
        </div>
      </div>
    </div>
  );
}
