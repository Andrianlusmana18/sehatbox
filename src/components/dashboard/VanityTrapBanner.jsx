import React from 'react';
import { AlertTriangle, Download, Instagram } from 'lucide-react';
import { formatNumberId, formatPercent } from '../../utils/formatters.js';

export default function VanityTrapBanner({ summary }) {
  const { latest, igGrowth6MoPct, downloadsGrowth6MoPct, subscribers6MoPct } =
    summary;

  return (
    <section
      aria-label="Peringatan Vanity Metrics Trap"
      className="flex flex-col gap-3 rounded-xl border border-rose-200 bg-rose-50/85 px-4 py-3.5 text-rose-950 lg:flex-row lg:items-center lg:justify-between"
    >
      <div className="flex items-start gap-3">
        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-rose-100 text-rose-700">
          <AlertTriangle className="h-4 w-4" />
        </div>
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-full border border-rose-300 bg-rose-600 px-2.5 py-0.5 text-[11px] font-semibold text-white">
              Vanity Metrics — Tidak Berkorelasi dengan Arus Kas
            </span>
            <span className="text-xs font-medium text-rose-800">
              Snapshot Desember 2026
            </span>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-rose-900">
            Meski unduhan naik{' '}
            <strong className="tabular-nums">
              +{formatPercent(downloadsGrowth6MoPct, 1)}
            </strong>{' '}
            dan followers naik{' '}
            <strong className="tabular-nums">
              +{formatPercent(igGrowth6MoPct, 1)}
            </strong>{' '}
            sejak Juli, pelanggan aktif berbayar justru menyusut{' '}
            <strong className="tabular-nums">
              {formatPercent(subscribers6MoPct, 1)}
            </strong>{' '}
            dan defisit kas membengkak hingga{' '}
            <strong className="tabular-nums">-Rp 375.000.000</strong>.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2.5 shrink-0">
        <div className="flex items-center gap-2 rounded-lg border border-rose-200 bg-white px-3 py-2">
          <Instagram className="h-4 w-4 text-rose-600" />
          <div>
            <p className="text-[10px] font-semibold tracking-wide text-slate-500 uppercase">
              Pengikut IG
            </p>
            <p className="tabular-nums text-sm font-bold text-slate-900">
              {formatNumberId(latest.igFollowers)}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-rose-200 bg-white px-3 py-2">
          <Download className="h-4 w-4 text-rose-600" />
          <div>
            <p className="text-[10px] font-semibold tracking-wide text-slate-500 uppercase">
              Total Unduhan
            </p>
            <p className="tabular-nums text-sm font-bold text-slate-900">
              {formatNumberId(latest.appDownloads)}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
