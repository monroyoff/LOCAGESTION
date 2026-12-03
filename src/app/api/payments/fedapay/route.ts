import { NextRequest, NextResponse } from 'next/server';
import {
  readJsonObject,
  writeJsonObject,
  hydrateFilesFromCloud,
  flushPendingCloudWrites,
} from '@/lib/server/server-store';
import { getServerSession, sanitizeAppUrl } from '@/lib/server/session';

const FEDAPAY_API_BASE = 'https://api.fedapay.com/v1';
const REDEEMED_TX_FILE = 'redeemed_transactions.json';
const CEMAC_COUNTRIES = new Set(['cm', 'cameroun', 'ga', 'gabon', 'cg', 'congo', 'td', 'tchad', 'cf', 'centrafrique', 'gq']);

function formatCurrentPeriodFR(): string {
  const months = [
    'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
    'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre',
  ];
  const now = new Date();
  return `${months[now.getMonth()]} ${now.getFullYear()}`;
}

export async function POST(req: NextRequest) {
  try {
    const secretKey = (process.env.FEDAPAY_SECRET_KEY || '').trim();
    if (!secretKey) {
      return NextResponse.json(
        { success: false, error: 'Passerelle FedaPay non configurée sur le serveur.' },
        { status: 503 }
      );
    }

    const body = await req.json();
    const {
      action = 'create',
      transactionId,
      amount,
      rentAmount,
      description,
      customer,
      period,
      leaseId,
      isTestLive,
      callback_url,
      country,
      expectedMinAmount,
    } = body;

    // 1. Action : Vérification sécurisée du statut d'une transaction (avec anti-Path Traversal + anti-rejeu serveur)
    if ((action === 'verify' || action === 'redeem') && transactionId !== undefined) {
      const cleanTxId = String(transactionId).trim();
      if (!/^\d{1,20}$/.test(cleanTxId)) {
        return NextResponse.json(
          { success: false, error: 'Identifiant de transaction FedaPay invalide.' },
          { status: 400 }
        );
      }

      await hydrateFilesFromCloud([REDEEMED_TX_FILE], {
        force: true,
        objectFiles: [REDEEMED_TX_FILE],
      });
      const redeemedMap = readJsonObject<Record<string, { redeemedAt: string; amount: number; purpose?: string }>>(
        REDEEMED_TX_FILE,
        {}
      );
      const alreadyRedeemed = Boolean(redeemedMap[cleanTxId]);

      const response = await fetch(`${FEDAPAY_API_BASE}/transactions/${cleanTxId}`, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${secretKey}`,
          'Content-Type': 'application/json',
        },
      });

      const data = await response.json();
      const tx = data['v1/transaction'];

      if (!tx) {
        return NextResponse.json(
          { success: false, error: 'Transaction introuvable sur FedaPay.' },
          { status: 404 }
        );
      }

      const paidAmount = Number(tx.amount || 0);
      const minRequired = Number(expectedMinAmount || 0);
      if (minRequired > 0 && paidAmount < minRequired) {
        return NextResponse.json(
          {
            success: false,
            error: `Montant réglé (${paidAmount} FCFA) inférieur au montant attendu (${minRequired} FCFA).`,
            status: tx.status,
            amount: paidAmount,
          },
          { status: 400 }
        );
      }

      // Si action === 'redeem' et transaction approuvée : marquer consommée côté serveur (anti-rejeu multi-appareils)
      if (action === 'redeem' && tx.status === 'approved') {
        if (alreadyRedeemed) {
          return NextResponse.json(
            {
              success: false,
              alreadyRedeemed: true,
              status: tx.status,
              amount: paidAmount,
              error: 'Cette transaction FedaPay a déjà été validée et créditée.',
            },
            { status: 409 }
          );
        }
        redeemedMap[cleanTxId] = {
          redeemedAt: new Date().toISOString(),
          amount: paidAmount,
          purpose: String(body.purpose || tx.description || 'payment').slice(0, 120),
        };
        writeJsonObject(REDEEMED_TX_FILE, redeemedMap);
        await flushPendingCloudWrites();
      }

      // Ne retourner que les champs minimaux (zéro fuite de PII FedaPay complète)
      return NextResponse.json({
        success: true,
        status: tx.status, // 'approved' | 'pending' | 'declined' | 'canceled'
        amount: paidAmount,
        description: tx.description,
        reference: tx.reference,
        alreadyRedeemed,
        transaction: {
          id: tx.id,
          reference: tx.reference,
          status: tx.status,
          amount: paidAmount,
          description: tx.description,
        },
      });
    }

    // 2. Action : Création d'une transaction FedaPay en direct
    // RÈGLE D'OR 25 : Mode test (100 FCFA) strictement interdit aux locataires et réservé au Super-Admin authentifié
    const session = getServerSession(req);
    const allowTestLive = Boolean(isTestLive && session?.role === 'admin');
    const requestedAmount = Number(amount || rentAmount || 0);
    if (!allowTestLive && (!Number.isFinite(requestedAmount) || requestedAmount < 100)) {
      return NextResponse.json(
        { success: false, error: 'Montant de paiement invalide (minimum 100 FCFA).' },
        { status: 400 }
      );
    }

    const finalAmount = allowTestLive ? 100 : Math.round(requestedAmount);
    const appUrl = (process.env.NEXT_PUBLIC_APP_URL || 'https://locagestion.site').replace(/\/+$/, '');
    const activePeriod = period || formatCurrentPeriodFR();

    // Multi-devise UEMOA (XOF) vs CEMAC (XAF)
    const countryKey = String(country || customer?.country || 'bj').trim().toLowerCase();
    const currencyIso = CEMAC_COUNTRIES.has(countryKey) ? 'XAF' : 'XOF';

    // Validation stricte de callback_url sur le domaine officiel uniquement (anti-Open Redirect)
    const defaultCallback = `${appUrl}/portal?fedapay_rent_check=1&lease_id=${encodeURIComponent(
      leaseId || ''
    )}&period=${encodeURIComponent(activePeriod)}&amount=${finalAmount}&tab=quittances`;
    const safeCallbackUrl = callback_url
      ? sanitizeAppUrl(String(callback_url), '/portal')
      : defaultCallback;

    const customerData = {
      firstname: String(customer?.firstname || 'Client').slice(0, 60),
      lastname: String(customer?.lastname || 'LOCAGESTION').slice(0, 60),
      email: String(customer?.email || 'contact@locagestion.site').slice(0, 120),
      phone_number: {
        number: customer?.phone ? String(customer.phone).replace(/\D/g, '').slice(-12) : '97000000',
        country: String(customer?.country || 'bj').toLowerCase().slice(0, 2),
      },
    };

    const txPayload = {
      description: String(description || `Règlement Loyer ${activePeriod} - LOCAGESTION`).slice(0, 180),
      amount: finalAmount,
      currency: { iso: currencyIso },
      callback_url: safeCallbackUrl,
      customer: customerData,
    };

    const createRes = await fetch(`${FEDAPAY_API_BASE}/transactions`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${secretKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(txPayload),
    });

    const createData = await createRes.json();
    const createdTx = createData['v1/transaction'];

    if (!createdTx || !createdTx.id) {
      return NextResponse.json(
        {
          success: false,
          error: createData.message || 'Impossible de créer la transaction FedaPay.',
        },
        { status: 400 }
      );
    }

    const tokenRes = await fetch(`${FEDAPAY_API_BASE}/transactions/${createdTx.id}/token`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${secretKey}`,
        'Content-Type': 'application/json',
      },
    });

    const tokenData = await tokenRes.json();
    const paymentUrl = tokenData.url || createdTx.payment_url;
    const paymentToken = tokenData.token || createdTx.payment_token;

    const fedapayFee = Math.round(finalAmount * 0.02);
    const platformCommission = Math.round(finalAmount * 0.02);
    const landlordPayout = Math.max(0, finalAmount - platformCommission);

    return NextResponse.json({
      success: true,
      transactionId: createdTx.id,
      reference: createdTx.reference,
      amount: finalAmount,
      currency: currencyIso,
      paymentUrl,
      paymentToken,
      split: {
        rentAmount: finalAmount,
        fedapayFee,
        platformCommission,
        landlordPayout,
      },
      message: 'Transaction FedaPay initialisée avec succès.',
    });
  } catch (error: any) {
    console.error('Erreur serveur API FedaPay:', error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Erreur interne de traitement FedaPay.',
      },
      { status: 500 }
    );
  }
}
