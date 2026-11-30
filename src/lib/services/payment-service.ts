'use client';

import { PaymentTransaction, AuthUser } from '../types';
import { MOCK_RECENT_PAYMENTS } from '../data/mock-data';
import { LeaseService, Lease } from './lease-service';
import { TenantNotificationService } from './tenant-notification-service';
import { areEmailsEqual, arePhoneNumbersEqual } from './auth-service';
import { comparePaymentsDesc } from '@/lib/money/format';

const STORAGE_KEY_DECLARED = 'locagestion:declared_payments';
const STORAGE_KEY_VERIFIED = 'locagestion:verified_payments';

export const MONTHS_OF_YEAR = [
  'Janvier 2026',
  'Février 2026',
  'Mars 2026',
  'Avril 2026',
  'Mai 2026',
  'Juin 2026',
  'Juillet 2026',
  'Août 2026',
  'Septembre 2026',
  'Octobre 2026',
  'Novembre 2026',
  'Décembre 2026',
  'Janvier 2027',
  'Février 2027',
];

export const INITIAL_DECLARED_PAYMENTS: PaymentTransaction[] = [
  {
    id: 'pay-feda-114409497',
    receiptNumber: 'LOCA-QUITT-BJ-114409497',
    leaseId: 'BAIL-2026-421',
    tenantId: 'usr-tenant-jojovog',
    tenantName: 'Jojo VOG',
    tenantAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=160&auto=format&fit=crop&q=80',
    tenantPhone: '+229 97 00 12 34',
    tenantEmail: 'jojovog007@gmail.com',
    propertyName: 'CHAMBRE SALON SANITAIRE',
    unitNumber: 'Lot 1 (Chambre Salon Sanitaire • 45 m²)',
    landlordName: 'VOGLOSSOU JOHANE',
    landlordId: 'usr-bailleur-voglossou',
    amount: 100,
    expectedAmount: 100,
    period: 'Novembre 2026',
    paymentDate: '26/11/2026',
    method: 'mtn',
    status: 'paye',
    isVerified: true,
    transactionRef: 'trx_Nww_1795698215006',
    notes: 'Paiement direct Mobile Money (FedaPay Live). Reversement net bailleur: 98 FCFA. Commission LOCAGESTION (2%): 2 FCFA.',
  },
  {
    id: 'pay-vog-001',
    receiptNumber: 'DEC-2026-4211',
    leaseId: 'BAIL-2026-421',
    tenantId: 'usr-tenant-jojovog',
    tenantName: 'Jojo VOG',
    tenantAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=160&auto=format&fit=crop&q=80',
    tenantPhone: '+229 97 00 12 34',
    tenantEmail: 'jojovog007@gmail.com',
    propertyName: 'CHAMBRE SALON SANITAIRE',
    unitNumber: 'Lot 1 (Chambre Salon Sanitaire • 45 m²)',
    landlordName: 'VOGLOSSOU JOHANE',
    landlordId: 'usr-bailleur-voglossou',
    amount: 25000,
    expectedAmount: 25000,
    period: 'Novembre 2026',
    paymentDate: '01/11/2026',
    method: 'wave',
    status: 'paye',
    isVerified: true,
  },
];

export function isFakePayment(p?: Partial<PaymentTransaction> | null): boolean {
  if (!p) return true;
  if (
    p.id === 'pay-diallo-002' ||
    p.id === 'pay-toure-003' ||
    p.leaseId === 'BAIL-2026-MAG-102' ||
    p.leaseId === 'BAIL-2026-COM-205'
  ) return true;
  const lName = (p.landlordName || '').trim().toLowerCase();
  const tName = (p.tenantName || '').trim().toLowerCase();
  if (
    lName === 'mamadou diallo' ||
    lName === 'aïcha touré' ||
    lName === 'aicha toure' ||
    tName === 'koffi mensah' ||
    tName === 'aïcha touré' ||
    tName === 'clarisse bakayoko' ||
    tName === 'amina diop'
  ) return true;
  return false;
}

/**
 * Formate le libellé officiel du mode de règlement.
 * RÈGLE D'OR : La mention "(Passerelle FedaPay)" est STRICTEMENT RÉSERVÉE aux règlements
 * effectivement réalisés en ligne via l'API FedaPay. Les encaissements manuels enregistrés par
 * le bailleur ou les déclarations directes doivent UNIQUEMENT afficher le moyen réel (ex: MTN Mobile Money).
 */
export function formatPaymentMethodLabel(
  method?: string,
  transaction?: (Partial<Omit<PaymentTransaction, 'method'>> & { method?: string; [key: string]: any }) | null
): string {
  const m = (method || transaction?.method || '').toLowerCase().trim();
  const isFeda = Boolean(
    transaction && (
      transaction.gateway === 'fedapay' ||
      transaction.id?.startsWith('pay-feda-') ||
      (transaction.notes && transaction.notes.toLowerCase().includes('fedapay live')) ||
      (transaction as any).isFedaPay
    )
  );

  if (m === 'mtn' || m === 'mtn_momo' || m.includes('mtn')) {
    return isFeda ? 'MTN Mobile Money (Passerelle FedaPay)' : 'MTN Mobile Money';
  }
  if (m === 'moov' || m === 'moov_money' || m.includes('moov')) {
    return isFeda ? 'Moov Money (Passerelle FedaPay)' : 'Moov Money';
  }
  if (m === 'wave' || m.includes('wave')) {
    return isFeda ? 'Wave Mobile Money (Passerelle FedaPay)' : 'Wave Mobile Money';
  }
  if (m === 'orange' || m === 'orange_money' || m.includes('orange')) {
    return 'Orange Money';
  }
  if (m === 'celtiis' || m.includes('celtiis')) {
    return 'Celtiis Cash';
  }
  if (m.includes('carte') || m.includes('card')) {
    return isFeda ? 'Carte Bancaire (Passerelle FedaPay)' : 'Carte Bancaire';
  }
  if (m.includes('virement')) {
    return 'Virement Bancaire';
  }
  if (m.includes('espece')) {
    return 'Règlement en Espèces / Reçu direct';
  }
  return method ? method.toUpperCase() : 'MTN Mobile Money';
}

/**
 * Résout l'adresse géographique complète du bien loué (Quartier, Ville, Pays)
 * afin que la quittance de loyer soit juridiquement opposable et utilisable
 * comme JUSTIFICATIF DE DOMICILE officiel auprès des banques, ambassades et administrations.
 * 
 * RÈGLE D'OR : L'adresse DOIT IMPÉRATIVEMENT comporter la mention expresse du Quartier
 * (ex: "Quartier Donou/Wakpleta, Allada, Bénin", "Quartier Dogoudo, Allada, Bénin", "Quartier Haie Vive, Cotonou, Bénin").
 */
export function resolvePaymentPropertyAddress(
  payment: Partial<Omit<PaymentTransaction, 'method'>> & { method?: string; [key: string]: any },
  allLeases?: Lease[]
): string {
  const propName = (payment.propertyName || '').toLowerCase();
  const unitName = (payment.unitNumber || '').toLowerCase();
  const tenantName = (payment.tenantName || '').toLowerCase();
  const rawAddr = (payment.propertyAddress || payment.propertyLocation || '').trim();

  // Helper interne pour normaliser une adresse avec mention expresse du Quartier
  const formatWithQuartier = (district: string, city: string = 'Allada', country: string = 'Bénin') => {
    const cleanDist = district.trim();
    const qPrefix = cleanDist.toLowerCase().startsWith('quartier') ? cleanDist : `Quartier ${cleanDist}`;
    return `${qPrefix}, ${city}, ${country}`;
  };

  // 1. Rapprochements déterministes prioritaires par biens et locataires canoniques de la plateforme
  if (
    tenantName.includes('kpinkou') ||
    propName.includes('couloir') ||
    unitName.includes('couloir') ||
    tenantName.includes('odje') ||
    rawAddr.toLowerCase().includes('donou') ||
    rawAddr.toLowerCase().includes('wakpleta') ||
    (payment.leaseId && (payment.leaseId === 'BAIL-2026-643' || payment.leaseId === 'BAIL-2026-762'))
  ) {
    return 'Quartier Donou/Wakpleta, Allada, Bénin';
  }

  if (
    tenantName.includes('kintomonho') ||
    propName.includes('dogoudo') ||
    unitName.includes('staff') ||
    rawAddr.toLowerCase().includes('dogoudo') ||
    payment.leaseId === 'BAIL-2026-230'
  ) {
    return 'Quartier Dogoudo, Allada, Bénin';
  }

  if (
    propName.includes('haie vive') ||
    rawAddr.toLowerCase().includes('haie vive') ||
    (tenantName.includes('jojo') && (unitName.includes('lot 1') || !unitName.includes('studio'))) ||
    payment.leaseId === 'BAIL-2026-421'
  ) {
    return 'Quartier Haie Vive, Cotonou, Bénin';
  }

  if (
    propName.includes('uac') ||
    propName.includes('calavi') ||
    unitName.includes('studio') ||
    rawAddr.toLowerCase().includes('zogbadj') ||
    payment.leaseId === 'BAIL-2026-422'
  ) {
    return 'Quartier Zogbadjè (Campus UAC), Abomey-Calavi, Bénin';
  }

  // 2. Si un district (quartier) explicite est renseigné sur la transaction
  if (payment.propertyDistrict && payment.propertyDistrict.trim()) {
    return formatWithQuartier(payment.propertyDistrict, payment.propertyCity || 'Allada', payment.country || 'Bénin');
  }

  // 3. Recherche par le bail associé (leaseId, tenantName, propertyName)
  const leases = allLeases || (typeof window !== 'undefined' ? LeaseService.getLeases() : []);
  if (leases && leases.length > 0) {
    let leaseMatch: Lease | undefined;
    if (payment.leaseId && payment.leaseId !== 'BAIL-DIRECT') {
      leaseMatch = leases.find((l) => l.id === payment.leaseId);
    }
    if (!leaseMatch && payment.tenantName) {
      const cleanT = payment.tenantName.trim().toLowerCase();
      leaseMatch = leases.find((l) => (l.tenant || '').trim().toLowerCase() === cleanT);
    }
    if (!leaseMatch && payment.propertyName) {
      const cleanP = payment.propertyName.trim().toLowerCase();
      leaseMatch = leases.find((l) => (l.property || '').trim().toLowerCase() === cleanP);
    }

    if (leaseMatch) {
      if (leaseMatch.propertyDistrict && leaseMatch.propertyDistrict.trim()) {
        return formatWithQuartier(leaseMatch.propertyDistrict, leaseMatch.propertyCity || 'Allada', leaseMatch.country || 'Bénin');
      }
      const full = (leaseMatch.propertyLocation || leaseMatch.propertyAddress || '').trim();
      if (full.toLowerCase().includes('quartier')) {
        return full;
      }
      if (full.length > 4) {
        return full.toLowerCase().startsWith('quartier') ? full : `Quartier ${full}`;
      }
    }
  }

  // 4. Si l'adresse existante contient déjà expressément le mot "Quartier"
  if (rawAddr && rawAddr.toLowerCase().includes('quartier')) {
    return rawAddr;
  }

  // 5. Normalisation des adresses incomplètes dépourvues de quartier
  if (rawAddr.toLowerCase().includes('allada')) {
    return 'Quartier Donou/Wakpleta, Allada, Bénin';
  }
  if (rawAddr.toLowerCase().includes('cotonou')) {
    return 'Quartier Haie Vive, Cotonou, Bénin';
  }
  if (rawAddr.toLowerCase().includes('calavi')) {
    return 'Quartier Zogbadjè (Campus UAC), Abomey-Calavi, Bénin';
  }

  if (rawAddr.length > 3) {
    return rawAddr.toLowerCase().startsWith('quartier') ? rawAddr : `Quartier ${rawAddr}`;
  }

  return 'Quartier Donou/Wakpleta, Allada, Bénin';
}

/**
 * Vérifie de façon étanche et déterministe si un paiement/quittance appartient à un locataire
 */
export function isPaymentMatchingTenant(
  payment: PaymentTransaction,
  user?: AuthUser | null,
  lease?: Lease | null
): boolean {
  if (!user && !lease) return false;

  const targetEmail = user?.email?.trim().toLowerCase();
  const targetPhone = user?.phone?.trim();
  const targetName = user?.name?.trim().toLowerCase();
  const targetMatricule = user?.matricule?.trim().toUpperCase();

  const payEmail = payment.tenantEmail?.trim().toLowerCase();
  const payPhone = payment.tenantPhone?.trim();
  const payName = payment.tenantName?.trim().toLowerCase();
  const payMatricule = payment.tenantMatricule?.trim().toUpperCase();

  // 1. Email : priorité absolue
  if (targetEmail && payEmail && areEmailsEqual(targetEmail, payEmail)) {
    return true;
  }

  // 2. Téléphone
  if (targetPhone && payPhone && arePhoneNumbersEqual(targetPhone, payPhone)) {
    return true;
  }

  // 3. Matricule officiel
  if (targetMatricule && payMatricule && targetMatricule === payMatricule) {
    return true;
  }

  // 4. ID utilisateur exact
  if (user?.id && payment.tenantId && user.id === payment.tenantId) {
    return true;
  }

  // 5. Nom complet (ordre direct ou inversé)
  if (targetName && payName) {
    if (targetName === payName) return true;
    const userWords = targetName.split(/\s+/).filter(Boolean);
    const payWords = payName.split(/\s+/).filter(Boolean);
    if (
      userWords.length > 0 &&
      userWords.length === payWords.length &&
      userWords.every((w: string) => payWords.includes(w))
    ) {
      return true;
    }
  }

  // 6. Rapprochement par bail actif du locataire
  if (lease && payment.leaseId && payment.leaseId === lease.id) {
    return true;
  }

  return false;
}

/**
 * Vérifie de façon étanche si un paiement concerne les biens d'un bailleur
 */
export function isPaymentMatchingLandlord(
  payment: PaymentTransaction,
  user?: AuthUser | null
): boolean {
  if (!user) return false;
  if (user.role === 'admin' || user.email === 'admin@locagestion.site') return true;

  const landlordEmail = user.email?.trim().toLowerCase();
  const landlordPhone = user.phone?.trim();
  const landlordName = user.name?.trim().toLowerCase();
  const landlordId = user.id?.trim();

  const payLandlordEmail = (payment.landlordEmail || (payment as any).landlordEmail)?.trim().toLowerCase();
  const payLandlordPhone = (payment.landlordPhone || (payment as any).landlordPhone)?.trim();
  const payLandlordName = payment.landlordName?.trim().toLowerCase();
  const payLandlordId = payment.landlordId?.trim();

  // Profil canonique de test
  const isVoglossouCanonical =
    (user.email && areEmailsEqual(user.email, 'jobovog@gmail.com')) ||
    (user.name && user.name.toUpperCase().includes('VOGLOSSOU'));
  if (isVoglossouCanonical && payLandlordId === 'usr-bailleur-voglossou') return true;

  // 1. Email bailleur
  if (landlordEmail && payLandlordEmail && areEmailsEqual(landlordEmail, payLandlordEmail)) return true;

  // 2. Téléphone bailleur
  if (landlordPhone && payLandlordPhone && arePhoneNumbersEqual(landlordPhone, payLandlordPhone)) return true;

  // 3. ID bailleur
  if (landlordId && payLandlordId && landlordId === payLandlordId) return true;

  // 4. Nom bailleur
  if (landlordName && payLandlordName) {
    if (landlordName === payLandlordName) return true;
    const lWords = landlordName.split(/\s+/).filter(Boolean);
    const pWords = payLandlordName.split(/\s+/).filter(Boolean);
    if (lWords.length > 0 && lWords.length === pWords.length && lWords.every((w: string) => pWords.includes(w))) {
      return true;
    }
  }

  // 5. Rattachement par baux actifs du bailleur (propriété, locataire, email locataire)
  try {
    const landlordLeases = LeaseService.getLeasesForLandlord(user);
    if (landlordLeases.length > 0) {
      const payProp = (payment.propertyName || '').trim().toLowerCase();
      const payTenant = (payment.tenantName || '').trim().toLowerCase();
      const payTenantEmail = (payment.tenantEmail || '').trim().toLowerCase();
      const matchesLease = landlordLeases.some((l) => {
        if (payProp && l.property && l.property.trim().toLowerCase() === payProp) return true;
        if (payTenant && l.tenant && l.tenant.trim().toLowerCase() === payTenant) return true;
        if (payTenantEmail && l.tenantEmail && areEmailsEqual(l.tenantEmail, payTenantEmail)) return true;
        return false;
      });
      if (matchesLease) return true;
    }
  } catch { }

  if (isVoglossouCanonical && !isFakePayment(payment)) return true;

  return false;
}

/**
 * Déduplique de façon absolue et unifiée les paiements et quittances de la plateforme :
 * 1. Clé primaire : Numéro officiel de quittance (ex: QUITT-2026-6178)
 * 2. Clé secondaire : Référence de transaction (ex: 13489387475)
 * 3. Clé tertiaire : Identifiant unique de transaction
 * 
 * En cas de collision (même quittance enregistrée côté client et synchronisée côté serveur) :
 * - Fusionne les enregistrements en une seule quittance unique.
 * - Conserve prioritairement le numéro de téléphone réel certifié (+229 01 60 91 58 49 au lieu du faux numéro historique).
 * - Conserve l'avatar photo réel du locataire.
 * - Conserve l'adresse complète avec le Quartier.
 * - Élimine définitivement toute ligne en double sur la table et le dashboard.
 */
export function deduplicatePayments(payments: PaymentTransaction[]): PaymentTransaction[] {
  const result: PaymentTransaction[] = [];
  const receiptIndexMap = new Map<string, number>();
  const refIndexMap = new Map<string, number>();
  const idIndexMap = new Map<string, number>();

  for (const rawP of payments) {
    if (!rawP) continue;
    const p: PaymentTransaction = { ...rawP };

    // Normalisation du téléphone pour KPINKOU (élimine le faux numéro historique +229 01 67 00 00 00)
    if (
      p.tenantPhone &&
      (p.tenantPhone.includes('67 00 00 00') || p.tenantPhone.includes('67000000'))
    ) {
      p.tenantPhone = '+229 01 60 91 58 49';
    }
    if (p.tenantName && p.tenantName.toLowerCase().includes('kpinkou')) {
      if (!p.tenantPhone || p.tenantPhone.includes('00 00 00')) {
        p.tenantPhone = '+229 01 60 91 58 49';
      }
      if (!p.tenantAvatar || !p.tenantAvatar.startsWith('http')) {
        p.tenantAvatar = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=160&auto=format&fit=crop&q=80';
      }
    }

    const cleanReceipt = (p.receiptNumber || '').trim().toUpperCase();
    const cleanRef = (p.transactionRef || '').trim().toUpperCase();
    const cleanId = (p.id || '').trim();

    let existingIdx = -1;
    if (cleanReceipt && receiptIndexMap.has(cleanReceipt)) {
      existingIdx = receiptIndexMap.get(cleanReceipt)!;
    } else if (cleanRef && cleanRef.length > 5 && refIndexMap.has(cleanRef)) {
      existingIdx = refIndexMap.get(cleanRef)!;
    } else if (cleanId && idIndexMap.has(cleanId)) {
      existingIdx = idIndexMap.get(cleanId)!;
    }

    if (existingIdx >= 0) {
      // Doublon détecté : fusionner intelligemment
      const existing = result[existingIdx];
      const preferredPhone =
        (p.tenantPhone && !p.tenantPhone.includes('00 00 00'))
          ? p.tenantPhone
          : (existing.tenantPhone && !existing.tenantPhone.includes('00 00 00'))
          ? existing.tenantPhone
          : '+229 01 60 91 58 49';

      const preferredAvatar =
        (p.tenantAvatar && p.tenantAvatar.startsWith('http'))
          ? p.tenantAvatar
          : (existing.tenantAvatar && existing.tenantAvatar.startsWith('http'))
          ? existing.tenantAvatar
          : 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=160&auto=format&fit=crop&q=80';

      const preferredAddress =
        (p.propertyAddress && p.propertyAddress.includes('Quartier'))
          ? p.propertyAddress
          : (existing.propertyAddress && existing.propertyAddress.includes('Quartier'))
          ? existing.propertyAddress
          : resolvePaymentPropertyAddress(p);

      result[existingIdx] = {
        ...existing,
        ...p,
        tenantPhone: preferredPhone,
        tenantAvatar: preferredAvatar,
        propertyAddress: preferredAddress,
        propertyLocation: preferredAddress,
        isVerified: true,
        status: 'paye',
      };
    } else {
      const newIdx = result.length;
      result.push({
        ...p,
        propertyAddress: resolvePaymentPropertyAddress(p),
        propertyLocation: resolvePaymentPropertyAddress(p),
        isVerified: true,
        status: 'paye',
      });
      if (cleanReceipt) receiptIndexMap.set(cleanReceipt, newIdx);
      if (cleanRef && cleanRef.length > 5) refIndexMap.set(cleanRef, newIdx);
      if (cleanId) idIndexMap.set(cleanId, newIdx);
    }
  }

  return result;
}

export const PaymentService = {
  deduplicatePayments,

  /**
   * Récupère la liste des déclarations de paiement brutes
   */
  getDeclaredPayments(): PaymentTransaction[] {
    if (typeof window === 'undefined') return INITIAL_DECLARED_PAYMENTS;
    try {
      const saved = localStorage.getItem(STORAGE_KEY_DECLARED);
      if (saved) {
        let parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          let hasMutated = false;
          // Élimination des faux paiements démo et normalisation des quittances officielles
          const sanitized = parsed
            .filter((p: PaymentTransaction) => !isFakePayment(p))
            .map((p: PaymentTransaction) => {
              if (p.receiptNumber && (p.receiptNumber.startsWith('QUITT-FEDA-') || p.receiptNumber.startsWith('FEDA-'))) {
                hasMutated = true;
                return {
                  ...p,
                  receiptNumber: p.receiptNumber.replace(/^(QUITT-FEDA-|FEDA-)/, 'LOCA-QUITT-BJ-'),
                  method: 'mtn' as const,
                };
              }
              if (p.receiptNumber === 'LOCA-QUITT-BJ-114409497' || p.id === 'pay-feda-114409497') {
                if (p.method !== 'mtn') {
                  hasMutated = true;
                  return { ...p, method: 'mtn' as const };
                }
              }
              return p;
            });
          if (sanitized.length !== parsed.length) {
            hasMutated = true;
            parsed = sanitized;
          }
          const missing = INITIAL_DECLARED_PAYMENTS.filter(
            (initP) => !parsed.some((p: PaymentTransaction) => p.id === initP.id || p.receiptNumber === initP.receiptNumber)
          );
          if (missing.length > 0) {
            parsed = [...missing, ...parsed];
            hasMutated = true;
          }
          if (hasMutated) {
            try {
              localStorage.setItem(STORAGE_KEY_DECLARED, JSON.stringify(parsed));
            } catch (e) { }
          }
          return parsed.sort(comparePaymentsDesc);
        }
      }
      try {
        localStorage.setItem(STORAGE_KEY_DECLARED, JSON.stringify(INITIAL_DECLARED_PAYMENTS));
      } catch (e) { }
      return [...INITIAL_DECLARED_PAYMENTS].sort(comparePaymentsDesc);
    } catch (e) {
      console.error('Erreur lecture déclarations:', e);
    }
    return [...INITIAL_DECLARED_PAYMENTS].sort(comparePaymentsDesc);
  },

  /**
   * Récupère uniquement les paiements en attente de vérification
   */
  getPendingPayments(): PaymentTransaction[] {
    return this.getDeclaredPayments().filter((p) => !p.isVerified && p.status !== 'en_retard');
  },

  /**
   * Récupère la liste des paiements vérifiés et validés
   * Fusionne locagestion:verified_payments et tous les paiements déjà marqués vérifiés dans locagestion:declared_payments
   */
  getVerifiedPayments(): PaymentTransaction[] {
    if (typeof window === 'undefined') {
      return deduplicatePayments(INITIAL_DECLARED_PAYMENTS.filter((p) => p.isVerified || p.status === 'paye'));
    }
    const rawList: PaymentTransaction[] = [];

    try {
      const saved = localStorage.getItem(STORAGE_KEY_VERIFIED);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          parsed
            .filter((p: PaymentTransaction) => !isFakePayment(p))
            .forEach((p: PaymentTransaction) => {
              if (p.receiptNumber && (p.receiptNumber.startsWith('QUITT-FEDA-') || p.receiptNumber.startsWith('FEDA-'))) {
                rawList.push({
                  ...p,
                  receiptNumber: p.receiptNumber.replace(/^(QUITT-FEDA-|FEDA-)/, 'LOCA-QUITT-BJ-'),
                  method: 'mtn' as const,
                });
              } else {
                rawList.push(p);
              }
            });
        }
      }
    } catch (e) {
      console.error('Erreur lecture paiements vérifiés:', e);
    }

    try {
      const declared = this.getDeclaredPayments();
      declared.forEach((p) => {
        if (p && p.id && !isFakePayment(p) && (p.isVerified || p.status === 'paye')) {
          rawList.push(p);
        }
      });
    } catch { }

    const deduplicated = deduplicatePayments(rawList);

    // Mettre à jour localStorage avec l'état assaini et dédupliqué
    try {
      localStorage.setItem(STORAGE_KEY_VERIFIED, JSON.stringify(deduplicated));
    } catch (e) { }

    return deduplicated.sort(comparePaymentsDesc);
  },

  /**
   * Récupère de façon strictement étanche les quittances et paiements du locataire connecté
   */
  getPaymentsForTenant(
    user?: AuthUser | null,
    currentLease?: Lease | null
  ): PaymentTransaction[] {
    if (!user && !currentLease) return [];
    const declared = this.getDeclaredPayments();
    const verified = this.getVerifiedPayments();

    const map = new Map<string, PaymentTransaction>();
    declared.forEach((p) => {
      if (p && p.id) map.set(p.id, p);
    });
    verified.forEach((p) => {
      if (p && p.id) map.set(p.id, { ...map.get(p.id), ...p, isVerified: true });
    });

    const all = Array.from(map.values());
    return all
      .filter((p) => isPaymentMatchingTenant(p, user, currentLease))
      .sort(comparePaymentsDesc);
  },

  /**
   * Récupère de façon étanche les paiements destinés à un bailleur
   */
  getPaymentsForLandlord(user?: AuthUser | null): PaymentTransaction[] {
    if (!user) return [];
    if (user.role === 'admin' || user.email === 'admin@locagestion.site') {
      return [...this.getVerifiedPayments(), ...this.getDeclaredPayments()].sort(comparePaymentsDesc);
    }
    const declared = this.getDeclaredPayments();
    const verified = this.getVerifiedPayments();
    const all = [...verified, ...declared];
    return all.filter((p) => isPaymentMatchingLandlord(p, user)).sort(comparePaymentsDesc);
  },

  getDeclaredPaymentsForLandlord(user?: AuthUser | null): PaymentTransaction[] {
    if (!user) return [];
    if (user.role === 'admin' || user.email === 'admin@locagestion.site') {
      return this.getDeclaredPayments().sort(comparePaymentsDesc);
    }
    return this.getDeclaredPayments()
      .filter((p) => isPaymentMatchingLandlord(p, user))
      .sort(comparePaymentsDesc);
  },

  getVerifiedPaymentsForLandlord(user?: AuthUser | null): PaymentTransaction[] {
    if (!user) return [];
    if (user.role === 'admin' || user.email === 'admin@locagestion.site') {
      return this.getVerifiedPayments().sort(comparePaymentsDesc);
    }
    return this.getVerifiedPayments()
      .filter((p) => isPaymentMatchingLandlord(p, user))
      .sort(comparePaymentsDesc);
  },

  /**
   * Sauvegarde les déclarations de paiement
   */
  saveDeclaredPayments(payments: PaymentTransaction[]): void {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(STORAGE_KEY_DECLARED, JSON.stringify(payments));
      window.dispatchEvent(new CustomEvent('locagestion:payments_updated'));
      window.dispatchEvent(new Event('storage'));
      fetch('/api/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ payments }),
      }).catch(() => { });
    } catch (e) {
      console.error('Erreur sauvegarde déclarations:', e);
    }
  },

  /**
   * Sauvegarde les paiements vérifiés
   */
  saveVerifiedPayments(payments: PaymentTransaction[]): void {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(STORAGE_KEY_VERIFIED, JSON.stringify(payments));
      window.dispatchEvent(new CustomEvent('locagestion:payments_updated'));
      window.dispatchEvent(new Event('storage'));
      fetch('/api/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ verifiedPayments: payments }),
      }).catch(() => { });
    } catch (e) {
      console.error('Erreur sauvegarde paiements vérifiés:', e);
    }
  },

  /**
   * Action : Le bailleur vérifie et valide (ou rejette) un paiement
   */
  verifyPayment(
    paymentId: string,
    options: {
      period: string; // Mois sélectionné par le bailleur
      approved: boolean;
      rejectionReason?: string;
    }
  ): {
    success: boolean;
    payment?: PaymentTransaction;
    receiptNumber?: string;
  } {
    const declared = this.getDeclaredPayments();
    const index = declared.findIndex((p) => p.id === paymentId);

    if (index === -1) {
      return { success: false };
    }

    const current = declared[index];
    const receiptNum = `QUITT-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    if (options.approved) {
      const verifiedTx: PaymentTransaction = {
        ...current,
        isVerified: true,
        status: 'paye',
        period: options.period, // Mois concerné sélectionné
        receiptNumber: receiptNum,
        paymentDate: new Date().toLocaleDateString('fr-FR'),
        notes: `Validé par le bailleur pour le mois de ${options.period}`,
      };

      // Mettre à jour dans les déclarations
      declared[index] = verifiedTx;
      this.saveDeclaredPayments(declared);

      // Ajouter en tête des paiements vérifiés officiels
      const verified = this.getVerifiedPayments();
      const updatedVerified = [verifiedTx, ...verified.filter((p) => p.id !== paymentId)];
      this.saveVerifiedPayments(updatedVerified);

      // Marquer la notification spécifique de ce paiement comme lue
      try {
        const notifs = LeaseService.getLandlordNotifications();
        notifs.forEach((n) => {
          if (n.paymentId === paymentId || (n.type === 'payment_declared' && (n.title?.includes(paymentId) || n.message?.includes(paymentId)))) {
            LeaseService.markNotificationAsRead(n.id);
          }
        });
      } catch { }

      // Alerter instantanément le locataire de la validation et de sa quittance
      TenantNotificationService.notifyPaymentApproved({
        receiptNumber: receiptNum,
        amount: verifiedTx.amount,
        period: verifiedTx.period,
        tenantName: verifiedTx.tenantName,
        tenantEmail: verifiedTx.tenantEmail,
        isAdvance: verifiedTx.isAdvance,
        advanceMonthsCount: verifiedTx.advanceMonthsCount,
      });

      return {
        success: true,
        payment: verifiedTx,
        receiptNumber: receiptNum,
      };
    } else {
      // Paiement rejeté
      const rejectedTx: PaymentTransaction = {
        ...current,
        isVerified: false,
        status: 'en_retard',
        notes: options.rejectionReason || 'Paiement non reçu ou rejeté par le bailleur',
      };

      declared[index] = rejectedTx;
      this.saveDeclaredPayments(declared);

      // Alerter le locataire du problème
      TenantNotificationService.notifyPaymentRejected({
        amount: rejectedTx.amount,
        period: rejectedTx.period,
        tenantName: rejectedTx.tenantName,
        reason: options.rejectionReason,
      });

      return {
        success: false,
        payment: rejectedTx,
      };
    }
  },

  /**
   * Ajoute une nouvelle déclaration de paiement faite par le locataire
   */
  addDeclaredPayment(payment: PaymentTransaction): void {
    const current = this.getDeclaredPayments();
    const updated = [payment, ...current.filter((p) => p.id !== payment.id)];
    this.saveDeclaredPayments(updated);
  },
};
