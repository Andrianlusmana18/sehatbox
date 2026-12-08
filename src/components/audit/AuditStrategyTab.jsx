import React from 'react';
import {
  AlertCircle,
  ArrowRight,
  Compass,
  Link2,
  ShieldAlert,
  Sparkles,
  Target,
} from 'lucide-react';
import { SEHATBOX_AUDIT_CONTENT } from '../../data/sehatboxData.js';

export default function AuditStrategyTab() {
  const {
    scenarioSummary,
    rootCause,
    vanityMetrics,
    northStarMetric,
    indicatorPairs,
  } = SEHATBOX_AUDIT_CONTENT;

  return (
    <div className="space-y-6">
      {/* Header & Diagnosis Ringkas */}
      <section
        aria-label="Ringkasan Audit Studi Kasus SehatBox"
        className="rounded-xl border border-slate-200 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
      >
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                <ShieldAlert className="h-3.5 w-3.5" />
                Jawaban Terstruktur Kasus Bab 1
              </span>
              <span className="text-xs font-medium text-slate-500">
                SehatBox · Aplikasi Langganan Katering Sehat
              </span>
            </div>

            <h2 className="mt-2 text-lg font-bold tracking-tight text-slate-900">
              Audit KPI &amp; Strategi Pemulihan Arus Kas SehatBox
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              {scenarioSummary}
            </p>
          </div>

          <div className="shrink-0 rounded-xl border border-rose-200 bg-rose-50/70 p-4 lg:max-w-sm">
            <p className="text-[11px] font-bold tracking-wider text-rose-800 uppercase">
              Diagnosis Utama
            </p>
            <p className="mt-1 text-xs leading-relaxed text-rose-950">
              {rootCause}
            </p>
          </div>
        </div>
      </section>

      {/* Bagian 1: Identifikasi 2 Vanity Metrics */}
      <section aria-label="Identifikasi Dua Vanity Metrics">
        <div className="mb-3 flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-rose-600 text-xs font-bold text-white">
            1
          </span>
          <h3 className="text-sm font-bold text-slate-900 sm:text-base">
            Identifikasi 2 Vanity Metrics pada Kasus SehatBox
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {vanityMetrics.map((item) => (
            <article
              key={item.id}
              className="rounded-xl border border-rose-200 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="inline-block rounded-full border border-rose-200 bg-rose-50 px-2.5 py-0.5 text-[11px] font-semibold text-rose-700">
                    {item.tag}
                  </span>
                  <h4 className="mt-2 text-base font-bold text-slate-900">
                    {item.title}
                  </h4>
                </div>
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-rose-50 text-rose-600">
                  <AlertCircle className="h-5 w-5" />
                </div>
              </div>

              <p className="mt-2.5 text-xs leading-relaxed text-slate-700 sm:text-sm">
                {item.explanation}
              </p>

              <div className="mt-3 rounded-lg border border-rose-100 bg-rose-50/55 px-3 py-2 text-xs text-rose-900">
                <strong>Dampak Negatif:</strong> {item.businessImpact}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Bagian 2: Usulan 1 North Star Metric */}
      <section aria-label="Usulan North Star Metric SehatBox">
        <div className="mb-3 flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-600 text-xs font-bold text-white">
            2
          </span>
          <h3 className="text-sm font-bold text-slate-900 sm:text-base">
            Usulan 1 North Star Metric (NSM) yang Tepat
          </h3>
        </div>

        <article className="rounded-xl border border-emerald-200 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          <div className="flex flex-col gap-4 border-b border-emerald-100 pb-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white">
                <Compass className="h-5 w-5" />
              </div>
              <div>
                <p className="text-base font-bold text-emerald-950 sm:text-lg">
                  {northStarMetric.title}
                </p>
                <p className="text-xs font-medium text-emerald-700">
                  {northStarMetric.altLabel}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <span className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700">
                Aktual: {northStarMetric.currentValue}
              </span>
              <span className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800">
                Target: {northStarMetric.targetValue}
              </span>
            </div>
          </div>

          <p className="mt-4 text-xs leading-relaxed text-slate-700 sm:text-sm">
            {northStarMetric.rationale}
          </p>

          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
            {northStarMetric.pillars.map((pillar) => (
              <div
                key={pillar.team}
                className="rounded-lg border border-emerald-100 bg-emerald-50/45 p-3.5"
              >
                <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-900">
                  <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
                  <span>{pillar.team}</span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-700">
                  {pillar.focus}
                </p>
              </div>
            ))}
          </div>
        </article>
      </section>

      {/* Bagian 3: Keterhubungan 2 Leading Indicators & 2 Lagging Indicators */}
      <section aria-label="Keterhubungan Leading dan Lagging Indicators">
        <div className="mb-3 flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-teal-700 text-xs font-bold text-white">
            3
          </span>
          <h3 className="text-sm font-bold text-slate-900 sm:text-base">
            Keterhubungan 2 Leading Indicators &amp; 2 Lagging Indicators
          </h3>
        </div>

        <div className="space-y-4">
          {indicatorPairs.map((pair) => (
            <article
              key={pair.id}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
            >
              <div className="mb-4 flex items-center gap-2">
                <Link2 className="h-4 w-4 text-emerald-600" />
                <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-800">
                  {pair.badge}
                </span>
              </div>

              <div className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-11">
                {/* Leading Card */}
                <div className="rounded-xl border border-teal-200 bg-teal-50/45 p-4 lg:col-span-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-bold tracking-wide text-teal-800 uppercase">
                      Leading Indicator (Pemicu Awal)
                    </span>
                    <span className="rounded bg-white px-2 py-0.5 text-[11px] font-semibold text-teal-800 ring-1 ring-teal-200">
                      Target: {pair.leading.target}
                    </span>
                  </div>
                  <h4 className="mt-1.5 text-sm font-bold text-slate-900 sm:text-base">
                    {pair.leading.title}
                  </h4>
                  <p className="mt-1 text-xs font-semibold text-rose-700">
                    Aktual: {pair.leading.actual}
                  </p>
                  <p className="mt-2 font-mono text-[11px] text-slate-600">
                    {pair.leading.formula}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-700">
                    {pair.leading.description}
                  </p>
                </div>

                {/* Connector */}
                <div className="flex items-center justify-center lg:col-span-1">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-emerald-700">
                    <ArrowRight className="h-4 w-4 rotate-90 lg:rotate-0" />
                  </div>
                </div>

                {/* Lagging Card */}
                <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 lg:col-span-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-bold tracking-wide text-slate-600 uppercase">
                      Lagging Indicator (Hasil Akhir)
                    </span>
                    <span className="rounded bg-white px-2 py-0.5 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-200">
                      Target: {pair.lagging.target}
                    </span>
                  </div>
                  <h4 className="mt-1.5 text-sm font-bold text-slate-900 sm:text-base">
                    {pair.lagging.title}
                  </h4>
                  <p className="mt-1 text-xs font-semibold text-rose-700">
                    Aktual: {pair.lagging.actual}
                  </p>
                  <p className="mt-2 font-mono text-[11px] text-slate-600">
                    {pair.lagging.formula}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-700">
                    {pair.lagging.description}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs leading-relaxed text-slate-700">
                <Target className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <p>
                  <strong className="text-slate-900">Penjelasan Keterhubungan:</strong>{' '}
                  {pair.causalExplanation}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
