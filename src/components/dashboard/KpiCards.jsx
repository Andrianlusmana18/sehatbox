import React from 'react';
import {
  AlertOctagon,
  TrendingDown,
  UserCheck,
  UserMinus,
  Wallet,
} from 'lucide-react';
import {
  formatNumberId,
  formatPercent,
  formatRupiah,
  formatSignedPercent,
} from '../../utils/formatters.js';

export default function KpiCards({ summary, meta }) {
  const {
    latest,
    subscribersMomPct,
    mrrMomPct,
    deficitGrowthMomPct,
    churnMomDiffPts,
    targetCompletionPct,
  } = summary;

  const cards = [
    {
      id: 'nsm',
      label: 'North Star Metric (Active Subscribers)',
      value: `${formatNumberId(latest.activeSubscribers)} pelanggan`,
      badge: {
        text: `${formatSignedPercent(subscribersMomPct, 1)} MoM`,
        style: 'border-amber-200 bg-amber-50 text-amber-800',
      },
      subtext: `Target: ${formatNumberId(meta.targetSubscribers)} pelanggan (${formatPercent(
        targetCompletionPct,
        1
      )} tercapai)`,
      progressPct: Math.min(100, Math.round(targetCompletionPct)),
      footer: 'Satu-satunya penggerak langsung MRR & arus kas sehat',
      icon: UserCheck,
      iconStyle: 'bg-emerald-50 text-emerald-600',
      borderClass: 'border-emerald-200/90',
    },
    {
      id: 'mrr',
      label: 'Monthly Recurring Revenue (MRR)',
      value: formatRupiah(latest.mrr),
      badge: {
        text: `${formatSignedPercent(mrrMomPct, 1)} MoM`,
        style: 'border-amber-200 bg-amber-50 text-amber-800',
      },
      subtext: 'Asumsi paket rata-rata Rp 500.000 / pelanggan / bln',
      footer: `Biaya Ops & Iklan Des: ${formatRupiah(latest.operatingCost)}`,
      icon: Wallet,
      iconStyle: 'bg-teal-50 text-teal-600',
      borderClass: 'border-slate-200',
    },
    {
      id: 'cashflow',
      label: 'Net Cash Flow (Arus Kas Bersih)',
      value: formatRupiah(latest.netCashFlow),
      badge: {
        text: 'Status: Kritis',
        style: 'border-rose-200 bg-rose-50 text-rose-700',
      },
      subtext: `Defisit meningkat ${formatPercent(deficitGrowthMomPct, 1)} MoM`,
      footer: `Membengkak ${summary.deficitMultiple.toFixed(2).replace('.', ',')}x dibanding Juli 2026`,
      icon: AlertOctagon,
      iconStyle: 'bg-rose-50 text-rose-600',
      borderClass: 'border-rose-200',
      valueColor: 'text-rose-700',
    },
    {
      id: 'churn',
      label: 'Monthly Churn Rate',
      value: formatPercent(latest.churnRate, 1),
      badge: {
        text: `+${formatPercent(churnMomDiffPts, 1)} MoM`,
        style: 'border-rose-200 bg-rose-50 text-rose-700',
      },
      subtext: `Target Ideal: < ${formatPercent(meta.targetChurnRate, 0)} · OTIF Des hanya ${formatPercent(
        latest.otifRate,
        0
      )}`,
      footer: `Rata-rata masa langganan hanya ${summary.avgLifetimeMonths
        .toFixed(1)
        .replace('.', ',')} bulan`,
      icon: UserMinus,
      iconStyle: 'bg-orange-50 text-orange-600',
      borderClass: 'border-slate-200',
    },
  ];

  return (
    <section
      aria-label="Actionable KPI Scorecards SehatBox"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
    >
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <article
            key={card.id}
            className={`flex flex-col justify-between rounded-xl border ${card.borderClass} bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]`}
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <span className="text-[11px] font-semibold tracking-wide text-slate-500 uppercase">
                  {card.label}
                </span>
                <div
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${card.iconStyle}`}
                >
                  <Icon className="h-4 w-4" />
                </div>
              </div>

              <div className="mt-2.5 flex flex-wrap items-baseline gap-2">
                <p
                  className={`tabular-nums text-xl font-bold tracking-tight sm:text-2xl ${
                    card.valueColor || 'text-slate-900'
                  }`}
                >
                  {card.value}
                </p>
                <span
                  className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-semibold tabular-nums ${card.badge.style}`}
                >
                  {card.id === 'nsm' || card.id === 'mrr' ? (
                    <TrendingDown className="h-3 w-3" />
                  ) : null}
                  {card.badge.text}
                </span>
              </div>

              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                {card.subtext}
              </p>

              {typeof card.progressPct === 'number' && (
                <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-emerald-600"
                    style={{ width: `${card.progressPct}%` }}
                  />
                </div>
              )}
            </div>

            <div className="mt-3 border-t border-slate-100 pt-2.5">
              <p className="tabular-nums text-[11px] font-medium text-slate-500">
                {card.footer}
              </p>
            </div>
          </article>
        );
      })}
    </section>
  );
}
