'use client';

/**
 * Service de stockage haute performance pour les vidéos d'état des lieux.
 * Utilise IndexedDB pour permettre le stockage de vidéos HD sans saturer le quota de localStorage.
 */

const DB_NAME = 'locagestion_media_db';
const DB_VERSION = 1;
const STORE_NAME = 'inspection_videos';

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      reject(new Error('IndexedDB non disponible'));
      return;
    }

    const request = window.indexedDB.open(DB_NAME, DB_VERSION);

    request.onerror = () => {
      reject(request.error || new Error('Erreur ouverture IndexedDB'));
    };

    request.onsuccess = () => {
      resolve(request.result);
    };

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };
  });
}

// Cache mémoire des Object URLs pour éviter de re-générer inutilement
const objectUrlCache = new Map<string, string>();

export const InspectionVideoStorage = {
  /**
   * Sauvegarde un fichier vidéo (Blob/File) dans IndexedDB et retourne une URL d'accès
   */
  async saveVideo(id: string, fileOrBlob: Blob): Promise<string> {
    try {
      const db = await openDatabase();
      await new Promise<void>((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        const store = tx.objectStore(STORE_NAME);
        const req = store.put({ id, blob: fileOrBlob, timestamp: Date.now() });

        req.onsuccess = () => resolve();
        req.onerror = () => reject(req.error);
      });

      // Créer une URL d'accès direct
      const url = URL.createObjectURL(fileOrBlob);
      objectUrlCache.set(id, url);
      return url;
    } catch (e) {
      console.warn('Fallback stockage mémoire pour la vidéo:', e);
      const url = URL.createObjectURL(fileOrBlob);
      objectUrlCache.set(id, url);
      return url;
    }
  },

  /**
   * Récupère l'URL d'une vidéo stockée par son ID
   */
  async getVideoUrl(id: string): Promise<string | null> {
    if (objectUrlCache.has(id)) {
      return objectUrlCache.get(id) || null;
    }

    try {
      const db = await openDatabase();
      const blob = await new Promise<Blob | null>((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const store = tx.objectStore(STORE_NAME);
        const req = store.get(id);

        req.onsuccess = () => {
          if (req.result && req.result.blob) {
            resolve(req.result.blob);
          } else {
            resolve(null);
          }
        };
        req.onerror = () => reject(req.error);
      });

      if (blob) {
        const url = URL.createObjectURL(blob);
        objectUrlCache.set(id, url);
        return url;
      }
    } catch (e) {
      console.warn('Erreur lecture vidéo depuis IndexedDB:', e);
    }

    return null;
  },

  /**
   * Supprime une vidéo d'IndexedDB
   */
  async deleteVideo(id: string): Promise<void> {
    if (objectUrlCache.has(id)) {
      const url = objectUrlCache.get(id);
      if (url && url.startsWith('blob:')) {
        URL.revokeObjectURL(url);
      }
      objectUrlCache.delete(id);
    }

    try {
      const db = await openDatabase();
      await new Promise<void>((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        const store = tx.objectStore(STORE_NAME);
        const req = store.delete(id);

        req.onsuccess = () => resolve();
        req.onerror = () => reject(req.error);
      });
    } catch (e) {
      console.warn('Erreur suppression vidéo IndexedDB:', e);
    }
  },
};
