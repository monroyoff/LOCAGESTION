import { NextRequest, NextResponse } from 'next/server';
import { readJsonFile, hydrateFilesFromCloud } from '@/lib/server/server-store';
import { computeReceiptIntegrityHash } from '@/lib/server/session';
import { matchPaymentByCode } from '@/lib/services/receipt-matcher';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

/**
 * GET /api/receipts/verify?code=<RECEIPT_CODE>
 * Endpoint public minimal et sécurisé de vérification de quittance officielle :
 * - Ne retourne JAMAIS le reste de la base (/api/sync), ni emails/téléphones/mots de passe
 * - Calcule un vrai sceau cryptographique SHA-256 sur les champs canoniques de la quittance
 */
export async function GET(req: NextRequest) {
  try {
    const rawCode = (req.nextUrl.searchParams.get('code') || '').trim();
    if (!rawCode || rawCode.length < 4 || rawCode.length > 80) {
      return NextResponse.json(
        { success: false, found: false, error: 'Code de quittance invalide.' },
        { status: 400 }
      );
    }

    const normalized = rawCode.toUpperCase();
    await hydrateFilesFromCloud(['verified_payments.json', 'payments.json', 'leases.json']);
    const verified = readJsonFile<any[]>('verified_payments.json', [], 'id');
    const declared = readJsonFile<any[]>('payments.json', [], 'id');
    const allPayments = [...verified, ...declared];

    const match = allPayments.find((p: any) => {
      if (!p) return false;
      const rNum = String(p?.receiptNumber || '').trim().toUpperCase();
      const id = String(p?.id || '').trim().toUpperCase();
      const txRef = String(p?.transactionRef || '').trim().toUpperCase();
      return (
        (rNum && rNum === normalized) ||
        (id && id === normalized) ||
        (txRef && txRef === normalized) ||
        matchPaymentByCode(p, rawCode)
      );
    });

    if (!match) {
      return NextResponse.json(
        { success: true, found: false, code: rawCode },
        {
          status: 200,
          headers: { 'Cache-Control': 'public, max-age=30' },
        }
      );
    }

    // Rechercher le bail associé uniquement pour les mentions publiques autorisées (ville/bien/bailleur nom)
    const leases = readJsonFile<any[]>('leases.json', [], 'id');
    const lease = leases.find((l: any) => l?.id === match.leaseId);

    const resolvedDate = match.paidDate || match.paymentDate || '';
    const isCertified = Boolean(
      match.isVerified ||
      match.status === 'paye' ||
      match.status === 'paid' ||
      match.status === 'valide' ||
      match.status === 'approved'
    );
    const integrityHash = computeReceiptIntegrityHash({
      receiptNumber: match.receiptNumber || match.id,
      leaseId: match.leaseId,
      tenantName: match.tenantName,
      amount: match.amount,
      period: match.period,
      paidDate: resolvedDate,
    });

    return NextResponse.json(
      {
        success: true,
        found: true,
        receipt: {
          receiptNumber: match.receiptNumber || match.id,
          status: isCertified ? 'paye' : (match.status || 'en_attente'),
          isVerified: isCertified,
          tenantName: match.tenantName || lease?.tenantName || 'Locataire certifié',
          propertyName: match.propertyName || lease?.propertyName || 'Bien immobilier certifié',
          unitNumber: match.unitNumber || lease?.unitNumber || '',
          propertyAddress: match.propertyAddress || lease?.propertyAddress || '',
          city: lease?.city || '',
          country: lease?.country || '',
          landlordName: match.landlordName || lease?.landlordName || 'Bailleur certifié LOCAGESTION',
          period: match.period || '',
          amount: Number(match.amount || 0),
          currency: lease?.currency || 'FCFA',
          paidDate: resolvedDate,
          method: match.method || '',
          transactionRef: match.transactionRef || '',
          gateway: match.gateway || (match.isFedaPay ? 'fedapay' : 'direct'),
          isFedaPay: Boolean(match.isFedaPay),
          integrityHash,
        },
      },
      {
        status: 200,
        headers: {
          'Cache-Control': 'public, max-age=60, stale-while-revalidate=120',
        },
      }
    );
  } catch (err: any) {
    console.warn('[/api/receipts/verify] Erreur :', err?.message || err);
    return NextResponse.json(
      { success: false, found: false, error: 'Erreur lors de la vérification de la quittance.' },
      { status: 500 }
    );
  }
}
