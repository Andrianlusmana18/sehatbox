import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  RotateCcw,
  SlidersHorizontal,
  TrendingUp,
} from 'lucide-react';
import {
  formatDecimalId,
  formatNumberId,
  formatPercent,
  formatRupiah,
} from '../../utils/formatters.js';
import { simulateSehatBoxKpi } from '../../utils/sehatboxAnalytics.js';

const PRESETS = [
  { label: 'Aktual Des 2026', activationRate: 5.2, otifRate: 75 },
  { label: 'Target Pemulihan', activationRate: 10.0, otifRate: 92 },
  { label: 'Target Ideal SMART', activationRate: 12.0, otifRate: 97 },
];

export default function KpiSimulator({ summary, meta }) {
  const [activationRate, setActivationRate] = useState(5.2);
  const [otifRate, setOtifRate] = useState(75);

  const sim = useMemo(
    () => simulateSehatBoxKpi({ activationRate, otifRate }, summary, meta),
    [activationRate, otifRate, summary, meta]
  );

  const isBaseline = activationRate === 5.2 && otifRate === 75;
  const maxBar = Math.max(sim.projectedMrr, sim.projectedOperatingCost, 1);
  const mrrBarPct = Math.round((sim.projectedMrr / maxBar) * 100);
  const costBarPct = Math.round((sim.projectedOperatingCost / maxBar) * 100);

  return (
    <section
      aria-label="Simulator Perbaikan KPI Interactive What-If"
      className="rounded-xl border border-slate-200 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
    >
      <div className="flex flex-col gap-3 border-b border-slate-200 pb-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-emerald-600" />
            <h2 className="text-sm font-semibold text-slate-900 sm:text-base">
              Simulator Perbaikan KPI (Interactive &ldquo;What-If&rdquo; Panel)
            </h2>
          </div>
          <p className="mt-0.5 text-xs text-slate-500">
            Uji dampak perbaikan 2 <strong>Leading Indicators</strong> (Aktivasi 7-Hari &amp;
            OTIF) terhadap proyeksi 3 bulan ke depan pada <strong>NSM, MRR, dan Net Cash Flow</strong>.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {PRESETS.map((preset) => {
            const active =
              activationRate === preset.activationRate &&
              otifRate === preset.otifRate;
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => {
                  setActivationRate(preset.activationRate);
                  setOtifRate(preset.otifRate);
                }}
                className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                  active
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
          {!isBaseline && (
            <button
              type="button"
              onClick={() => {
                setActivationRate(5.2);
                setOtifRate(75);
              }}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-100"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: 2 Interactive Sliders */}
        <div className="space-y-5 lg:col-span-5">
          {/* Slider 1: 7-Day Activation Rate */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="slider-activation"
                className="text-xs font-semibold text-slate-800 sm:text-sm"
              >
                1. 7-Day Activation Rate
              </label>
              <span className="tabular-nums rounded-md border border-emerald-200 bg-white px-2.5 py-0.5 text-sm font-bold text-emerald-700">
                {formatPercent(activationRate, 1)}
              </span>
            </div>
            <p className="mt-1 text-[11px] text-slate-500">
              Aktual Des 2026: <strong>5,2%</strong> · Target SMART: <strong>≥ 12,0%</strong>
            </p>
            <input
              id="slider-activation"
              type="range"
              min="5.2"
              max="15.0"
              step="0.1"
              value={activationRate}
              onChange={(e) => setActivationRate(Number(e.target.value))}
              className="sehatbox-slider mt-3 w-full cursor-pointer"
            />
            <div className="mt-1 flex justify-between text-[10px] font-medium text-slate-400 tabular-nums">
              <span>5,2% (Aktual)</span>
              <span>10,0%</span>
              <span>15,0%</span>
            </div>
          </div>

          {/* Slider 2: OTIF */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="slider-otif"
                className="text-xs font-semibold text-slate-800 sm:text-sm"
              >
                2. On-Time Delivery / OTIF
              </label>
              <span className="tabular-nums rounded-md border border-emerald-200 bg-white px-2.5 py-0.5 text-sm font-bold text-emerald-700">
                {formatPercent(otifRate, 0)}
              </span>
            </div>
            <p className="mt-1 text-[11px] text-slate-500">
              Aktual Des 2026: <strong>75%</strong> · Target SMART: <strong>≥ 95%</strong>
            </p>
            <input
              id="slider-otif"
              type="range"
              min="75"
              max="98"
              step="1"
              value={otifRate}
              onChange={(e) => setOtifRate(Number(e.target.value))}
              className="sehatbox-slider mt-3 w-full cursor-pointer"
            />
            <div className="mt-2 flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-[11px]">
              <span className="text-slate-600">Dampak ke Monthly Churn Rate:</span>
              <strong
                className={`tabular-nums ${
                  sim.projectedChurn < 5 ? 'text-emerald-700' : 'text-rose-700'
                }`}
              >
                {formatPercent(sim.projectedChurn, 1)} / bln
              </strong>
            </div>
          </div>
        </div>

        {/* Right: Real-Time Projected Outputs */}
        <div className="flex flex-col justify-between space-y-4 lg:col-span-7">
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
            {/* Projected Subscribers */}
            <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-4">
              <p className="text-[11px] font-semibold tracking-wide text-slate-500 uppercase">
                Proyeksi Active Subscribers
              </p>
              <p className="mt-2 tabular-nums text-xl font-bold text-slate-900">
                {formatNumberId(sim.projectedSubscribers)}
              </p>
              <p
                className={`mt-1 tabular-nums text-xs font-semibold ${
                  sim.deltaSubscribers > 0 ? 'text-emerald-700' : 'text-slate-500'
                }`}
              >
                {sim.deltaSubscribers >= 0 ? '+' : ''}
                {formatNumberId(sim.deltaSubscribers)} vs aktual (1.850)
              </p>
            </div>

            {/* Projected MRR */}
            <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-4">
              <p className="text-[11px] font-semibold tracking-wide text-slate-500 uppercase">
                Proyeksi MRR
              </p>
              <p className="mt-2 tabular-nums text-xl font-bold text-slate-900">
                {formatRupiah(sim.projectedMrr)}
              </p>
              <p
                className={`mt-1 tabular-nums text-xs font-semibold ${
                  sim.deltaMrr > 0 ? 'text-emerald-700' : 'text-slate-500'
                }`}
              >
                {sim.deltaMrr >= 0 ? '+' : ''}
                {formatRupiah(sim.deltaMrr)} vs aktual
              </p>
            </div>

            {/* Projected Net Cash Flow */}
            <div
              className={`rounded-xl border p-4 transition-colors ${
                sim.isSurplus
                  ? 'border-emerald-300 bg-emerald-50/85'
                  : 'border-rose-300 bg-rose-50/80'
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <p
                  className={`text-[11px] font-semibold tracking-wide uppercase ${
                    sim.isSurplus ? 'text-emerald-800' : 'text-rose-800'
                  }`}
                >
                  Proyeksi Net Cash Flow
                </p>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                    sim.isSurplus
                      ? 'bg-emerald-600 text-white'
                      : 'bg-rose-600 text-white'
                  }`}
                >
                  {sim.isSurplus ? 'SURPLUS' : 'DEFISIT'}
                </span>
              </div>
              <p
                className={`mt-2 tabular-nums text-xl font-bold ${
                  sim.isSurplus ? 'text-emerald-900' : 'text-rose-800'
                }`}
              >
                {formatRupiah(sim.projectedNetCashFlow)}
              </p>
              <p
                className={`mt-1 tabular-nums text-xs font-semibold ${
                  sim.deltaCashFlow > 0
                    ? 'text-emerald-700'
                    : sim.isSurplus
                      ? 'text-emerald-700'
                      : 'text-rose-700'
                }`}
              >
                {sim.deltaCashFlow >= 0 ? '+' : ''}
                {formatRupiah(sim.deltaCashFlow)} vs Des
              </p>
            </div>
          </div>

          {/* Revenue vs Cost Comparison Bar */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-slate-800">
                Perbandingan MRR vs Biaya Operasional &amp; Iklan (Simulasi 3 Bulan)
              </span>
              <span className="tabular-nums font-medium text-slate-600">
                CLV:CAC Proyeksi:{' '}
                <strong
                  className={
                    sim.projectedClvCac >= 3 ? 'text-emerald-700' : 'text-amber-700'
                  }
                >
                  {formatDecimalId(sim.projectedClvCac, 2)} : 1
                </strong>{' '}
                (Titik impas: ~{formatNumberId(summary.breakEvenSubscribers)} pelanggan)
              </span>
            </div>

            <div className="space-y-2.5 text-xs">
              <div>
                <div className="mb-1 flex justify-between tabular-nums">
                  <span className="font-medium text-slate-700">
                    Pendapatan Berulang (MRR)
                  </span>
                  <strong className="text-emerald-700">
                    {formatRupiah(sim.projectedMrr)}
                  </strong>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200/70">
                  <div
                    className="h-full rounded-full bg-emerald-600 transition-all duration-200"
                    style={{ width: `${mrrBarPct}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="mb-1 flex justify-between tabular-nums">
                  <span className="font-medium text-slate-700">
                    Total Biaya Dapur, Kurir &amp; Iklan
                  </span>
                  <strong className="text-slate-900">
                    {formatRupiah(sim.projectedOperatingCost)}
                  </strong>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200/70">
                  <div
                    className="h-full rounded-full bg-slate-600 transition-all duration-200"
                    style={{ width: `${costBarPct}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="mt-3 flex items-center gap-2 border-t border-slate-200/80 pt-2.5 text-xs text-slate-600">
              {sim.isSurplus ? (
                <>
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                  <span className="font-medium text-emerald-800">
                    Skenario Surplus Tercapai! Kombinasi Activation Rate{' '}
                    {formatPercent(activationRate, 1)} &amp; OTIF {formatPercent(otifRate, 0)}{' '}
                    mendorong jumlah pelanggan melampaui titik impas kas.
                  </span>
                </>
              ) : (
                <>
                  <TrendingUp className="h-4 w-4 shrink-0 text-amber-600" />
                  <span>
                    Geser kedua slider mendekati target ideal (Activation{' '}
                    <strong>≥ 12%</strong> &amp; OTIF <strong>≥ 95%</strong>) untuk melihat
                    arus kas berubah dari defisit menjadi surplus.
                  </span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
