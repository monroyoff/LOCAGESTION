import { createClient, SupabaseClient } from '@supabase/supabase-js';

export const LOCAGESTION_DB_BUCKET = 'locagestion-db';
export const LOCAGESTION_MEDIA_BUCKET = 'locagestion-media';

let cachedAdminClient: SupabaseClient | null = null;

export function isSupabaseCloudEnabled(): boolean {
  return Boolean(
    (process.env.NEXT_PUBLIC_SUPABASE_URL || '').trim() &&
    (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim()
  );
}

/**
 * Retourne le client Supabase Admin côté serveur uniquement (strictement via process.env).
 */
export function getSupabaseAdmin(): SupabaseClient | null {
  if (!isSupabaseCloudEnabled()) return null;
  if (cachedAdminClient) return cachedAdminClient;

  cachedAdminClient = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!.trim(),
    process.env.SUPABASE_SERVICE_ROLE_KEY!.trim(),
    {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    }
  );
  return cachedAdminClient;
}
