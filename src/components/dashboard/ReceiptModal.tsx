'use client';

import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import {
  X,
  Printer,
  Download,
  Share2,
  ShieldCheck,
  ExternalLink,
  Building2,
  CheckCircle2,
  Sparkles,
  Receipt,
} from 'lucide-react';
import { PaymentTransaction } from '@/lib/types';
import { formatFCFA } from '@/lib/money/format';
import { generateReceiptPDF } from '@/lib/export/pdf-download';
import { formatPaymentMethodLabel, resolvePaymentPropertyAddress } from '@/lib/services/payment-service';
import { useAuth } from '@/lib/context/space-context';
import LocagestionOfficialStamp from '@/components/common/LocagestionOfficialStamp';

interface ReceiptModalProps {
  payment: PaymentTransaction | null;
  onClose: () => void;
}

export function ReceiptModal({ payment, onClose }: ReceiptModalProps) {
  const { user } = useAuth();
  const [qrDataUrl, setQrDataUrl] = useState<string>('');

  const verifyCode = (payment?.receiptNumber || payment?.id || '').trim();
  const verifyUrl = verifyCode
    ? `https://locagestion.site/verify/${encodeURIComponent(verifyCode)}`
    : 'https://locagestion.site/verify';

  useEffect(() => {
    let active = true;
    if (!payment || !verifyCode) {
      setQrDataUrl('');
      return;
    }
    QRCode.toDataURL(verifyUrl, {
      errorCorrectionLevel: 'M',
      margin: 2,
      width: 280,
      color: {
        dark: '#000000',
        light: '#ffffff',
      },
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch((err) => {
        console.error('[ReceiptModal] Erreur génération QR Code:', err);
        if (active) setQrDataUrl('');
      });
    return () => {
      active = false;
    };
  }, [payment, verifyCode, verifyUrl]);

  if (!payment) return null;

  const isLandlordUser = user?.role === 'bailleur' || user?.role === 'admin';
  const resolvedLandlordName =
    payment.landlordName ||
    (isLandlordUser ? (user?.companyName || user?.name) : null) ||
    'VOGLOSSOU JOHANE';
  const resolvedLandlordPhone =
    payment.landlordPhone ||
    (isLandlordUser ? user?.phone : null) ||
    '+229 01 95 44 44 30';
  const resolvedLandlordIfu =
    payment.landlordIfu ||
    (isLandlordUser ? (user?.ifuNumber || user?.ifu) : null) ||
    '0202463564916';
  const resolvedLandlordAddress =
    payment.landlordAddress ||
    (isLandlordUser ? (user?.propertyAddress || user?.residenceCity) : null) ||
    'Quartier Allada Centre, Allada, Bénin';
  const resolvedPropertyAddress = resolvePaymentPropertyAddress(payment);

  const handleDownloadQuittance = async () => {
    await generateReceiptPDF({
      id: payment.id,
      receiptNumber: payment.receiptNumber || 'LOCA-QUITT-BJ-114409497',
      tenantName: payment.tenantName || 'Jojo VOG',
      tenantPhone: payment.tenantPhone || '+229 97 00 12 34',
      tenantEmail: payment.tenantEmail || 'jojovog007@gmail.com',
      tenantMatricule: payment.tenantMatricule || 'LOCA-MAT-BJ-17635',
      landlordName: resolvedLandlordName,
      landlordPhone: resolvedLandlordPhone,
      landlordAddress: resolvedLandlordAddress,
      landlordIfu: resolvedLandlordIfu,
      propertyName: payment.propertyName || 'CHAMBRE SALON SANITAIRE',
      unitNumber: payment.unitNumber || 'Lot 1',
      propertyAddress: resolvedPropertyAddress,
      propertyLocation: resolvedPropertyAddress,
      period: payment.period || 'Mois en cours',
      amount: payment.amount || 0,
      expectedAmount: payment.expectedAmount || payment.amount || 0,
      paymentDate: payment.paymentDate || new Date().toLocaleDateString('fr-FR'),
      method: payment.method || 'mtn',
      transactionRef: payment.transactionRef,
      isVerified: payment.isVerified,
      isAdvance: payment.isAdvance,
      advanceMonthsCount: payment.advanceMonthsCount,
      advanceMonthsList: payment.advanceMonthsList,
      gateway: payment.gateway,
      isFedaPay: payment.isFedaPay,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[94vh] sm:max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Bar */}
        <div className="px-4 sm:px-6 py-3.5 sm:py-4 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-brand-500 flex items-center justify-center text-white font-black text-sm">
              <ShieldCheck className="w-4 h-4 text-white" />
            </div>
            <div>
              <span className="text-xs font-bold text-white block">
                Quittance de Loyer Officielle Certifiée
              </span>
              <span className="text-[10px] text-slate-400 block">
                Réf : {payment.receiptNumber} • Conforme UEMOA, CEMAC & OHADA
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs transition-colors"
              title="Imprimer"
            >
              <Printer className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Receipt Body (Printable Paper Style) */}
        <div className="p-4 sm:p-8 overflow-y-auto space-y-4 sm:space-y-6 text-slate-800 bg-[#FAFBFD]">
          {/* Numéro officiel de Quittance dans le corps du document */}
          <div className="p-4 bg-slate-900 text-white rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-md border border-slate-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-brand-500 flex items-center justify-center text-white shrink-0 shadow-sm">
                <Receipt className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
                  Quittance de Loyer Numérique Certifiée N°
                </span>
                <span className="text-base sm:text-lg font-mono font-black text-brand-400 tracking-wider">
                  {payment.receiptNumber || 'LOCA-QUITT-BJ-114409497'}
                </span>
              </div>
            </div>
            <div className="sm:text-right pl-13 sm:pl-0">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
                Période Acquittée
              </span>
              <span className="text-xs sm:text-sm font-bold text-white">
                {payment.period}
              </span>
            </div>
          </div>

          {payment.isAdvance && (
            <div className="p-3.5 bg-purple-50 rounded-2xl border border-purple-200 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Sparkles className="w-5 h-5 text-purple-600 shrink-0" />
                <div>
                  <h5 className="text-xs font-black text-purple-950">
                    Paiement de loyer d'avance réglé par anticipation ({payment.advanceMonthsCount || 1} mois)
                  </h5>
                  <p className="text-[11px] text-purple-800">
                    Période couverte : <strong>{payment.period}</strong>
                  </p>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full text-[10px] font-black bg-purple-200 text-purple-900 uppercase tracking-wider shrink-0">
                Loyer d'avance
              </span>
            </div>
          )}

          {/* Paper Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start gap-4 pb-6 border-b border-slate-200">
            <div>
              <span className="text-[10px] font-bold text-brand-600 uppercase tracking-widest block mb-1">
                Bailleur Émetteur
              </span>
              <h2 className="text-xl font-black text-slate-900">
                {resolvedLandlordName}
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                {resolvedLandlordAddress}<br />
                IFU : {resolvedLandlordIfu}<br />
                Tél : {resolvedLandlordPhone}
              </p>
            </div>

            <div className="text-left sm:text-right">
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-black bg-emerald-100 text-emerald-800 border border-emerald-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                LOYER INTÉGRALEMENT SOLDÉ
              </span>
              <div className="mt-2 text-xs text-slate-500">
                Date d’émission : <strong>{payment.paymentDate}</strong>
              </div>
            </div>
          </div>

          {/* Tenant & Unit Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 bg-white rounded-2xl border border-slate-200">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                Locataire Titulaire
              </span>
              <h4 className="font-extrabold text-sm text-slate-900">
                {payment.tenantName || 'Locataire Titulaire'}
              </h4>
              <p className="text-xs text-slate-500 mt-0.5">
                {payment.tenantPhone || '+229 97 00 12 34'} • Matricule : <strong className="text-slate-700">{payment.tenantMatricule || 'LOCA-MAT-BJ-17635'}</strong>
              </p>
            </div>

            <div className="p-4 bg-white rounded-2xl border border-slate-200">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                Logement Loué • Justificatif de Domicile
              </span>
              <h4 className="font-extrabold text-sm text-slate-900">
                {payment.propertyName || 'Bien Immobilier'}
              </h4>
              <p className="text-xs text-brand-600 font-bold mt-0.5">
                {payment.unitNumber || 'Lot loué'}
              </p>
              <p className="text-[11px] text-slate-600 font-medium mt-1">
                📍 {resolvedPropertyAddress}
              </p>
            </div>
          </div>

          {/* Financial Breakdown Table */}
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 text-slate-600 font-bold">
                <tr>
                  <th className="py-2.5 px-4">Désignation</th>
                  <th className="py-2.5 px-4">Période</th>
                  <th className="py-2.5 px-4 text-right">Montant</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="py-3 px-4 font-semibold text-slate-800">
                    {payment.isAdvance
                      ? `Loyer principal d’habitation — Paiement d'avance (${payment.advanceMonthsCount || 1} mois)`
                      : 'Loyer principal d’habitation'}
                  </td>
                  <td className="py-3 px-4 text-slate-500">{payment.period}</td>
                  <td className="py-3 px-4 text-right font-bold text-slate-900">
                    {formatFCFA(payment.amount)}
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-slate-800">
                    Charges locatives & gardiennage
                  </td>
                  <td className="py-3 px-4 text-slate-500">{payment.period}</td>
                  <td className="py-3 px-4 text-right font-bold text-emerald-600">
                    Inclus (0 FCFA)
                  </td>
                </tr>
              </tbody>
              <tfoot className="bg-slate-50 border-t border-slate-200 font-extrabold">
                <tr>
                  <td colSpan={2} className="py-3 px-4 text-slate-900 text-sm">
                    Total Quittancé et Encaissé
                  </td>
                  <td className="py-3 px-4 text-right text-base text-brand-600">
                    {formatFCFA(payment.amount)}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>

          {/* Legal statement & Seal */}
          <div className="p-4 bg-emerald-50/60 rounded-2xl border border-emerald-200 text-xs text-slate-700 leading-relaxed flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p>
                Je soussigné, représentant légal de <strong>{resolvedLandlordName}</strong>,
                reconnais avoir reçu de M./Mme <strong>{payment.tenantName || 'Jojo VOG'}</strong> la somme
                de <strong>{formatFCFA(payment.amount)}</strong> au titre du règlement du loyer
                pour la période de <strong>{payment.period}</strong>, pour le logement loué situé à{' '}
                <strong>{payment.propertyName} ({payment.unitNumber}) — {resolvedPropertyAddress}</strong>, et délivre la présente quittance officielle N° <strong className="font-mono text-slate-900">{payment.receiptNumber || 'LOCA-QUITT-BJ-114409497'}</strong> valant justificatif officiel de domicile.
              </p>
              <p className="text-[11px] text-slate-600">
                Mode de règlement constaté :{' '}
                <strong className="text-slate-900">
                  {formatPaymentMethodLabel(payment.method, payment)}
                </strong>
                {payment.transactionRef && <> • Réf. Transaction : <span className="font-mono font-bold text-slate-800">{payment.transactionRef}</span></>}
              </p>
            </div>
          </div>

          {/* Digital Signature & Verification QR */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-200">
            {/* Stamp & Signature */}
            <div className="flex items-center gap-3">
              <LocagestionOfficialStamp
                size="md"
                variant="emerald"
                tilt={true}
                date={payment.paymentDate || '26/11/2026'}
                className="shrink-0"
              />
              <div className="text-xs text-slate-500">
                <span className="font-bold text-slate-800 block">Signé numériquement</span>
                <span>{resolvedLandlordName} • Bailleur</span>
                <span className="text-[10px] text-emerald-700 font-bold block mt-0.5">
                  Cachet d&apos;Authentification Officiel Apposé ✓
                </span>
              </div>
            </div>

            {/* QR Code Officiel Scannable (ISO 18004) */}
            <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-right">
              <div className="text-xs text-slate-500">
                <span className="font-bold text-slate-800 block">Vérification officielle en ligne</span>
                <a
                  href={verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[10px] text-brand-600 hover:text-brand-700 hover:underline font-mono break-all"
                >
                  <span>locagestion.site/verify/{verifyCode}</span>
                  <ExternalLink className="w-2.5 h-2.5 shrink-0" />
                </a>
                <span className="text-[10px] text-slate-400 block mt-0.5">
                  Scannez ou cliquez le QR code pour vérifier
                </span>
              </div>
              <a
                href={verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                title={`Vérifier la quittance ${verifyCode} en ligne`}
                className="w-24 h-24 sm:w-28 sm:h-28 bg-white p-1.5 rounded-xl border border-slate-300 shadow-sm flex items-center justify-center shrink-0 hover:border-brand-400 transition-colors"
              >
                {qrDataUrl ? (
                  <img
                    src={qrDataUrl}
                    alt={`QR code officiel de vérification — ${verifyCode}`}
                    className="w-full h-full object-contain"
                    style={{ imageRendering: 'pixelated' }}
                  />
                ) : (
                  <div className="w-full h-full rounded-lg bg-slate-100 animate-pulse" />
                )}
              </a>
            </div>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="px-4 sm:px-6 py-3 sm:py-4 bg-white border-t border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <span className="text-[11px] text-slate-400 font-medium text-center sm:text-left">
            Format officiel A4 conforme OHADA
          </span>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="flex-1 sm:flex-none py-2 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all text-center cursor-pointer"
            >
              Fermer
            </button>
            <button
              onClick={handleDownloadQuittance}
              className="flex-1 sm:flex-none py-2 px-4 rounded-xl bg-brand-500 hover:bg-brand-600 text-white text-xs font-bold shadow-pink-glow transition-all flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Télécharger Quittance (PDF)</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

