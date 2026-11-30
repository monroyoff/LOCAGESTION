'use client';

import React from 'react';
import { DashboardKPIs } from '@/lib/types';
import { formatFCFA } from '@/lib/money/format';

interface RentCollectionBreakdownProps {
  breakdown: DashboardKPIs['rentBreakdown'];
}

export function RentCollectionBreakdown({ breakdown }: RentCollectionBreakdownProps) {
  const currentMonthName = new Intl.DateTimeFormat('fr-FR', { month: 'long', year: 'numeric' }).format(new Date());
  const capitalizedMonth = currentMonthName.charAt(0).toUpperCase() + currentMonthName.slice(1);

  const activeCount = breakdown.activeLeasesCount ?? 2;
  const totalCount = breakdown.totalLeasesCount ?? (activeCount + (breakdown.pendingLeasesCount ?? 2) + (breakdown.resiliatedLeasesCount ?? 1));
  const pendingCount = breakdown.pendingLeasesCount ?? 2;
  const historyCount = breakdown.resiliatedLeasesCount ?? 1;

  const expectedAmount = breakdown.expectedMonthlyAmount ?? (breakdown.paidAmount + breakdown.partialAmount + breakdown.overdueAmount);

  return (
    <div className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-200/80 shadow-soft">
      {/* Header compact */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3.5 pb-2.5 border-b border-slate-100">
        <div>
          <h3 className="text-sm sm:text-base font-black text-slate-900 tracking-tight flex items-center gap-2">
            <span>Suivi du Recouvrement ({capitalizedMonth})</span>
          </h3>
          <p className="text-[11px] text-slate-500 mt-0.5 flex items-center gap-1.5 flex-wrap">
            <span>
              Patrimoine : <strong className="text-slate-900">{totalCount} baux au total</strong>
            </span>
            <span className="text-slate-300">•</span>
            <span className="text-emerald-700 font-bold">
              {activeCount} actif{activeCount > 1 ? 's' : ''}
            </span>
            {pendingCount > 0 && (
              <>
                <span className="text-slate-300">•</span>
                <span className="text-amber-700 font-bold">
                  {pendingCount} en attente
                </span>
              </>
            )}
            {historyCount > 0 && (
              <>
                <span className="text-slate-300">•</span>
                <span className="text-slate-500 font-medium">
                  {historyCount} archivé{historyCount > 1 ? 's' : ''}
                </span>
              </>
            )}
          </p>
        </div>
        <span className="text-[10.5px] font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200 self-start sm:self-auto">
          Loyer mensuel attendu : <strong>{formatFCFA(expectedAmount)}</strong>
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
        {/* Visual Donut / Progress Gauge réduit de moitié */}
        <div className="sm:col-span-5 relative py-1 flex items-center justify-center">
          {/* SVG Donut Ring compact */}
          <svg className="w-28 h-28 sm:w-32 sm:h-32 transform -rotate-90" viewBox="0 0 100 100">
            {/* Background track */}
            <circle
              cx="50"
              cy="50"
              r="40"
              stroke="#f1f5f9"
              strokeWidth="10"
              fill="transparent"
            />
            {/* Overdue segment (Rose) */}
            <circle
              cx="50"
              cy="50"
              r="40"
              stroke="#f43f5e"
              strokeWidth="10"
              strokeDasharray={`${breakdown.overduePct * 2.51} 251`}
              strokeDashoffset="0"
              fill="transparent"
              strokeLinecap="round"
              className="transition-all duration-700"
            />
            {/* Partial segment (Amber) */}
            <circle
              cx="50"
              cy="50"
              r="40"
              stroke="#f59e0b"
              strokeWidth="10"
              strokeDasharray={`${breakdown.partialPct * 2.51} 251`}
              strokeDashoffset={`${-breakdown.overduePct * 2.51}`}
              fill="transparent"
              strokeLinecap="round"
              className="transition-all duration-700"
            />
            {/* Paid segment (Emerald) */}
            <circle
              cx="50"
              cy="50"
              r="40"
              stroke="#10b981"
              strokeWidth="10"
              strokeDasharray={`${breakdown.paidPct * 2.51} 251`}
              strokeDashoffset={`${-(breakdown.overduePct + breakdown.partialPct) * 2.51}`}
              fill="transparent"
              strokeLinecap="round"
              className="transition-all duration-700"
            />
          </svg>

          {/* Inner Center Label compact */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
            <span className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight leading-none">
              {breakdown.paidPct}%
            </span>
            <span className="text-[9px] font-black text-emerald-600 uppercase tracking-wider mt-0.5">
              Recouvré
            </span>
            <span className="text-[8.5px] text-slate-500 mt-0.5">
              {breakdown.paidCount}/{activeCount} baux actifs
            </span>
          </div>
        </div>

        {/* Breakdown Rows compacts */}
        <div className="sm:col-span-7 space-y-2">
          {/* Payés */}
          <div className="p-2.5 rounded-xl bg-emerald-50/70 border border-emerald-200/60 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-sm shrink-0" />
              <div>
                <span className="text-xs font-bold text-slate-800 block leading-tight">
                  Loyers Soldés ({breakdown.paidCount})
                </span>
                <span className="text-[9.5px] text-emerald-700 font-semibold block">
                  Quittances émises • Baux actifs
                </span>
              </div>
            </div>
            <div className="text-right">
              <span className="text-xs font-black text-slate-900 block leading-tight">
                {formatFCFA(breakdown.paidAmount)}
              </span>
              <span className="text-[9.5px] font-bold text-slate-500">
                {breakdown.paidPct}%
              </span>
            </div>
          </div>

          {/* Partiels */}
          <div className="p-2.5 rounded-xl bg-amber-50/70 border border-amber-200/60 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500 shadow-sm shrink-0" />
              <div>
                <span className="text-xs font-bold text-slate-800 block leading-tight">
                  Paiements Partiels ({breakdown.partialCount})
                </span>
                <span className="text-[9.5px] text-amber-700 font-semibold block">
                  Acomptes reçus
                </span>
              </div>
            </div>
            <div className="text-right">
              <span className="text-xs font-black text-slate-900 block leading-tight">
                {formatFCFA(breakdown.partialAmount)}
              </span>
              <span className="text-[9.5px] font-bold text-slate-500">
                {breakdown.partialPct}%
              </span>
            </div>
          </div>

          {/* En Retard */}
          <div className="p-2.5 rounded-xl bg-rose-50/70 border border-rose-200/60 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500 shadow-sm shrink-0" />
              <div>
                <span className="text-xs font-bold text-slate-800 block leading-tight">
                  Impayés / En Retard ({breakdown.overdueCount})
                </span>
                <span className="text-[9.5px] text-rose-700 font-semibold block">
                  Relances prêtes
                </span>
              </div>
            </div>
            <div className="text-right">
              <span className="text-xs font-black text-rose-600 block leading-tight">
                {formatFCFA(breakdown.overdueAmount)}
              </span>
              <span className="text-[9.5px] font-bold text-rose-600">
                {breakdown.overduePct}%
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
