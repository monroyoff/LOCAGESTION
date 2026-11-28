'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowDownLeft,
  Wrench,
  Building,
  PiggyBank,
  ChevronRight,
} from 'lucide-react';
import { DashboardKPIs } from '@/lib/types';
import { formatFCFA } from '@/lib/money/format';

interface StatCardsProps {
  kpis: DashboardKPIs;
  onCardClick?: (cardId: string) => void;
}

export function StatCards({ kpis, onCardClick }: StatCardsProps) {
  const router = useRouter();

  const cards = [
    {
      id: 'collected',
      title: 'Loyers Encaissés',
      amount: kpis.collectedRent.amount,
      variation: kpis.collectedRent.variationPct,
      icon: ArrowDownLeft,
      color: 'bg-emerald-500',
      bgColor: 'bg-emerald-50',
      borderColor: 'border-emerald-200',
      href: '/payments?status=paye',
    },
    {
      id: 'expenses',
      title: 'Dépenses & Travaux',
      amount: kpis.totalExpenses.amount,
      variation: kpis.totalExpenses.variationPct,
      icon: Wrench,
      color: 'bg-amber-500',
      bgColor: 'bg-amber-50',
      borderColor: 'border-amber-200',
      href: '/incidents',
    },
    {
      id: 'average',
      title: 'Loyer Moyen / Lot',
      amount: kpis.averageRent.amount,
      variation: kpis.averageRent.variationPct,
      icon: Building,
      color: 'bg-blue-500',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      href: '/properties',
    },
    {
      id: 'net_income',
      title: 'Résultat Net',
      amount: kpis.netIncome.amount,
      variation: kpis.netIncome.variationPct,
      icon: PiggyBank,
      color: 'bg-slate-500',
      bgColor: 'bg-slate-50',
      borderColor: 'border-slate-200',
      href: '/payments',
    },
  ];

  const handleCardClick = (card: (typeof cards)[0]) => {
    if (onCardClick) {
      onCardClick(card.id);
    } else {
      router.push(card.href);
    }
  };

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3">
      {cards.map((card) => {
        const Icon = card.icon;
        const isPositive = card.variation >= 0;

        return (
          <button
            key={card.id}
            type="button"
            onClick={() => handleCardClick(card)}
            className={`relative p-2.5 sm:p-3.5 rounded-2xl border transition-all text-left flex items-center group cursor-pointer hover:shadow-sm hover:-translate-y-0.5 active:scale-[0.98] ${card.bgColor} ${card.borderColor}`}
          >
            <div className="flex items-center gap-2 sm:gap-2.5 min-w-0 w-full pr-4 sm:pr-6">
              <div
                className={`w-7 h-7 sm:w-8 sm:h-8 rounded-xl ${card.color} text-white flex items-center justify-center shrink-0 shadow-sm`}
              >
                <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.2]" />
              </div>
              <div className="min-w-0 flex-1">
                <span className="text-[10px] sm:text-[11px] font-bold text-slate-700 block leading-tight">
                  {card.title}
                </span>
                <div className="flex items-baseline gap-1 mt-0.5 flex-wrap">
                  <span className="text-xs sm:text-sm md:text-base font-black text-slate-900 leading-tight whitespace-nowrap">
                    {formatFCFA(card.amount)}
                  </span>
                  <span className="text-[9px] sm:text-[10px] font-bold text-slate-400 shrink-0">
                    ({isPositive ? '+' : ''}{card.variation}%)
                  </span>
                </div>
              </div>
            </div>

            <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-700 group-hover:translate-x-0.5 transition-all shrink-0 absolute right-2 top-1/2 -translate-y-1/2" />
          </button>
        );
      })}
    </div>
  );
}
