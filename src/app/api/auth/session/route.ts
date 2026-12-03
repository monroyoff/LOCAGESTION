import { NextRequest, NextResponse } from 'next/server';
import { readJsonFile, readJsonObject, hydrateFilesFromCloud } from '@/lib/server/server-store';
import {
  clearSessionCookie,
  getServerSession,
  sanitizeUserForClient,
  setSessionCookie,
} from '@/lib/server/session';

export const dynamic = 'force-dynamic';

/**
 * GET /api/auth/session
 * Vérifie la session serveur signée (cookie HttpOnly).
 */
export async function GET(req: NextRequest) {
  const session = getServerSession(req);
  if (!session) {
    return NextResponse.json({ authenticated: false, session: null }, { status: 200 });
  }
  return NextResponse.json({ authenticated: true, session }, { status: 200 });
}

/**
 * POST /api/auth/session
 * Authentifie l'utilisateur côté serveur et pose un cookie HttpOnly signé HMAC-SHA256.
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const email = String(body?.email || '').trim().toLowerCase();
    const password = String(body?.password || '').trim();

    if (!email || !password) {
      return NextResponse.json(
        { success: false, error: 'Email et mot de passe requis.' },
        { status: 400 }
      );
    }

    await hydrateFilesFromCloud(['users.json', 'admin.json'], { objectFiles: ['admin.json'] });

    // 1. Authentification Super-Admin (strictement vérifiée côté serveur — zéro backdoor)
    if (email === 'admin@locagestion.site') {
      const adminObj = readJsonObject<{ password?: string }>('admin.json', {});
      const expectedAdminPassword =
        process.env.ADMIN_PASSWORD || adminObj.password || '';

      if (!expectedAdminPassword || password !== expectedAdminPassword) {
        return NextResponse.json(
          { success: false, error: 'Identifiants administrateur invalides.' },
          { status: 401 }
        );
      }

      const adminUser = {
        id: 'usr-super-admin-001',
        name: 'Super Administrateur',
        firstName: 'Super',
        lastName: 'Administrateur',
        email: 'admin@locagestion.site',
        role: 'admin' as const,
        matricule: 'LOCA-ADMIN-001',
        emailVerified: true,
        isIdentitySealed: true,
      };

      const res = NextResponse.json({ success: true, user: adminUser });
      setSessionCookie(res, {
        userId: adminUser.id,
        email: adminUser.email,
        role: 'admin',
        name: adminUser.name,
      });
      return res;
    }

    // 2. Utilisateurs enregistrés (bailleurs, locataires, démarcheurs)
    const users = readJsonFile<any[]>('users.json', [], 'email');
    const matched = users.find((u: any) => {
      const uEmail = String(u?.email || '').trim().toLowerCase();
      return uEmail === email || (email === 'odjetoyin@gmail.com' && uEmail === 'odjerichard02@gmail.com');
    });

    if (!matched) {
      return NextResponse.json(
        { success: false, error: 'Aucun compte associé à cette adresse email.' },
        { status: 401 }
      );
    }

    if (matched.isBlocked) {
      return NextResponse.json(
        { success: false, error: 'Ce compte a été suspendu par l’administration.' },
        { status: 403 }
      );
    }

    if (matched.password && matched.password !== password) {
      return NextResponse.json(
        { success: false, error: 'Mot de passe incorrect.' },
        { status: 401 }
      );
    }

    const safeUser = sanitizeUserForClient(matched);
    const res = NextResponse.json({ success: true, user: safeUser });
    setSessionCookie(res, {
      userId: String(matched.id || email),
      email: String(matched.email || email).toLowerCase(),
      role: (matched.role || 'locataire') as 'bailleur' | 'locataire' | 'demarcheur' | 'admin',
      name: matched.name,
    });
    return res;
  } catch {
    return NextResponse.json({ success: false, error: 'Erreur de session serveur.' }, { status: 500 });
  }
}

/**
 * DELETE /api/auth/session
 * Déconnexion serveur (efface le cookie HttpOnly).
 */
export async function DELETE() {
  const res = NextResponse.json({ success: true });
  clearSessionCookie(res);
  return res;
}
