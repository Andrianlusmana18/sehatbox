import React, { useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  LabelList,
  Line,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Filter, TrendingDown } from 'lucide-react';
import {
  formatCompactNumber,
  formatCompactRupiah,
  formatNumberId,
  formatPercent,
  formatRupiah,
} from '../../utils/formatters.js';

const PERIOD_OPTIONS = [
  { key: 'all', label: '6 Bln (Jul–Des)' },
  { key: 'Q4', label: 'Q4 (Okt–Des)' },
  { key: 'Q3', label: 'Q3 (Jul–Sep)' },
];

const METRIC_OPTIONS = [
  { key: 'netCashFlow', label: 'Net Cash Flow' },
  { key: 'activeSubscribers', label: 'Active Subscribers' },
  { key: 'churnRate', label: 'Churn Rate' },
];

const FUNNEL_COLORS = ['#94A3B8', '#CBD5E1', '#F59E0B', '#0D9488', '#059669'];

function IllusionTooltip({ active, payload }) {
  if (!active || !payload || payload.length === 0) return null;
  const row = payload[0].payload;

  return (
    <div className="rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-xs shadow-sm">
      <p className="font-bold text-slate-900">{row.monthLabel}</p>
      <div className="mt-1.5 space-y-1 tabular-nums">
        <p className="flex items-center justify-between gap-4 text-slate-600">
          <span>Akumulasi Unduhan (Vanity):</span>
          <strong className="text-slate-900">{formatNumberId(row.appDownloads)}</strong>
        </p>
        <p className="flex items-center justify-between gap-4 text-slate-600">
          <span>Followers IG:</span>
          <strong className="text-slate-800">{formatNumberId(row.igFollowers)}</strong>
        </p>
        <div className="my-1 border-t border-slate-100" />
        <p className="flex items-center justify-between gap-4 text-emerald-700">
          <span>Active Subscribers (NSM):</span>
          <strong>{formatNumberId(row.activeSubscribers)}</strong>
        </p>
        <p className="flex items-center justify-between gap-4 text-rose-700">
          <span>Net Cash Flow:</span>
          <strong>{formatRupiah(row.netCashFlow)}</strong>
        </p>
        <p className="flex items-center justify-between gap-4 text-orange-700">
          <span>Monthly Churn Rate:</span>
          <strong>{formatPercent(row.churnRate, 1)}</strong>
        </p>
      </div>
    </div>
  );
}

function FunnelTooltip({ active, payload }) {
  if (!active || !payload || payload.length === 0) return null;
  const stage = payload[0].payload;

  return (
    <div className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-xs shadow-sm">
      <p className="font-bold text-slate-900">
        {stage.stepNumber}. {stage.stage}
      </p>
      <p className="mt-1 tabular-nums text-sm font-bold text-emerald-700">
        {formatNumberId(stage.count)} pengguna
      </p>
      {stage.stepNumber > 1 && (
        <div className="mt-1 space-y-0.5 tabular-nums text-slate-600">
          <p>
            Lolos dari tahap sebelumnya:{' '}
            <strong className="text-slate-900">
              {formatPercent(stage.stepConversionPct, 1)}
            </strong>
          </p>
          <p className="text-rose-700">
            Drop-off: <strong>-{formatPercent(stage.dropOffPct, 1)}</strong> (
            {formatNumberId(stage.dropOffCount)} hilang)
          </p>
        </div>
      )}
    </div>
  );
}

export default function AnalyticsCharts({ trends, funnel }) {
  const [period, setPeriod] = useState('all');
  const [rightMetric, setRightMetric] = useState('netCashFlow');

  const filteredTrends = useMemo(() => {
    if (period === 'all') return trends;
    return trends.filter((row) => row.quarter === period);
  }, [trends, period]);

  const rightAxisConfig = useMemo(() => {
    if (rightMetric === 'netCashFlow') {
      return {
        name: 'Net Cash Flow',
        formatter: formatCompactRupiah,
        domain: [-420_000_000, 50_000_000],
        width: 78,
        refY: 0,
      };
    }
    if (rightMetric === 'activeSubscribers') {
      return {
        name: 'Active Subscribers (NSM)',
        formatter: (v) => formatNumberId(v),
        domain: [1_700, 2_200],
        width: 58,
        refY: null,
      };
    }
    return {
      name: 'Monthly Churn Rate (%)',
      formatter: (v) => `${v}%`,
      domain: [0, 24],
      width: 48,
      refY: 5,
    };
  }, [rightMetric]);

  return (
    <section
      aria-label="Visualisasi Ilusi Pertumbuhan dan Conversion Funnel"
      className="grid grid-cols-1 gap-5 lg:grid-cols-12"
    >
      {/* Chart 1: Ilusi Pertumbuhan */}
      <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] lg:col-span-7">
        <div className="mb-3 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h2 className="text-sm font-semibold text-slate-900 sm:text-base">
              &ldquo;Ilusi Pertumbuhan&rdquo;: Unduhan Naik vs Kesehatan Bisnis Turun
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Perbandingan Akumulasi Unduhan (abu-abu putus-putus) melawan{' '}
              <strong className="text-rose-700">{rightAxisConfig.name}</strong> (merah)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5">
              {PERIOD_OPTIONS.map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setPeriod(opt.key)}
                  className={`rounded-md px-2 py-1 text-[11px] font-medium transition-colors ${
                    period === opt.key
                      ? 'bg-white text-emerald-700 shadow-xs ring-1 ring-slate-200'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <span className="inline-flex items-center gap-2 font-medium text-slate-600">
              <span className="inline-block w-5 border-t-2 border-dashed border-slate-500" />
              Akumulasi Unduhan (Kiri)
            </span>
            <span className="inline-flex items-center gap-2 font-medium text-rose-700">
              <span className="inline-block h-0.5 w-5 bg-rose-600" />
              {rightAxisConfig.name} (Kanan)
            </span>
          </div>

          <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5">
            {METRIC_OPTIONS.map((opt) => (
              <button
                key={opt.key}
                type="button"
                onClick={() => setRightMetric(opt.key)}
                className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors ${
                  rightMetric === opt.key
                    ? 'bg-white text-rose-700 shadow-xs ring-1 ring-slate-200'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart
              data={filteredTrends}
              margin={{ top: 10, right: 10, left: 4, bottom: 4 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#E2E8F0"
              />
              <XAxis
                dataKey="monthShort"
                tick={{ fontSize: 12, fill: '#475569', fontWeight: 500 }}
                axisLine={{ stroke: '#CBD5E1' }}
                tickLine={false}
              />
              <YAxis
                yAxisId="left"
                domain={[0, 100_000]}
                tickFormatter={formatCompactNumber}
                tick={{ fontSize: 11, fill: '#64748B' }}
                axisLine={false}
                tickLine={false}
                width={48}
              />
              <YAxis
                yAxisId="right"
                orientation="right"
                domain={rightAxisConfig.domain}
                tickFormatter={rightAxisConfig.formatter}
                tick={{ fontSize: 11, fill: '#BE123C' }}
                axisLine={false}
                tickLine={false}
                width={rightAxisConfig.width}
              />
              <Tooltip content={<IllusionTooltip />} />

              {rightAxisConfig.refY !== null && (
                <ReferenceLine
                  yAxisId="right"
                  y={rightAxisConfig.refY}
                  stroke="#059669"
                  strokeDasharray="4 4"
                  strokeOpacity={0.6}
                />
              )}

              <Line
                yAxisId="left"
                type="monotone"
                dataKey="appDownloads"
                name="Akumulasi Unduhan"
                stroke="#64748B"
                strokeWidth={2.5}
                strokeDasharray="6 4"
                dot={{ r: 3.5, fill: '#64748B', strokeWidth: 2, stroke: '#FFFFFF' }}
                activeDot={{ r: 5 }}
              />

              <Line
                yAxisId="right"
                type="monotone"
                dataKey={rightMetric}
                name={rightAxisConfig.name}
                stroke="#E11D48"
                strokeWidth={2.75}
                dot={{ r: 4, fill: '#E11D48', strokeWidth: 2, stroke: '#FFFFFF' }}
                activeDot={{ r: 6, fill: '#BE123C' }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </article>

      {/* Chart 2: Conversion Funnel Kebocoran Akuisisi */}
      <article className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] lg:col-span-5">
        <div>
          <div className="mb-3 flex items-start justify-between gap-2">
            <div>
              <h2 className="text-sm font-semibold text-slate-900 sm:text-base">
                Conversion Funnel Kebocoran Akuisisi
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                Penyusutan dari 120.000 Followers IG hingga 1.850 Active Subscribers (Des 2026)
              </p>
            </div>
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
              <Filter className="h-4 w-4" />
            </div>
          </div>

          <div className="h-[215px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={funnel.stages}
                layout="vertical"
                margin={{ top: 4, right: 86, left: 4, bottom: 4 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  horizontal={false}
                  stroke="#E2E8F0"
                />
                <XAxis
                  type="number"
                  domain={[0, 130_000]}
                  tickFormatter={formatCompactNumber}
                  tick={{ fontSize: 10, fill: '#64748B' }}
                  axisLine={{ stroke: '#CBD5E1' }}
                  tickLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="shortName"
                  width={90}
                  tick={{ fontSize: 11, fill: '#334155', fontWeight: 600 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip content={<FunnelTooltip />} />
                <Bar
                  dataKey="count"
                  radius={[0, 6, 6, 0]}
                  barSize={22}
                  minPointSize={8}
                >
                  {funnel.stages.map((entry, idx) => (
                    <Cell
                      key={entry.id}
                      fill={FUNNEL_COLORS[idx] || '#059669'}
                    />
                  ))}
                  <LabelList
                    dataKey="count"
                    position="right"
                    content={({ x, y, width, height, value, index }) => {
                      const row = funnel.stages[index];
                      if (!row) return null;
                      const label =
                        index === 0
                          ? formatNumberId(value)
                          : `${formatNumberId(value)} (${formatPercent(
                              row.stepConversionPct,
                              1
                            )})`;
                      return (
                        <text
                          x={Number(x) + Number(width) + 8}
                          y={Number(y) + Number(height) / 2 + 4}
                          fill={row.tier === 'nsm' ? '#047857' : '#334155'}
                          fontSize={10.5}
                          fontWeight={600}
                        >
                          {label}
                        </text>
                      );
                    }}
                  />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="mt-3 space-y-2.5">
          <div className="grid grid-cols-2 gap-2">
            {funnel.transitions.map((t) => {
              const isWorst = t.id === funnel.biggestLeak.id;
              return (
                <div
                  key={t.id}
                  className={`rounded-lg border px-2.5 py-2 text-[11px] ${
                    isWorst
                      ? 'border-rose-200 bg-rose-50/70'
                      : 'border-slate-200 bg-slate-50/70'
                  }`}
                >
                  <p className="font-semibold text-slate-800">{t.label}</p>
                  <div className="mt-0.5 flex items-center justify-between gap-1 tabular-nums">
                    <span className="text-slate-600">
                      Lolos: {formatPercent(t.conversionPct, 1)}
                    </span>
                    <span
                      className={`font-semibold ${
                        isWorst ? 'text-rose-700' : 'text-orange-700'
                      }`}
                    >
                      -{formatPercent(t.dropOffPct, 1)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex items-center gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-900">
            <TrendingDown className="h-4 w-4 shrink-0 text-rose-600" />
            <span>
              Hanya{' '}
              <strong className="tabular-nums">
                {formatPercent(funnel.downloadToNsmPct, 2)}
              </strong>{' '}
              dari 85.000 unduhan yang menjadi Active Paying Subscribers (kebocoran
              terbesar di tahap Registrasi → Trial sebesar{' '}
              <strong className="tabular-nums">
                -{formatPercent(funnel.biggestLeak.dropOffPct, 1)}
              </strong>
              ).
            </span>
          </div>
        </div>
      </article>
    </section>
  );
}
