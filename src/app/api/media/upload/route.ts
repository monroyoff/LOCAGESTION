import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import {
  getSupabaseAdmin,
  LOCAGESTION_MEDIA_BUCKET,
} from '@/lib/server/supabase-admin';
import { getServerSession } from '@/lib/server/session';

export const dynamic = 'force-dynamic';

const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'application/pdf',
  'video/mp4',
  'video/webm',
  'video/quicktime',
]);

const MAX_FILE_BYTES = 25 * 1024 * 1024; // 25 Mo

/**
 * POST /api/media/upload
 * Téléverse en sécurité une pièce d'identité (CNI/CIP/Passeport) ou une vidéo/photo EDL
 * dans le bucket privé chiffré Supabase `locagestion-media` et renvoie un chemin + URL signée.
 */
export async function POST(req: NextRequest) {
  try {
    const admin = getSupabaseAdmin();
    if (!admin) {
      return NextResponse.json(
        { success: false, error: 'Stockage cloud Supabase non configuré.' },
        { status: 503 }
      );
    }

    const formData = await req.formData();
    const file = formData.get('file') as File | null;
    const category = String(formData.get('category') || 'edl').replace(/[^a-z0-9_-]/gi, '').slice(0, 24);
    const leaseId = String(formData.get('leaseId') || 'general').replace(/[^a-z0-9_-]/gi, '').slice(0, 64);

    if (!file || typeof file.arrayBuffer !== 'function') {
      return NextResponse.json({ success: false, error: 'Fichier manquant.' }, { status: 400 });
    }

    if (!ALLOWED_MIME_TYPES.has(file.type)) {
      return NextResponse.json(
        { success: false, error: `Format non autorisé (${file.type || 'inconnu'}). Formats acceptés : JPEG, PNG, WebP, PDF, MP4, WebM, MOV.` },
        { status: 400 }
      );
    }

    if (file.size > MAX_FILE_BYTES) {
      return NextResponse.json(
        { success: false, error: 'Fichier trop volumineux (maximum 25 Mo).' },
        { status: 413 }
      );
    }

    const session = getServerSession(req);
    const ext = (file.name.split('.').pop() || 'bin').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 8);
    const uniqueName = `${Date.now()}-${crypto.randomBytes(6).toString('hex')}.${ext}`;
    const storagePath = `${category}/${leaseId}/${uniqueName}`;

    const bytes = Buffer.from(await file.arrayBuffer());
    const { error: uploadErr } = await admin.storage
      .from(LOCAGESTION_MEDIA_BUCKET)
      .upload(storagePath, bytes, {
        contentType: file.type,
        upsert: false,
      });

    if (uploadErr) {
      return NextResponse.json(
        { success: false, error: `Échec upload cloud : ${uploadErr.message}` },
        { status: 500 }
      );
    }

    // URL signée temporaire (valable 7 jours pour consultation multi-appareils bailleur/locataire)
    const { data: signed } = await admin.storage
      .from(LOCAGESTION_MEDIA_BUCKET)
      .createSignedUrl(storagePath, 7 * 24 * 60 * 60);

    return NextResponse.json({
      success: true,
      storagePath,
      signedUrl: signed?.signedUrl || null,
      mimeType: file.type,
      size: file.size,
      uploadedBy: session?.email || 'authenticated',
    });
  } catch (err: any) {
    console.error('[POST /api/media/upload] Erreur :', err?.message || err);
    return NextResponse.json(
      { success: false, error: 'Erreur lors du téléversement du média.' },
      { status: 500 }
    );
  }
}

/**
 * GET /api/media/upload?path=<storagePath>
 * Régénère une URL signée temporaire sécurisée pour consulter un média privé (EDL / CNI).
 */
export async function GET(req: NextRequest) {
  try {
    const admin = getSupabaseAdmin();
    if (!admin) {
      return NextResponse.json({ success: false, error: 'Stockage cloud indisponible.' }, { status: 503 });
    }

    const storagePath = (req.nextUrl.searchParams.get('path') || '').trim();
    if (!storagePath || storagePath.includes('..') || !/^[a-z0-9_/-]+\.[a-z0-9]+$/i.test(storagePath)) {
      return NextResponse.json({ success: false, error: 'Chemin média invalide.' }, { status: 400 });
    }

    const { data: signed, error } = await admin.storage
      .from(LOCAGESTION_MEDIA_BUCKET)
      .createSignedUrl(storagePath, 60 * 60); // 1 heure

    if (error || !signed?.signedUrl) {
      return NextResponse.json({ success: false, error: 'Média introuvable.' }, { status: 404 });
    }

    return NextResponse.json({ success: true, signedUrl: signed.signedUrl });
  } catch {
    return NextResponse.json({ success: false, error: 'Erreur génération URL signée.' }, { status: 500 });
  }
}
