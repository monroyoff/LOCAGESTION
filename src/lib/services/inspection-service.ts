'use client';

import { LeaseService, Lease } from './lease-service';

export interface InspectionPhoto {
  id: string;
  url: string;
  label: string;
  room: string;
  timestamp: string;
}

export interface InspectionVideo {
  id: string;
  url: string;
  label: string;
  room: string;
  timestamp: string;
  sizeMb?: number;
  duration?: string;
  isExternalLink?: boolean;
}

export interface InspectionData {
  type: 'entree' | 'sortie';
  date: string;
  meterCashPower: string;
  meterWater: string;
  keysDelivered: string;
  generalState: 'neuf' | 'tres_bon' | 'bon' | 'rafraichir';
  notes: string;
  photos: InspectionPhoto[];
  videos?: InspectionVideo[];
  landlordSignedBy?: string;
  landlordSignedAt?: string;
  tenantSignedAt?: string;
}

const STORAGE_KEY = 'locagestion:inspections';

export const DEFAULT_INSPECTION_DATA: InspectionData = {
  type: 'entree',
  date: new Date().toISOString().split('T')[0],
  meterCashPower: '',
  meterWater: '',
  keysDelivered: '',
  generalState: 'tres_bon',
  notes: '',
  photos: [],
  videos: [],
};

/**
 * Détermine si un contrat de bail est bilatéralement signé par le bailleur et le preneur (locataire).
 * Selon la Règle d'Or 36, dès signature bilatérale, l'état des lieux est définitivement scellé.
 */
export function isLeaseBilateralSigned(lease?: Lease | null): boolean {
  if (!lease) return false;
  // Baux actifs ou résiliés : constat figé et scellé
  if (lease.status === 'resilie') return true;
  if (lease.status === 'actif') return true;

  const isLandlordSigned = Boolean(
    lease.signedByLandlord ||
    lease.landlordSignature ||
    lease.landlordSignedAt
  );

  const isTenantSigned = Boolean(
    lease.signedByTenant ||
    lease.tenantSignature ||
    lease.tenantSignedAt
  );

  return isLandlordSigned && isTenantSigned;
}

export const InspectionService = {
  /**
   * Vérifie si l'état des lieux associé à un bail est scellé et immuable.
   */
  isInspectionSealed(leaseId: string): boolean {
    if (!leaseId) return false;
    const lease = LeaseService.getLeaseById(leaseId);
    if (!lease) return false;
    return isLeaseBilateralSigned(lease);
  },

  getAllInspections(): Record<string, InspectionData> {
    if (typeof window === 'undefined') {
      return {};
    }
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.error('Erreur lecture inspections:', e);
    }
    return {};
  },

  getInspectionByLeaseId(leaseId: string): InspectionData {
    const all = this.getAllInspections();
    if (all[leaseId]) {
      const item = all[leaseId];
      return {
        ...item,
        photos: Array.isArray(item.photos) ? item.photos : [],
        videos: Array.isArray(item.videos) ? item.videos : [],
      };
    }
    return {
      ...DEFAULT_INSPECTION_DATA,
      date: new Date().toISOString().split('T')[0],
      videos: [],
    };
  },

  saveInspection(leaseId: string, data: InspectionData): boolean {
    if (typeof window === 'undefined') return false;

    // Règle 36 : Si le contrat est bilatéralement signé, scellement absolu
    if (this.isInspectionSealed(leaseId)) {
      console.warn(
        `[InspectionService] L'état des lieux du contrat ${leaseId} est scellé et immuable suite à la signature bilatérale du bail. Toute écriture, ajout de photo ou vidéo est strictement rejetée.`
      );
      return false;
    }

    try {
      const all = this.getAllInspections();
      all[leaseId] = data;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
      window.dispatchEvent(new CustomEvent('locagestion:inspections_updated', { detail: { leaseId } }));
      window.dispatchEvent(new Event('storage'));
      fetch('/api/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ inspections: all }),
      }).catch(() => { });
      return true;
    } catch (e) {
      console.error('Erreur sauvegarde inspection:', e);
      return false;
    }
  },
};

