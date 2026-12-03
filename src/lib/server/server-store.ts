import fs from 'fs';
import path from 'path';
import {
  getSupabaseAdmin,
  isSupabaseCloudEnabled,
  LOCAGESTION_DB_BUCKET,
} from './supabase-admin';

export const DATA_DIR = path.join(process.cwd(), 'data');
export const TMP_DATA_DIR = path.join('/tmp', 'locagestion_data');

// Cache mémoire inter-requêtes (complété par hydratation fraîche depuis Supabase Cloud)
const memoryStore: Record<string, any> =
  (globalThis as any)._locagestion_store ||
  ((globalThis as any)._locagestion_store = {});

const cloudTimestamps: Record<string, number> =
  (globalThis as any)._locagestion_cloud_ts ||
  ((globalThis as any)._locagestion_cloud_ts = {});

const pendingWrites: Promise<void>[] =
  (globalThis as any)._locagestion_pending_writes ||
  ((globalThis as any)._locagestion_pending_writes = []);

// TTL court (3 secondes) pour éviter les lectures redondantes sur une rafale tout en garantissant la cohérence multi-Lambda Vercel
const CLOUD_HYDRATE_TTL_MS = 3000;

function readRawJsonFromPath(filePath: string): any {
  try {
    if (fs.existsSync(filePath)) {
      const raw = fs.readFileSync(filePath, 'utf8');
      return JSON.parse(raw);
    }
  } catch {}
  return undefined;
}

async function downloadCloudJson(filename: string): Promise<any | undefined> {
  const admin = getSupabaseAdmin();
  if (!admin) return undefined;
  try {
    const { data, error } = await admin.storage
      .from(LOCAGESTION_DB_BUCKET)
      .download(`state/${filename}`);
    if (error || !data) return undefined;
    const text = await data.text();
    if (!text) return undefined;
    return JSON.parse(text);
  } catch {
    return undefined;
  }
}

async function uploadCloudJson(filename: string, payload: unknown): Promise<void> {
  const admin = getSupabaseAdmin();
  if (!admin) return;
  try {
    const bytes = Buffer.from(JSON.stringify(payload, null, 2), 'utf-8');
    const { error } = await admin.storage
      .from(LOCAGESTION_DB_BUCKET)
      .upload(`state/${filename}`, bytes, {
        contentType: 'application/json',
        upsert: true,
        cacheControl: '0',
      });
    if (error) {
      console.warn(`[SupabaseStore] Échec upload state/${filename} :`, error.message);
    } else {
      cloudTimestamps[filename] = Date.now();
    }
  } catch (err: any) {
    console.warn(`[SupabaseStore] Exception upload state/${filename} :`, err?.message || err);
  }
}

/**
 * Hydrate en parallèle un ensemble de fichiers JSON depuis Supabase Cloud (bucket privé locagestion-db).
 * Garantit que toutes les instances serverless Vercel partagent exactement le même état persistant (zéro split-brain).
 */
export async function hydrateFilesFromCloud(
  filenames: string[],
  options?: { force?: boolean; objectFiles?: string[] }
): Promise<void> {
  if (!isSupabaseCloudEnabled()) return;
  const force = Boolean(options?.force);
  const objectSet = new Set(options?.objectFiles || []);
  const now = Date.now();

  const toFetch = filenames.filter((file) => {
    if (force) return true;
    const lastTs = cloudTimestamps[file] || 0;
    return now - lastTs > CLOUD_HYDRATE_TTL_MS;
  });

  if (toFetch.length === 0) return;

  await Promise.all(
    toFetch.map(async (filename) => {
      const cloudVal = await downloadCloudJson(filename);
      cloudTimestamps[filename] = Date.now();
      if (cloudVal === undefined) return;

      const isObj = objectSet.has(filename) || (cloudVal && typeof cloudVal === 'object' && !Array.isArray(cloudVal));
      if (isObj) {
        const storeKey = `obj_${filename.replace('.json', '')}`;
        memoryStore[storeKey] = cloudVal;
      } else if (Array.isArray(cloudVal)) {
        const storeKey = filename.replace('.json', '');
        memoryStore[storeKey] = cloudVal;
      }
    })
  );
}

/**
 * Attend la persistance effective de toutes les écritures Supabase Cloud en attente
 * (indispensable sur Vercel Serverless avant de renvoyer la réponse HTTP).
 */
export async function flushPendingCloudWrites(): Promise<void> {
  if (pendingWrites.length === 0) return;
  const batch = pendingWrites.splice(0, pendingWrites.length);
  await Promise.allSettled(batch);
}

/**
 * Lit une collection tableau (ex: users.json, leases.json, listings.json...)
 * Priorité : état hydraté depuis Supabase Cloud -> mémoire vive -> /tmp -> snapshot data/.
 */
export function readJsonFile<T extends any[]>(
  filename: string,
  fallback: T,
  idField: string = 'id'
): T {
  const storeKey = filename.replace('.json', '');

  if (memoryStore[storeKey] && Array.isArray(memoryStore[storeKey])) {
    return memoryStore[storeKey] as T;
  }

  const staticData = readRawJsonFromPath(path.join(DATA_DIR, filename));
  const tmpData = readRawJsonFromPath(path.join(TMP_DATA_DIR, filename));

  const staticArr: any[] = Array.isArray(staticData) ? staticData : [];
  const tmpArr: any[] = Array.isArray(tmpData) ? tmpData : [];

  if (staticArr.length === 0 && tmpArr.length === 0) {
    memoryStore[storeKey] = fallback;
    return fallback;
  }

  const mergedMap = new Map<string, any>();
  const getKey = (item: any, idx: number): string => {
    if (!item || typeof item !== 'object') return String(item ?? idx);
    if (filename === 'users.json' && item.email) {
      return String(item.email).trim().toLowerCase();
    }
    if (item[idField]) return String(item[idField]).trim();
    if (item.id) return String(item.id).trim();
    if (item.email) return String(item.email).trim().toLowerCase();
    return `idx-${idx}`;
  };

  staticArr.forEach((item, idx) => {
    mergedMap.set(getKey(item, idx), item);
  });

  tmpArr.forEach((item, idx) => {
    const key = getKey(item, idx);
    const existing = mergedMap.get(key);
    if (existing && typeof existing === 'object' && typeof item === 'object') {
      mergedMap.set(key, { ...existing, ...item });
    } else {
      mergedMap.set(key, item);
    }
  });

  const merged = Array.from(mergedMap.values()) as T;
  memoryStore[storeKey] = merged;
  return merged;
}

/**
 * Lit un objet JSON clé-valeur (ex: admin.json, reset_codes.json, inspections.json, user_subscriptions.json)
 */
export function readJsonObject<T extends Record<string, any>>(
  filename: string,
  fallback: T
): T {
  const storeKey = `obj_${filename.replace('.json', '')}`;

  if (memoryStore[storeKey] && typeof memoryStore[storeKey] === 'object' && !Array.isArray(memoryStore[storeKey])) {
    return memoryStore[storeKey] as T;
  }

  const staticObj = readRawJsonFromPath(path.join(DATA_DIR, filename));
  const tmpObj = readRawJsonFromPath(path.join(TMP_DATA_DIR, filename));

  const merged: T = {
    ...fallback,
    ...(staticObj && typeof staticObj === 'object' && !Array.isArray(staticObj) ? staticObj : {}),
    ...(tmpObj && typeof tmpObj === 'object' && !Array.isArray(tmpObj) ? tmpObj : {}),
  };

  memoryStore[storeKey] = merged;
  return merged;
}

/**
 * Écrit une collection tableau en mémoire vive, dans /tmp, dans data/ (dev) ET la pousse vers Supabase Cloud.
 */
export function writeJsonFile<T>(filename: string, data: T): void {
  const storeKey = filename.replace('.json', '');
  memoryStore[storeKey] = data;

  if (isSupabaseCloudEnabled()) {
    pendingWrites.push(uploadCloudJson(filename, data));
  }

  try {
    if (!fs.existsSync(TMP_DATA_DIR)) {
      fs.mkdirSync(TMP_DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(path.join(TMP_DATA_DIR, filename), JSON.stringify(data, null, 2), 'utf8');
  } catch {}

  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(path.join(DATA_DIR, filename), JSON.stringify(data, null, 2), 'utf8');
  } catch {}
}

/**
 * Écrit un objet JSON clé-valeur en mémoire vive, dans /tmp, dans data/ (dev) ET le pousse vers Supabase Cloud.
 */
export function writeJsonObject<T extends Record<string, any>>(filename: string, data: T): void {
  const storeKey = `obj_${filename.replace('.json', '')}`;
  memoryStore[storeKey] = data;

  if (isSupabaseCloudEnabled()) {
    pendingWrites.push(uploadCloudJson(filename, data));
  }

  try {
    if (!fs.existsSync(TMP_DATA_DIR)) {
      fs.mkdirSync(TMP_DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(path.join(TMP_DATA_DIR, filename), JSON.stringify(data, null, 2), 'utf8');
  } catch {}

  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(path.join(DATA_DIR, filename), JSON.stringify(data, null, 2), 'utf8');
  } catch {}
}

export async function writeJsonFileAsync<T>(filename: string, data: T): Promise<void> {
  writeJsonFile(filename, data);
  await flushPendingCloudWrites();
}

export async function writeJsonObjectAsync<T extends Record<string, any>>(filename: string, data: T): Promise<void> {
  writeJsonObject(filename, data);
  await flushPendingCloudWrites();
}
