'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';
import { StatCards } from '@/components/dashboard/StatCards';
import { OccupancyStatusBanner } from '@/components/dashboard/OccupancyStatusBanner';
import { RentCollectionBreakdown } from '@/components/dashboard/RentCollectionBreakdown';
import { RecentPaymentsTable } from '@/components/dashboard/RecentPaymentsTable';
import { ReceiptModal } from '@/components/dashboard/ReceiptModal';
import { WhatsAppReminderModal } from '@/components/dashboard/WhatsAppReminderModal';
import { QuickActionModal } from '@/components/dashboard/QuickActionModal';
import { MOCK_KPIS } from '@/lib/data/mock-data';
import { UserSpace, PaymentTransaction, DashboardKPIs, Property } from '@/lib/types';
import { PropertyService } from '@/lib/services/property-service';
import { useSpace } from '@/lib/context/space-context';
import { Sparkles, CheckCircle2, AlertCircle, AlertTriangle, ArrowUpRight, Wrench, ArrowRight } from 'lucide-react';
import { IncidentService } from '@/lib/services/incident-service';
import { LeaseService } from '@/lib/services/lease-service';
import { PaymentService } from '@/lib/services/payment-service';
import { PlanService } from '@/lib/services/plan-service';
import { SyncService } from '@/lib/services/sync-service';
import { UpgradePlanModal } from '@/components/plans/UpgradePlanModal';
import { notifyAction } from '@/lib/notifications/action-notifier';
import { Footer } from '@/components/layout/Footer';
import { SkeletonLandlordDashboard } from '@/components/ui/SkeletonLoader';
import { LandingPage } from '@/components/landing/LandingPage';

export default function DashboardPage() {
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const { user, activeSpace, switchSpace, isLandlord, isTenant, isDemarcheur } = useSpace();
  const [hasAuthSession, setHasAuthSession] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      try {
        return !!localStorage.getItem('locagestion_auth_user');
      } catch {
        return false;
      }
    }
    return false;
  });
  const [payments, setPayments] = useState<PaymentTransaction[]>([]);
  const [userProperties, setUserProperties] = useState<Property[]>([]);
  const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState(false);
  const [subAlert, setSubAlert] = useState(() => PlanService.getSubscriptionAlertBanner(user));

  useEffect(() => {
    const handlePlanChange = () => {
      setSubAlert(PlanService.getSubscriptionAlertBanner(user));
    };
    window.addEventListener('locagestion:plan_changed', handlePlanChange);
    return () => window.removeEventListener('locagestion:plan_changed', handlePlanChange);
  }, [user]);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 350);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isDemarcheur) {
      router.replace('/listings');
    }
  }, [isDemarcheur, router]);

  // Modals state
  const [selectedPayment, setSelectedPayment] = useState<PaymentTransaction | null>(null);
  const [reminderPayment, setReminderPayment] = useState<PaymentTransaction | null>(null);
  const [quickAction, setQuickAction] = useState<'new_lease' | 'new_payment' | 'new_property' | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [pendingIncidents, setPendingIncidents] = useState(0);
  const [dashboardKPIs, setDashboardKPIs] = useState<DashboardKPIs>(MOCK_KPIS);
  const [dashboardPaymentTab, setDashboardPaymentTab] = useState<'all' | 'paye' | 'en_retard' | 'partiel'>('all');

  // Synchronisation dynamique complète des données du patrimoine et finances du bailleur
  useEffect(() => {
    const refreshDashboardData = () => {
      const props = PropertyService.getPropertiesForUser(user, false);
      setUserProperties(props);

      const userPayments = PaymentService.getVerifiedPaymentsForLandlord(user);
      setPayments(userPayments);

      const landlordIncidents = IncidentService.getIncidentsForLandlord(user);
      const active = landlordIncidents.filter((i) => i.status !== 'resolu').length;
      setPendingIncidents(active);
      const totalExpenses = landlordIncidents.reduce((acc, curr) => acc + (curr.artisanFee || 0), 0);

      const totalUnits = props.reduce(
        (acc, p) => acc + (p.totalUnits || (p.unitsList ? p.unitsList.length : 1)),
        0
      );
      const occupiedUnits = props.reduce(
        (acc, p) =>
          acc +
          (p.occupiedUnits ||
            (p.unitsList ? p.unitsList.filter((u) => u.status === 'occupe').length : 0)),
        0
      );
      const vacantUnits = Math.max(0, totalUnits - occupiedUnits);
      const occupancyPercentage = totalUnits > 0 ? Math.round((occupiedUnits / totalUnits) * 100) : 0;
      const totalMonthlyPotential = props.reduce(
        (acc, p) => acc + (p.monthlyRevenue || 0),
        0
      );

      // Inventaire exhaustif et authentique des baux du bailleur
      const landlordLeases = LeaseService.getLeasesForLandlord(user);
      const activeLeases = landlordLeases.filter((l) => l.status === 'actif' && !l.isArchived);
      const pendingLeases = landlordLeases.filter((l) => l.status === 'en_attente_signature' && !l.isArchived);
      const currentLeases = landlordLeases.filter((l) => (l.status === 'actif' || l.status === 'en_attente_signature') && !l.isArchived);
      const resiliatedLeases = landlordLeases.filter((l) => l.status === 'resilie' || l.status === 'supprime' || l.isArchived);
      const totalLeasesCount = landlordLeases.length;

      const activeMonthlyRent = activeLeases.reduce((acc, l) => acc + (l.rent || 0), 0);
      const currentMonthlyRent = currentLeases.reduce((acc, l) => acc + (l.rent || 0), 0);
      const expectedMonthlyAmount = activeMonthlyRent > 0 ? activeMonthlyRent : (currentMonthlyRent > 0 ? currentMonthlyRent : totalMonthlyPotential);

      const paidPayments = userPayments.filter((p) => p.status === 'paye');
      const collectedAmount = paidPayments.reduce((acc, p) => acc + (p.amount || 0), 0);

      // Décompte précis des baux actifs ayant fait l'objet d'un règlement effectif
      const paidLeaseIds = new Set(paidPayments.map((p) => p.leaseId).filter(Boolean));
      const paidActiveCount = activeLeases.filter(
        (l) => paidLeaseIds.has(l.id) || paidPayments.some((p) => p.tenantName?.toLowerCase().includes(l.tenant.toLowerCase()))
      ).length;
      const effectivePaidCount = Math.max(paidActiveCount, Math.min(activeLeases.length, paidPayments.length));
      const overdueActiveCount = Math.max(0, activeLeases.length - effectivePaidCount);

      const averageRentAmount = totalUnits > 0 ? Math.round(totalMonthlyPotential / totalUnits) : 0;

      setDashboardKPIs({
        collectedRent: {
          amount: collectedAmount,
          variationPct: 0,
          periodLabel: 'ce mois',
        },
        totalExpenses: {
          amount: totalExpenses,
          variationPct: 0,
          periodLabel: 'ce mois',
        },
        averageRent: {
          amount: averageRentAmount,
          variationPct: 0,
          periodLabel: 'par lot',
        },
        netIncome: {
          amount: Math.max(0, collectedAmount - totalExpenses),
          variationPct: 0,
          periodLabel: 'marge nette',
        },
        occupancyRate: {
          totalUnits,
          occupiedUnits,
          vacantUnits,
          reservedUnits: 0,
          inMaintenanceUnits: 0,
          percentage: occupancyPercentage,
        },
        rentBreakdown: {
          paidAmount: collectedAmount,
          paidCount: effectivePaidCount,
          paidPct:
            expectedMonthlyAmount > 0
              ? Math.min(100, Math.round((collectedAmount / expectedMonthlyAmount) * 100))
              : collectedAmount > 0
              ? 100
              : 0,
          partialAmount: 0,
          partialCount: 0,
          partialPct: 0,
          overdueAmount: Math.max(0, expectedMonthlyAmount - collectedAmount),
          overdueCount: overdueActiveCount,
          overduePct:
            expectedMonthlyAmount > 0
              ? Math.max(0, 100 - Math.round((collectedAmount / expectedMonthlyAmount) * 100))
              : 0,
          totalLeasesCount,
          activeLeasesCount: activeLeases.length,
          pendingLeasesCount: pendingLeases.length,
          currentLeasesCount: currentLeases.length,
          resiliatedLeasesCount: resiliatedLeases.length,
          expectedMonthlyAmount,
        },
      });
    };

    refreshDashboardData();

    // Synchronisation instantanée dès l'arrivée sur le dashboard bailleur
    SyncService.sync(true).then(() => refreshDashboardData()).catch(() => {});

    const handleVisibilityChange = () => {
      if (typeof document !== 'undefined' && document.visibilityState === 'visible') {
        SyncService.sync(true).then(() => refreshDashboardData()).catch(() => {});
      }
    };

    window.addEventListener('locagestion:properties_updated', refreshDashboardData);
    window.addEventListener('locagestion:leases_updated', refreshDashboardData);
    window.addEventListener('locagestion:payments_updated', refreshDashboardData);
    window.addEventListener('locagestion:incidents_updated', refreshDashboardData);
    window.addEventListener('locagestion:auth_changed', refreshDashboardData);
    window.addEventListener('storage', refreshDashboardData);
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', handleVisibilityChange);
    }
    return () => {
      window.removeEventListener('locagestion:properties_updated', refreshDashboardData);
      window.removeEventListener('locagestion:leases_updated', refreshDashboardData);
      window.removeEventListener('locagestion:payments_updated', refreshDashboardData);
      window.removeEventListener('locagestion:incidents_updated', refreshDashboardData);
      window.removeEventListener('locagestion:auth_changed', refreshDashboardData);
      window.removeEventListener('storage', refreshDashboardData);
      if (typeof document !== 'undefined') {
        document.removeEventListener('visibilitychange', handleVisibilityChange);
      }
    };
  }, [user]);

  const handleDashboardCardClick = (cardId: string) => {
    if (cardId === 'collected') {
      router.push('/payments?status=paye');
    } else if (cardId === 'expenses') {
      router.push('/incidents');
    } else if (cardId === 'average') {
      router.push('/properties');
    } else if (cardId === 'net_income') {
      router.push('/payments');
    }
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    notifyAction(msg, 'Enregistrement validé !', 'success');
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  if (isDemarcheur) {
    return null;
  }

  if (isLoading) {
    return <SkeletonLandlordDashboard />;
  }

  return (
    <div className="min-h-screen bg-[#F4F6F9] text-slate-900 flex">
      {/* 1. Sidebar Navigation (StayWise / Rentable Obsidian Dark Style) */}
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        activeSpace={activeSpace}
        onSpaceChange={switchSpace}
      />

      {/* 2. Main Content Layout */}
      <div className="flex-1 flex flex-col min-w-0 lg:pl-72">
        {/* Sticky Header */}
        <Header
          onToggleSidebar={() => setSidebarOpen(true)}
          onOpenQuickAction={(action) => setQuickAction(action)}
        />

        {/* Dashboard Body */}
        <main className="flex-1 p-4 sm:p-8 max-w-7xl mx-auto w-full flex flex-col gap-6">
          {isLoading ? (
            <SkeletonLandlordDashboard />
          ) : (
            <>
              {/* 1. Welcome & Context Banner */}
              <div className="order-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 bg-gradient-to-r from-slate-900 via-[#131722] to-slate-900 rounded-3xl text-white shadow-xl relative overflow-hidden">
            {/* Background glowing sphere */}
            <div className="absolute -right-10 -bottom-10 w-44 h-44 bg-brand-500/20 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[11px] font-black bg-brand-500 text-white shadow-md shadow-brand-500/30">
                  <Sparkles className="w-3.5 h-3.5" />
                  {user?.companyName || user?.name || 'Mon Patrimoine'}
                </span>
                <span className="text-xs text-slate-400 font-medium hidden sm:inline">
                  • {dashboardKPIs.rentBreakdown.totalLeasesCount || 5} Baux gérés • {dashboardKPIs.occupancyRate.totalUnits} Lots
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black tracking-tight leading-tight">
                Bonjour {user?.firstName || (user?.name ? user.name.split(' ')[0] : 'Bailleur')} 👋, voici le point de gestion locative
              </h2>
              <p className="text-xs text-slate-300 mt-1 max-w-xl">
                {dashboardKPIs.occupancyRate.occupiedUnits === 0
                  ? "Bienvenue sur votre espace de gestion locative. Enregistrez vos biens et baux pour activer le suivi en direct."
                  : `${dashboardKPIs.rentBreakdown.paidCount} loyer${dashboardKPIs.rentBreakdown.paidCount > 1 ? 's ont' : ' a'} été perçu${dashboardKPIs.rentBreakdown.paidCount > 1 ? 's' : ''} ce mois-ci sur les ${dashboardKPIs.occupancyRate.occupiedUnits} lots occupés.`}
              </p>
            </div>

            <div className="relative z-10 flex items-center gap-3 self-start sm:self-auto">
              <button
                onClick={() => {
                  const check = PlanService.canLandlordSignNewLease(user);
                  if (!check.allowed) {
                    setIsUpgradeModalOpen(true);
                    return;
                  }
                  router.push('/leases/new');
                }}
                className="py-2.5 px-4 rounded-2xl bg-brand-500 hover:bg-brand-600 text-white text-xs font-black shadow-pink-glow transition-all active:scale-95 cursor-pointer"
              >
                + Nouveau bail
              </button>
            </div>
          </div>

          {/* Bannière Alerte Fin d'Abonnement Formule Pro (J-2, J-1, Jour J ou Expiré) */}
          {subAlert && (
            <div
              className={`order-1.5 p-4 sm:p-5 rounded-3xl border-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm animate-in fade-in duration-300 ${
                subAlert.level === 'expired' || subAlert.level === 'j-0'
                  ? 'bg-rose-50/90 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800'
                  : subAlert.level === 'j-1'
                  ? 'bg-orange-50/90 dark:bg-orange-950/40 border-orange-300 dark:border-orange-800'
                  : 'bg-amber-50/90 dark:bg-amber-950/40 border-amber-300 dark:border-amber-800'
              }`}
            >
              <div className="flex items-start sm:items-center gap-3.5">
                <div
                  className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 shadow-inner ${
                    subAlert.level === 'expired' || subAlert.level === 'j-0'
                      ? 'bg-rose-500/20 text-rose-600'
                      : subAlert.level === 'j-1'
                      ? 'bg-orange-500/20 text-orange-600'
                      : 'bg-amber-500/20 text-amber-600'
                  }`}
                >
                  <AlertTriangle className="w-6 h-6 stroke-[2.2]" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                        subAlert.level === 'expired' || subAlert.level === 'j-0'
                          ? 'bg-rose-200 text-rose-900 font-extrabold'
                          : subAlert.level === 'j-1'
                          ? 'bg-orange-200 text-orange-900'
                          : 'bg-amber-200 text-amber-900'
                      }`}
                    >
                      {subAlert.title}
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 dark:text-slate-200 font-semibold mt-1">
                    {subAlert.message}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsUpgradeModalOpen(true)}
                className="px-4 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-black shadow-md flex items-center gap-2 shrink-0 cursor-pointer active:scale-95 transition-all"
              >
                <Sparkles className="w-4 h-4" />
                <span>{subAlert.actionText}</span>
              </button>
            </div>
          )}

          {/* 2. Tableau Opérations Récentes & Suivi des Loyers */}
          {/* SUR MOBILE : order-2 (déplacé en haut juste avant le Statut du Parc Immobilier) */}
          {/* SUR DESKTOP (lg+) : lg:order-5 (placé après le visuel héro et les graphiques) */}
          <section
            aria-label="Opérations récentes"
            id="operations-suivi-loyers"
            className="order-2 lg:order-5"
          >
            <RecentPaymentsTable
              payments={payments}
              initialTab={dashboardPaymentTab}
              onSelectPayment={(p) => setSelectedPayment(p)}
              onSendReminder={(p) => setReminderPayment(p)}
            />
          </section>

          {/* 3. Statut du Parc Immobilier & Taux d'Occupation */}
          {/* SUR MOBILE : order-3 (juste après Opérations & Suivi des Loyers) */}
          {/* SUR DESKTOP (lg+) : lg:order-2 */}
          <section
            className="order-3 lg:order-2"
            aria-label="Parc et occupation"
            id="statut-du-parc-immobilier"
          >
            <OccupancyStatusBanner
              occupancy={dashboardKPIs.occupancyRate}
              onFilterStatus={() => router.push('/properties')}
            />
          </section>

          {/* 4. Suivi du Recouvrement des Loyers */}
          <section aria-label="Finances et encaissements" className="order-4 lg:order-3">
            <RentCollectionBreakdown breakdown={dashboardKPIs.rentBreakdown} />
          </section>

          {/* 5. Alerte Pannes & Interventions Signalées */}
          {pendingIncidents > 0 && (
            <section aria-label="Alerte pannes en attente" className="order-5 lg:order-4">
              <div className="p-4 sm:p-5 rounded-3xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-2xl bg-amber-500/20 text-amber-600 flex items-center justify-center shrink-0">
                    <Wrench className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-black text-slate-900">
                        {pendingIncidents} panne{pendingIncidents > 1 ? 's' : ''} signalée{pendingIncidents > 1 ? 's' : ''} par vos locataires
                      </h3>
                      <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-amber-500 text-white animate-pulse">
                        À traiter
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Des dysfonctionnements avec photos nécessitent l’intervention d’un artisan. Retrouvez l’ensemble des dossiers dans le module Pannes & Interventions.
                    </p>
                  </div>
                </div>
                <Link
                  href="/incidents"
                  className="py-2.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold transition-all shadow-sm flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
                >
                  <span>Gérer les interventions</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </section>
          )}

          {/* 6. Indicateurs Clés & Raccourcis d'Opérations (Placés tout en bas après Opérations & Suivi des Loyers) */}
          <section aria-label="Indicateurs clés et opérations" className="order-6 lg:order-6">
            <div className="flex items-center justify-between mb-2 px-1">
              <div>
                <h3 className="text-sm sm:text-base font-black text-slate-900 tracking-tight flex items-center gap-2">
                  <span>Synthèse Financière & Indicateurs Clés</span>
                  <span className="text-[9.5px] font-bold text-slate-500 bg-slate-100 border border-slate-200 px-2 py-0.5 rounded-full">
                    Interactif
                  </span>
                </h3>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Cliquez sur chaque carte pour accéder directement au module et aux opérations correspondantes.
                </p>
              </div>
            </div>
            <StatCards kpis={dashboardKPIs} onCardClick={handleDashboardCardClick} />
          </section>

            {/* 7. Footer en fin de page : Créée au Bénin (en bas à gauche) */}
            <div className="order-7 lg:order-7">
              <Footer />
            </div>
          </>
        )}
      </main>
      </div>

      {/* 7. Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-slate-900 text-white text-xs font-bold shadow-2xl border border-slate-700 animate-in slide-in-from-bottom-5">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 8. Modals */}
      {selectedPayment && (
        <ReceiptModal
          payment={selectedPayment}
          onClose={() => setSelectedPayment(null)}
        />
      )}

      {reminderPayment && (
        <WhatsAppReminderModal
          payment={reminderPayment}
          onClose={() => setReminderPayment(null)}
        />
      )}

      {quickAction && (
        <QuickActionModal
          actionType={quickAction}
          onClose={() => setQuickAction(null)}
          onSuccess={(msg) => showToast(msg)}
        />
      )}

      {/* Modal d'upgrade forfait (Bailleur 2/2 baux signés) */}
      <UpgradePlanModal
        isOpen={isUpgradeModalOpen}
        onClose={() => setIsUpgradeModalOpen(false)}
        onSuccess={() => {
          setIsUpgradeModalOpen(false);
          router.push('/leases/new');
        }}
      />
    </div>
  );
}

