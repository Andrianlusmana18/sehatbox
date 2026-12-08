import React, { useMemo, useState } from 'react';
import { CheckCircle2, FileSpreadsheet, Printer } from 'lucide-react';

const ROLE_FILTERS = [
  { key: 'all', label: 'Semua' },
  { key: 'vanity', label: 'Vanity Metric' },
  { key: 'nsm', label: 'North Star Metric' },
  { key: 'leading', label: 'Leading Indicator' },
  { key: 'lagging', label: 'Lagging Indicator' },
];

const ROLE_BADGE_STYLES = {
  vanity: 'border-rose-200 bg-rose-50 text-rose-700',
  nsm: 'border-emerald-200 bg-emerald-50 text-emerald-800',
  leading: 'border-teal-200 bg-teal-50 text-teal-800',
  lagging: 'border-slate-200 bg-slate-100 text-slate-800',
};

const STATUS_DOT_STYLES = {
  vanity: 'bg-rose-500',
  warning: 'bg-amber-500',
  danger: 'bg-rose-600',
};

export default function KpiTableTab({ kpiRows, periodRange, snapshotMonth }) {
  const [roleFilter, setRoleFilter] = useState('all');

  const visibleRows = useMemo(
    () =>
      roleFilter === 'all'
        ? kpiRows
        : kpiRows.filter((row) => row.roleKey === roleFilter),
    [kpiRows, roleFilter]
  );

  return (
    <div className="space-y-5">
      {/* Header khusus Mode Cetak / PDF */}
      <div className="hidden border-b border-slate-300 pb-3 print:block">
        <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
          Laporan Audit KPI &amp; Analitika E-Bisnis 2 · Studi Kasus SehatBox
        </p>
        <h1 className="mt-1 text-xl font-bold text-slate-900">
          Tabel Indikator KPI Lengkap — SehatBox (Katering Sehat Berlangganan)
        </h1>
        <p className="mt-1 text-xs text-slate-600">
          Periode Evaluasi: {periodRange} · Snapshot Aktual: {snapshotMonth} · Total{' '}
          {visibleRows.length} Indikator
        </p>
      </div>

      {/* Header Layar + Tombol Print / Export PDF */}
      <section className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] print:hidden lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <FileSpreadsheet className="h-4 w-4 text-emerald-600" />
            <h2 className="text-base font-bold text-slate-900 sm:text-lg">
              Tabel Indikator KPI SehatBox (Siap Cetak / Laporan)
            </h2>
          </div>
          <p className="mt-1 text-xs text-slate-500 sm:text-sm">
            Katalog lengkap metrik Vanity, North Star Metric, Leading, dan Lagging beserta formula, kondisi aktual Desember 2026, serta target SMART.
          </p>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-700 sm:text-sm"
        >
          <Printer className="h-4 w-4" />
          <span>Print / Export PDF</span>
        </button>
      </section>

      {/* Filter Peran KPI (disembunyikan saat cetak) */}
      <div className="flex flex-wrap items-center gap-1.5 print:hidden">
        {ROLE_FILTERS.map((item) => {
          const active = roleFilter === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => setRoleFilter(item.key)}
              className={`rounded-lg border px-3 py-1 text-xs font-medium transition-colors ${
                active
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Tabel 7 Kolom Lengkap */}
      <section className="rounded-xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)] print:border-slate-300 print:shadow-none">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1060px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/90 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                <th className="w-12 px-4 py-3.5 text-center">No</th>
                <th className="w-48 px-4 py-3.5">Nama Indikator</th>
                <th className="w-40 px-4 py-3.5">Kategori / Peran</th>
                <th className="w-64 px-4 py-3.5">Formula Perhitungan</th>
                <th className="w-52 px-4 py-3.5">Kondisi Aktual SehatBox (Simulasi)</th>
                <th className="w-52 px-4 py-3.5">Target Ideal (SMART)</th>
                <th className="px-4 py-3.5">Status / Tindakan Strategis</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {visibleRows.map((row) => (
                <tr key={row.no} className="align-top hover:bg-slate-50/60">
                  <td className="tabular-nums px-4 py-3.5 text-center font-semibold text-slate-500">
                    {row.no}
                  </td>

                  <td className="px-4 py-3.5 font-semibold text-slate-900">
                    {row.namaIndikator}
                  </td>

                  <td className="px-4 py-3.5">
                    <span
                      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap ${
                        ROLE_BADGE_STYLES[row.roleKey] || ROLE_BADGE_STYLES.lagging
                      }`}
                    >
                      {row.kategoriPeran}
                    </span>
                  </td>

                  <td className="px-4 py-3.5">
                    <code className="block rounded-md border border-slate-200/80 bg-slate-50 px-2.5 py-1.5 font-mono text-[11px] leading-relaxed text-slate-700">
                      {row.formula}
                    </code>
                  </td>

                  <td className="tabular-nums px-4 py-3.5 text-xs font-semibold leading-relaxed text-slate-900">
                    {row.kondisiAktual}
                  </td>

                  <td className="px-4 py-3.5 text-xs font-medium leading-relaxed text-emerald-900">
                    {row.targetSmart}
                  </td>

                  <td className="px-4 py-3.5 text-xs leading-relaxed text-slate-700">
                    <div className="flex items-start gap-2">
                      <span
                        className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                          STATUS_DOT_STYLES[row.statusKey] || 'bg-slate-400'
                        }`}
                      />
                      <span>{row.statusTindakan}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col gap-2 border-t border-slate-200 bg-slate-50/60 px-5 py-3 text-xs text-slate-600 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            <span>
              Seluruh nilai aktual disinkronkan dari simulasi data {periodRange} (Snapshot{' '}
              <strong>{snapshotMonth}</strong>).
            </span>
          </div>
          <span className="tabular-nums font-medium text-slate-500">
            Menampilkan {visibleRows.length} dari {kpiRows.length} indikator
          </span>
        </div>
      </section>
    </div>
  );
}
