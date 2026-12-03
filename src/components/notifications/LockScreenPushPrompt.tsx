'use client';

import { useState, useEffect } from 'react';
import { BellRing, ShieldCheck, X } from 'lucide-react';
import { PushNotificationService } from '@/lib/services/push-notification-service';
import { AuthService } from '@/lib/services/auth-service';

export function LockScreenPushPrompt() {
  const [visible, setVisible] = useState(false);
  const [isActivating, setIsActivating] = useState(false);
  const [isGranted, setIsGranted] = useState(false);

  useEffect(() => {
    // Ne jamais interrompre un visiteur anonyme sur la Landing Page ou les pages publiques
    const checkState = () => {
      const currentUser = AuthService.getCurrentUser();
      if (!currentUser) {
        setVisible(false);
        return;
      }
      const state = PushNotificationService.getPermissionState();
      if (state === 'granted') {
        setIsGranted(true);
        setVisible(false);
      } else if (PushNotificationService.shouldShowPrompt()) {
        setVisible(true);
      }
    };

    const timer = setTimeout(checkState, 5000);

    const handleDismiss = () => setVisible(false);
    const handlePermissionChange = (e: any) => {
      if (e.detail?.permission === 'granted') {
        setIsGranted(true);
        setVisible(false);
      }
    };

    window.addEventListener('locagestion:push_prompt_dismissed', handleDismiss);
    window.addEventListener('locagestion:push_permission_changed', handlePermissionChange);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('locagestion:push_prompt_dismissed', handleDismiss);
      window.removeEventListener('locagestion:push_permission_changed', handlePermissionChange);
    };
  }, []);

  const handleActivate = async () => {
    setIsActivating(true);
    try {
      const granted = await PushNotificationService.requestPermission();
      if (granted) {
        setIsGranted(true);
        setTimeout(() => setVisible(false), 2000);
      } else {
        setVisible(false);
      }
    } finally {
      setIsActivating(false);
    }
  };

  const handleDismiss = () => {
    PushNotificationService.dismissPrompt();
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 right-4 left-4 sm:left-auto sm:w-96 z-50 animate-in fade-in slide-in-from-bottom-5 duration-300">
      <div className="p-4 rounded-3xl bg-slate-900/95 backdrop-blur-md text-white border border-slate-700/80 shadow-2xl flex flex-col gap-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-brand-500/20 text-brand-400 border border-brand-500/30 flex items-center justify-center shrink-0">
              <BellRing className="w-5 h-5 animate-bounce" />
            </div>
            <div>
              <h4 className="text-xs font-black text-white flex items-center gap-1.5">
                <span>Alertes sur Écran Verrouillé</span>
                <span className="text-[9px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-1.5 py-0.2 rounded-full font-bold">
                  Nouveau
                </span>
              </h4>
              <p className="text-[11px] text-slate-300 mt-0.5 leading-snug">
                Recevez vos alertes de loyers, quittances et baux même téléphone verrouillé ou éteint.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleDismiss}
            className="text-slate-400 hover:text-white p-1 rounded-lg transition-colors cursor-pointer"
            title="Ignorer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {isGranted ? (
          <div className="p-2 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs font-bold flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Alertes écran verrouillé activées avec succès !</span>
          </div>
        ) : (
          <div className="flex items-center gap-2 pt-1 border-t border-slate-800">
            <button
              type="button"
              disabled={isActivating}
              onClick={handleActivate}
              className="flex-1 py-2 px-3 rounded-xl bg-brand-500 hover:bg-brand-600 text-white text-xs font-black shadow-pink-glow transition-all active:scale-95 cursor-pointer disabled:opacity-50 text-center"
            >
              {isActivating ? 'Activation en cours...' : 'Activer maintenant'}
            </button>
            <button
              type="button"
              onClick={handleDismiss}
              className="py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition-all cursor-pointer"
            >
              Plus tard
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
