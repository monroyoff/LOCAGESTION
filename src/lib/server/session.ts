import crypto from 'crypto';
import { NextRequest, NextResponse } from 'next/server';

export const SESSION_COOKIE_NAME = 'locagestion_session';
const SESSION_TTL_MS = 14 * 24 * 60 * 60 * 1000; // 14 jours

export interface ServerSessionPayload {
  userId: string;
  email: string;
  role: 'bailleur' | 'locataire' | 'demarcheur' | 'admin';
  name?: string;
  iat: number;
  exp: number;
}

function getSigningSecret(): string {
  // Secret serveur dérivé exclusivement des variables d'environnement serveur (jamais exposé au navigateur)
  const raw =
    process.env.SESSION_SECRET ||
    process.env.FEDAPAY_SECRET_KEY ||
    process.env.RESEND_API_KEY ||
    process.env.SMTP_PASS ||
    'locagestion-local-dev-signing-key-only';
  return crypto.createHash('sha256').update(`locagestion:hmac:v1:${raw}`).digest('hex');
}

export function signSessionToken(payload: Omit<ServerSessionPayload, 'iat' | 'exp'>): string {
  const now = Date.now();
  const fullPayload: ServerSessionPayload = {
    ...payload,
    email: payload.email.trim().toLowerCase(),
    iat: now,
    exp: now + SESSION_TTL_MS,
  };
  const encoded = Buffer.from(JSON.stringify(fullPayload), 'utf-8').toString('base64url');
  const sig = crypto
    .createHmac('sha256', getSigningSecret())
    .update(encoded)
    .digest('base64url');
  return `${encoded}.${sig}`;
}

export function verifySessionToken(token?: string | null): ServerSessionPayload | null {
  if (!token || typeof token !== 'string' || !token.includes('.')) return null;
  const [encoded, sig] = token.split('.');
  if (!encoded || !sig) return null;

  const expectedSig = crypto
    .createHmac('sha256', getSigningSecret())
    .update(encoded)
    .digest('base64url');

  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }

  try {
    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf-8')) as ServerSessionPayload;
    if (!parsed?.email || !parsed?.role || typeof parsed.exp !== 'number') return null;
    if (Date.now() > parsed.exp) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function getServerSession(req: NextRequest): ServerSessionPayload | null {
  const cookieVal = req.cookies.get(SESSION_COOKIE_NAME)?.value;
  return verifySessionToken(cookieVal);
}

export function setSessionCookie(res: NextResponse, payload: Omit<ServerSessionPayload, 'iat' | 'exp'>): void {
  const token = signSessionToken(payload);
  res.cookies.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: Math.floor(SESSION_TTL_MS / 1000),
  });
}

export function clearSessionCookie(res: NextResponse): void {
  res.cookies.set(SESSION_COOKIE_NAME, '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 0,
  });
}

/**
 * Échappe strictement tout texte injecté dans un template HTML email (anti-XSS / phishing)
 */
export function escapeHtml(input: unknown): string {
  return String(input ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Retire les champs sensibles (mot de passe en clair) d'un objet utilisateur avant envoi HTTP
 */
export function sanitizeUserForClient<T extends Record<string, any>>(user: T): Omit<T, 'password'> {
  if (!user || typeof user !== 'object') return user;
  const { password: _removed, ...safe } = user;
  return safe;
}

/**
 * Valide qu'une URL pointe strictement vers le domaine officiel LOCAGESTION
 */
export function sanitizeAppUrl(url?: string, fallbackPath: string = '/'): string {
  const base = (process.env.NEXT_PUBLIC_APP_URL || 'https://locagestion.site').replace(/\/+$/, '');
  if (!url || typeof url !== 'string') return `${base}${fallbackPath}`;
  const trimmed = url.trim();
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return `${base}${trimmed}`;
  }
  try {
    const parsed = new URL(trimmed);
    const allowedOrigin = new URL(base).origin;
    if (parsed.origin === allowedOrigin) {
      return parsed.toString();
    }
  } catch {}
  return `${base}${fallbackPath}`;
}

/**
 * Calcule le vrai sceau cryptographique SHA-256 canonique d'une quittance certifiée
 */
export function computeReceiptIntegrityHash(payment: {
  receiptNumber?: string;
  tenantName?: string;
  amount?: number;
  period?: string;
  paidDate?: string;
  leaseId?: string;
}): string {
  const canonical = [
    'LOCAGESTION-RECEIPT-V1',
    (payment.receiptNumber || '').trim().toUpperCase(),
    (payment.leaseId || '').trim(),
    (payment.tenantName || '').trim(),
    String(Math.round(Number(payment.amount || 0))),
    (payment.period || '').trim(),
    (payment.paidDate || '').trim(),
  ].join('|');
  return crypto.createHash('sha256').update(canonical).digest('hex');
}
