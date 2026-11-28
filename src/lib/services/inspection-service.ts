'use client';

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

export const InspectionService = {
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

  saveInspection(leaseId: string, data: InspectionData): void {
    if (typeof window === 'undefined') return;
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
    } catch (e) {
      console.error('Erreur sauvegarde inspection:', e);
    }
  },
};

