'use client';

import { LeaseService, Lease } from './lease-service';
import { PaymentService } from './payment-service';
import { Notice } from './notice-service';

export interface ScoreTierInfo {
  tier: 'excellent' | 'bon' | 'vigilance' | 'critique';
  label: string;
  badge: string;
  minScore: number;
  maxScore: number;
  colorName: 'emerald' | 'teal' | 'amber' | 'rose';
  bgGradient: string;
  badgeBg: string;
  badgeText: string;
  badgeBorder: string;
  textColor: string;
  ringColor: string;
  description: string;
  advice: string;
}

export interface TenantScoreBreakdown {
  baseScore: number; // Toujours 100 au départ
  currentScore: number; // Score final délimité entre 0 et 100
  tier: ScoreTierInfo;
  isNewTenant: boolean; // true si premier compte / aucun incident
  onTimePaymentsCount: number;
  delayedPaymentsCount: number;
  currentMonthDelayedDays: number;
  hasActiveNotice: boolean;
  activeNoticePenalty: number;
  delayPenalty: number;
  regularityBonus: number;
  lastUpdated: string;
  factors: {
    title: string;
    impact: number; // Ex: -15 ou +5 ou 0
    type: 'positive' | 'negative' | 'neutral';
    description: string;
  }[];
}

const STORAGE_KEY_SCORE_PREFIX = 'locagestion:tenant_scoring:';

export const SCORING_TIERS: Record<string, ScoreTierInfo> = {
  excellent: {
    tier: 'excellent',
    label: 'Solvabilité Maximale',
    badge: 'SOLVABILITÉ MAXIMALE',
    minScore: 85,
    maxScore: 100,
    colorName: 'emerald',
    bgGradient: 'from-emerald-600 via-teal-600 to-emerald-700',
    badgeBg: 'bg-emerald-500/20',
    badgeText: 'text-emerald-100',
    badgeBorder: 'border-emerald-300/40',
    textColor: 'text-emerald-600',
    ringColor: 'ring-emerald-500',
    description: "Nouveau compte ou règlements à l'heure. Dossier prioritaire sans caution supplémentaire.",
    advice: "Continuez à régler vos loyers au plus tard le 5 du mois suivant pour maintenir votre note maximale de 100/100.",
  },
  bon: {
    tier: 'bon',
    label: 'Locataire Fiable',
    badge: 'LOCATAIRE FIABLE',
    minScore: 70,
    maxScore: 84,
    colorName: 'teal',
    bgGradient: 'from-teal-600 via-cyan-700 to-teal-800',
    badgeBg: 'bg-teal-500/20',
    badgeText: 'text-teal-100',
    badgeBorder: 'border-teal-300/40',
    textColor: 'text-teal-600',
    ringColor: 'ring-teal-500',
    description: "Retards très légers (< 5 j.) résolus rapidement. Profil validé par 95% des bailleurs.",
    advice: "Régularisez vos paiements dès réception de l’avis d’échéance pour remonter au palier Vert (85–100).",
  },
  vigilance: {
    tier: 'vigilance',
    label: 'Vigilance Requise',
    badge: 'VIGILANCE REQUISE',
    minScore: 50,
    maxScore: 69,
    colorName: 'amber',
    bgGradient: 'from-amber-600 via-orange-600 to-amber-700',
    badgeBg: 'bg-amber-500/20',
    badgeText: 'text-amber-100',
    badgeBorder: 'border-amber-300/40',
    textColor: 'text-amber-600',
    ringColor: 'ring-amber-500',
    description: "Retards répétés (6 à 15 j.) ou relance active. Garant ou justificatifs demandés.",
    advice: "Payez votre solde en cours pour stopper la dégradation de votre score et regagner des points.",
  },
  critique: {
    tier: 'critique',
    label: "Risque Élevé d'Impayé",
    badge: "RISQUE ÉLEVÉ D'IMPAYÉ",
    minScore: 0,
    maxScore: 49,
    colorName: 'rose',
    bgGradient: 'from-rose-700 via-red-800 to-rose-900',
    badgeBg: 'bg-rose-500/20',
    badgeText: 'text-rose-100',
    badgeBorder: 'border-rose-300/40',
    textColor: 'text-rose-600',
    ringColor: 'ring-rose-500',
    description: "Retard > 15 jours, mise en demeure ou impayé. Risque de résiliation de bail.",
    advice: "Contactez immédiatement votre bailleur et apurez vos arriérés pour éviter la résiliation du bail.",
  },
};

export function getTierForScore(score: number): ScoreTierInfo {
  if (score >= 85) return SCORING_TIERS.excellent;
  if (score >= 70) return SCORING_TIERS.bon;
  if (score >= 50) return SCORING_TIERS.vigilance;
  return SCORING_TIERS.critique;
}

export const TenantScoringService = {
  /**
   * Calcule le score de solvabilité en temps réel pour un locataire donné.
   * 
   * RÈGLE D'OR 40 (Capital Confiance & Barème Officiel) :
   * 1. Tout nouveau locataire qui crée un compte hérite OBLIGATOIREMENT de 100 pour score
   *    de solvabilité au départ (Palier Vert • Solvabilité Maximale).
   * 2. RÈGLE CONTRACTUELLE D'ÉCHÉANCE : Le LOYER du mois J est payable au plus tard la date 5 du mois J+1.
   *    Pendant tout le cours du mois J, le loyer du mois J n'est JAMAIS en retard (terme non échu).
   * 3. Seuls les mois antérieurs M dont le terme (5 du mois M+1) est dépassé peuvent générer des retards,
   *    et ce uniquement si le locataire avait un bail actif au cours de ce mois M.
   * 4. Barème Officiel des Paliers de Solvabilité :
   *    - Vert (85 à 100) : Solvabilité Maximale (Nouveau compte ou règlements à l'heure, bonus antériorité)
   *    - Bleu (70 à 84) : Locataire Fiable (Retards très légers < 5 j., pénalité -16 pts)
   *    - Orange (50 à 69) : Vigilance Requise (Retards répétés 6 à 15 j., pénalité -35 pts)
   *    - Rouge (0 à 49) : Risque Élevé d'Impayé (Retard > 15 j. ou mise en demeure, pénalité -55 pts)
   */
  calculateScore(tenantEmail?: string, tenantPhone?: string): TenantScoreBreakdown {
    const defaultBreakdown: TenantScoreBreakdown = {
      baseScore: 100,
      currentScore: 100,
      tier: SCORING_TIERS.excellent,
      isNewTenant: true,
      onTimePaymentsCount: 0,
      delayedPaymentsCount: 0,
      currentMonthDelayedDays: 0,
      hasActiveNotice: false,
      activeNoticePenalty: 0,
      delayPenalty: 0,
      regularityBonus: 0,
      lastUpdated: new Date().toLocaleDateString('fr-FR'),
      factors: [
        {
          title: 'Score d’entrée officiel',
          impact: 0,
          type: 'positive',
          description: 'Capital confiance initial de 100 points certifié par LOCAGESTION.',
        },
      ],
    };

    if (typeof window === 'undefined') return defaultBreakdown;

    const cleanEmail = tenantEmail?.trim().toLowerCase();
    const cleanPhoneDigits = tenantPhone?.replace(/[^0-9]/g, '');

    // 1. Récupération des baux actifs du locataire (exclusion des baux résiliés ou supprimés)
    const allLeases: Lease[] = LeaseService.getLeases();
    const tenantLeases = allLeases.filter((l: Lease) => {
      if (l.status === 'resilie' || l.status === 'supprime' || l.status === 'brouillon') return false;
      if (cleanEmail && l.tenantEmail && l.tenantEmail.trim().toLowerCase() === cleanEmail) return true;
      if (cleanPhoneDigits && l.tenantPhone && l.tenantPhone.replace(/[^0-9]/g, '').endsWith(cleanPhoneDigits)) return true;
      return false;
    });

    // Nouveau compte sans bail actif : 100/100 garanti
    if (tenantLeases.length === 0) {
      return defaultBreakdown;
    }

    // 2. Récupération dédupliquée de l'historique des règlements (zéro double comptage)
    const verifiedPayments = PaymentService.getVerifiedPayments();
    const declaredPayments = PaymentService.getDeclaredPayments();
    const paymentDedupMap = new Map<string, any>();
    [...verifiedPayments, ...declaredPayments].forEach((p) => {
      const key = p.receiptNumber || p.id;
      if (!paymentDedupMap.has(key) || (p.isVerified && !paymentDedupMap.get(key)?.isVerified)) {
        paymentDedupMap.set(key, p);
      }
    });
    const allPayments = Array.from(paymentDedupMap.values());

    const tenantPayments = allPayments.filter((p) => {
      if (cleanEmail && p.tenantEmail && p.tenantEmail.trim().toLowerCase() === cleanEmail) return true;
      if (cleanPhoneDigits && p.tenantPhone && p.tenantPhone.replace(/[^0-9]/g, '').endsWith(cleanPhoneDigits)) return true;
      if (tenantLeases.some((l) => l.id === p.leaseId)) return true;
      return false;
    });

    // 3. Application stricte de la règle du calendrier d'échéance :
    // "Le LOYER du mois J est payable au plus tard la date 5 du mois J+1"
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth(); // 0 = Janvier, 10 = Novembre, 11 = Décembre

    // Déterminer la date de début la plus ancienne parmi les baux du preneur
    let earliestStartDate: Date | null = null;
    for (const l of tenantLeases) {
      if (!l.startDate) continue;
      let d: Date | null = null;
      if (l.startDate.includes('-')) {
        const parts = l.startDate.split('-').map(Number);
        if (parts.length === 3 && parts[0] && parts[1] && parts[2]) {
          d = new Date(parts[0], parts[1] - 1, parts[2]);
        }
      } else if (l.startDate.includes('/')) {
        const parts = l.startDate.split('/').map(Number);
        if (parts.length === 3 && parts[0] && parts[1] && parts[2]) {
          d = new Date(parts[2], parts[1] - 1, parts[0]);
        }
      }
      if (d && !isNaN(d.getTime())) {
        if (!earliestStartDate || d < earliestStartDate) {
          earliestStartDate = d;
        }
      }
    }

    const startYear = earliestStartDate ? earliestStartDate.getFullYear() : currentYear;
    const startMonth = earliestStartDate ? earliestStartDate.getMonth() : currentMonth;

    const monthNamesFr = [
      'janvier', 'février', 'mars', 'avril', 'mai', 'juin',
      'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'
    ];

    let maxOverdueDays = 0;
    let overdueMonthsCount = 0;

    // Analyse exclusive des mois révolus antérieurs au mois courant J
    // où le locataire occupait effectivement les lieux sous contrat de bail.
    // Pour chaque mois M, l'échéance maximale est le 5 du mois M+1 à 23h59:59.
    // Si le bail a commencé au cours du mois J, cette boucle s'exécute 0 fois (zéro mois révolus).
    let iterYear = startYear;
    let iterMonth = startMonth;

    while (
      iterYear < currentYear ||
      (iterYear === currentYear && iterMonth < currentMonth)
    ) {
      const dueDate = new Date(iterYear, iterMonth + 1, 5, 23, 59, 59);

      if (now.getTime() > dueDate.getTime()) {
        const targetMonthName = monthNamesFr[iterMonth];
        const targetYearStr = String(iterYear);
        const targetIsoMonth = `${targetYearStr}-${String(iterMonth + 1).padStart(2, '0')}`;

        const isPaid = tenantPayments.some((p) => {
          const period = (p.period || p.paymentDate || '').toLowerCase();
          const hasYear = /\b20\d{2}\b/.test(period);
          const matchesMonthAndYear =
            (period.includes(targetMonthName) && (!hasYear || period.includes(targetYearStr))) ||
            period.includes(targetIsoMonth);
          // Seuls les paiements vérifiés / soldés valident l'échéance (les déclarations non vérifiées ne comptent pas)
          const isValid = Boolean(p.isVerified || p.status === 'paye');
          return matchesMonthAndYear && isValid;
        });

        if (!isPaid) {
          const diffMs = now.getTime() - dueDate.getTime();
          const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
          if (days > 0) {
            maxOverdueDays = Math.max(maxOverdueDays, days);
            overdueMonthsCount++;
          }
        }
      }

      iterMonth++;
      if (iterMonth > 11) {
        iterMonth = 0;
        iterYear++;
      }
    }

    // 4. Calcul déterministe des points et facteurs
    let score = 100;
    const factors: TenantScoreBreakdown['factors'] = [];

    // Facteur initial obligatoire (Capital Confiance Initial)
    factors.push({
      title: 'Score d’entrée officiel',
      impact: 0,
      type: 'positive',
      description: 'Capital confiance initial de 100 points certifié par LOCAGESTION.',
    });

    // A. Bonus pour les règlements réguliers (+2 pts par quittance réglée, plafonné à 100)
    const onTimePayments = tenantPayments.filter((p) => p.isVerified || p.status === 'paye').length;
    let regularityBonus = 0;
    if (onTimePayments > 0) {
      regularityBonus = Math.min(onTimePayments * 2, 10);
      factors.push({
        title: `${onTimePayments} quittance(s) réglée(s) et validée(s)`,
        impact: regularityBonus,
        type: 'positive',
        description: 'Paiements validés consolidant votre antériorité locative positive.',
      });
    }

    // B. Pénalités de retard selon le Barème Officiel des 4 Paliers
    let delayPenalty = 0;
    if (maxOverdueDays > 0) {
      if (maxOverdueDays <= 5) {
        // Palier Bleu (70 à 84) : Retards très légers (< 5 j.) résolus rapidement
        delayPenalty = 16;
        factors.push({
          title: `Retard très léger (${maxOverdueDays} j. après l'échéance du 5)`,
          impact: -16,
          type: 'neutral',
          description: 'Loyer en attente (< 5 j.). Régularisez rapidement pour préserver votre palier Vert (85–100).',
        });
      } else if (maxOverdueDays <= 15) {
        // Palier Orange (50 à 69) : Retards répétés (6 à 15 j.)
        delayPenalty = 35;
        factors.push({
          title: `Retard constaté de ${maxOverdueDays} jours`,
          impact: -35,
          type: 'negative',
          description: 'Loyer en retard de 6 à 15 jours après le 5 du mois. Risque de garanties supplémentaires requises.',
        });
      } else {
        // Palier Rouge (0 à 49) : Retard critique > 15 jours
        delayPenalty = 55;
        factors.push({
          title: `Retard critique de ${maxOverdueDays} jours`,
          impact: -55,
          type: 'negative',
          description: 'Retard supérieur à 15 jours après le 5 du mois. Risque majeur de résiliation de bail.',
        });
      }
    }

    // C. Vérification des mises en demeure actives (Impayés / Manquements)
    let activeNoticePenalty = 0;
    let hasActiveNotice = false;
    try {
      const rawNotices = localStorage.getItem('locagestion:notices:v2');
      if (rawNotices) {
        const notices: Notice[] = JSON.parse(rawNotices);
        const tenantNotice = notices.find(
          (n) =>
            n.status === 'en_cours' &&
            n.reasonType === 'impayes_manquements' &&
            ((cleanEmail && n.tenantEmail && n.tenantEmail.trim().toLowerCase() === cleanEmail) ||
              (cleanPhoneDigits && n.tenantPhone && n.tenantPhone.replace(/[^0-9]/g, '').endsWith(cleanPhoneDigits)))
        );

        if (tenantNotice) {
          hasActiveNotice = true;
          activeNoticePenalty = 55;
          factors.push({
            title: 'Mise en demeure formelle enregistrée',
            impact: -55,
            type: 'negative',
            description: `Procédure de rappel formelle émise (${tenantNotice.id}). Apurez la dette pour annuler cette pénalité.`,
          });
        }
      }
    } catch (e) {}

    // Calcul final bridé entre 0 et 100
    const calculated = score - delayPenalty - activeNoticePenalty + regularityBonus;
    const finalScore = Math.max(0, Math.min(100, calculated));
    const tier = getTierForScore(finalScore);

    const isNewTenant = tenantPayments.length === 0 && delayPenalty === 0 && !hasActiveNotice;

    return {
      baseScore: 100,
      currentScore: finalScore,
      tier,
      isNewTenant,
      onTimePaymentsCount: onTimePayments,
      delayedPaymentsCount: overdueMonthsCount,
      currentMonthDelayedDays: maxOverdueDays,
      hasActiveNotice,
      activeNoticePenalty,
      delayPenalty,
      regularityBonus,
      lastUpdated: new Date().toLocaleDateString('fr-FR'),
      factors,
    };
  },
};
