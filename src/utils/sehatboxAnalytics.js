import {
  SEHATBOX_FUNNEL_STAGES,
  SEHATBOX_META,
  SEHATBOX_MONTHLY_TRENDS,
} from '../data/sehatboxData.js';
import {
  formatDecimalId,
  formatNumberId,
  formatPercent,
  formatRupiah,
} from './formatters.js';

export function computeExecutiveSummary(
  trends = SEHATBOX_MONTHLY_TRENDS,
  meta = SEHATBOX_META
) {
  const first = trends[0];
  const previous = trends[trends.length - 2];
  const latest = trends[trends.length - 1];

  const subscribersMomPct =
    ((latest.activeSubscribers - previous.activeSubscribers) /
      previous.activeSubscribers) *
    100;
  const mrrMomPct = ((latest.mrr - previous.mrr) / previous.mrr) * 100;
  const deficitGrowthMomPct =
    ((Math.abs(latest.netCashFlow) - Math.abs(previous.netCashFlow)) /
      Math.abs(previous.netCashFlow)) *
    100;
  const churnMomDiffPts = latest.churnRate - previous.churnRate;

  const igGrowth6MoPct =
    ((latest.igFollowers - first.igFollowers) / first.igFollowers) * 100;
  const downloadsGrowth6MoPct =
    ((latest.appDownloads - first.appDownloads) / first.appDownloads) * 100;
  const subscribers6MoPct =
    ((latest.activeSubscribers - first.activeSubscribers) /
      first.activeSubscribers) *
    100;
  const deficitMultiple =
    Math.abs(latest.netCashFlow) / Math.abs(first.netCashFlow);

  const contributionPerSubscriber =
    meta.avgPackagePrice - meta.variableCostPerSubscriber;
  const avgLifetimeMonths = 100 / latest.churnRate;
  const clv = Math.round(contributionPerSubscriber * avgLifetimeMonths);
  const decNewActivated = Math.round(
    meta.decNewDownloads * (latest.activationRate / 100)
  );
  const cac =
    decNewActivated > 0
      ? Math.round(meta.decMarketingSpend / decNewActivated)
      : 0;
  const clvCacRatio = cac > 0 ? clv / cac : 0;

  const fixedAndMarketingCost =
    latest.operatingCost -
    latest.activeSubscribers * meta.variableCostPerSubscriber;
  const breakEvenSubscribers = Math.ceil(
    fixedAndMarketingCost / contributionPerSubscriber
  );

  return {
    first,
    previous,
    latest,
    subscribersMomPct,
    mrrMomPct,
    deficitGrowthMomPct,
    churnMomDiffPts,
    igGrowth6MoPct,
    downloadsGrowth6MoPct,
    subscribers6MoPct,
    deficitMultiple,
    contributionPerSubscriber,
    avgLifetimeMonths,
    clv,
    decNewActivated,
    cac,
    clvCacRatio,
    fixedAndMarketingCost,
    breakEvenSubscribers,
    targetCompletionPct:
      (latest.activeSubscribers / meta.targetSubscribers) * 100,
  };
}

export function computeFunnelMetrics(stages = SEHATBOX_FUNNEL_STAGES) {
  const topCount = stages[0]?.count || 1;
  const downloadsStage = stages.find((s) => s.id === 'downloads');
  const activeStage = stages.find((s) => s.id === 'active');

  const enrichedStages = stages.map((stage, index) => {
    const prevCount = index === 0 ? stage.count : stages[index - 1].count;
    const stepConversionPct =
      index === 0 ? 100 : (stage.count / prevCount) * 100;
    const dropOffPct = index === 0 ? 0 : 100 - stepConversionPct;
    const dropOffCount = index === 0 ? 0 : prevCount - stage.count;
    const pctOfTop = (stage.count / topCount) * 100;

    return {
      ...stage,
      prevCount,
      prevShortName: index === 0 ? null : stages[index - 1].shortName,
      stepConversionPct,
      dropOffPct,
      dropOffCount,
      pctOfTop,
    };
  });

  const downloadToNsmPct =
    downloadsStage && activeStage && downloadsStage.count > 0
      ? (activeStage.count / downloadsStage.count) * 100
      : 0;

  const transitions = enrichedStages.slice(1).map((stage) => ({
    id: `${stage.prevShortName}-${stage.shortName}`,
    label: `${stage.prevShortName} → ${stage.shortName}`,
    conversionPct: stage.stepConversionPct,
    dropOffPct: stage.dropOffPct,
    dropOffCount: stage.dropOffCount,
  }));

  const biggestLeak = transitions.reduce(
    (max, item) => (item.dropOffPct > max.dropOffPct ? item : max),
    transitions[0]
  );

  return {
    stages: enrichedStages,
    transitions,
    biggestLeak,
    downloadToNsmPct,
    downloadsCount: downloadsStage?.count || 0,
    activeCount: activeStage?.count || 0,
  };
}

export function simulateSehatBoxKpi(
  { activationRate, otifRate },
  summary,
  meta = SEHATBOX_META
) {
  const { latest, fixedAndMarketingCost } = summary;
  const projectedChurn = Math.max(
    3.5,
    Number((latest.churnRate - (otifRate - latest.otifRate) * 0.7).toFixed(1))
  );

  // Calibrated monthly inflow denominator so baseline (5.2% activation, 75% OTIF) holds exact equilibrium at 1.850 subs
  const baseEquilibriumDownloads =
    (latest.activeSubscribers * (latest.churnRate / 100)) /
    (latest.activationRate / 100);
  const monthlyNewSubscribers =
    baseEquilibriumDownloads * (activationRate / 100);

  let subs = latest.activeSubscribers;
  for (let month = 0; month < 3; month += 1) {
    subs = subs * (1 - projectedChurn / 100) + monthlyNewSubscribers;
  }

  const projectedSubscribers = Math.round(subs);
  const projectedMrr = projectedSubscribers * meta.avgPackagePrice;
  const projectedOperatingCost =
    fixedAndMarketingCost +
    projectedSubscribers * meta.variableCostPerSubscriber;
  const projectedNetCashFlow = projectedMrr - projectedOperatingCost;
  const projectedClv = Math.round(
    (meta.avgPackagePrice - meta.variableCostPerSubscriber) /
      (projectedChurn / 100)
  );
  const projectedClvCac = summary.cac > 0 ? projectedClv / summary.cac : 0;

  return {
    activationRate,
    otifRate,
    projectedChurn,
    projectedSubscribers,
    projectedMrr,
    projectedOperatingCost,
    projectedNetCashFlow,
    projectedClv,
    projectedClvCac,
    isSurplus: projectedNetCashFlow >= 0,
    deltaSubscribers: projectedSubscribers - latest.activeSubscribers,
    deltaMrr: projectedMrr - latest.mrr,
    deltaCashFlow: projectedNetCashFlow - latest.netCashFlow,
  };
}

export function buildSehatBoxKpiTable(summary, funnel) {
  const { latest } = summary;

  return [
    {
      no: 1,
      namaIndikator: 'Pengikut Instagram (IG Followers)',
      kategoriPeran: 'Vanity Metric',
      roleKey: 'vanity',
      formula: 'Total Akumulasi Akun Pengikut @sehatbox pada Akhir Periode',
      kondisiAktual: `${formatNumberId(latest.igFollowers)} pengikut (+${formatPercent(
        summary.igGrowth6MoPct,
        1
      )} Jul–Des)`,
      targetSmart: 'Tidak dijadikan KPI utama; konversi klik profil ke trial ≥ 5%',
      statusTindakan: 'Abaikan sebagai metrik sukses; alihkan anggaran konten ke akuisisi terukur',
      statusKey: 'vanity',
    },
    {
      no: 2,
      namaIndikator: 'Total Unduhan Aplikasi',
      kategoriPeran: 'Vanity Metric',
      roleKey: 'vanity',
      formula: 'Σ Akumulasi Instalasi Aplikasi (Play Store + App Store)',
      kondisiAktual: `${formatNumberId(latest.appDownloads)} unduhan (hanya ${formatPercent(
        funnel.downloadToNsmPct,
        2
      )} menjadi NSM)`,
      targetSmart: 'Ganti fokus ke Qualified Registered Users (registrasi aktif)',
      statusTindakan: 'Hentikan belanja iklan berbasis CPI (Cost per Install) tanpa syarat aktivasi',
      statusKey: 'vanity',
    },
    {
      no: 3,
      namaIndikator: 'Active Paying Subscribers',
      kategoriPeran: 'North Star Metric',
      roleKey: 'nsm',
      formula: 'Jumlah Pelanggan Unik Berlangganan Aktif yang Menerima Paket Berbayar / Bulan',
      kondisiAktual: `${formatNumberId(latest.activeSubscribers)} pelanggan (${formatPercent(
        summary.subscribersMomPct,
        1
      )} MoM)`,
      targetSmart: `≥ ${formatNumberId(SEHATBOX_META.targetSubscribers)} pelanggan aktif dalam 6 bulan`,
      statusTindakan: 'Di bawah titik impas (~3.004 sub); jadikan KPI pemandu seluruh divisi',
      statusKey: 'warning',
    },
    {
      no: 4,
      namaIndikator: '7-Day Activation Rate',
      kategoriPeran: 'Leading Indicator',
      roleKey: 'leading',
      formula: '(Pengguna Baru Memesan Paket ≤ 7 Hari / Total Unduhan Baru) × 100%',
      kondisiAktual: `${formatPercent(latest.activationRate, 1)} (turun dari 8,2% di Juli)`,
      targetSmart: '≥ 12,0% dalam 90 hari',
      statusTindakan: 'Kritis: perbaiki onboarding aplikasi, tawarkan paket trial 3 hari & pengingat checkout',
      statusKey: 'warning',
    },
    {
      no: 5,
      namaIndikator: 'On-Time In-Full (OTIF) Delivery Rate',
      kategoriPeran: 'Leading Indicator',
      roleKey: 'leading',
      formula: '(Paket Tiba Sebelum Jam Makan & Menu Lengkap / Total Pengiriman) × 100%',
      kondisiAktual: `${formatPercent(latest.otifRate, 0)} (turun dari 86% di Juli)`,
      targetSmart: '≥ 95,0% setiap hari (diukur per gelombang makan siang & malam)',
      statusTindakan: 'Kritis: optimasi rute kurir mikro-hub & batas waktu produksi dapur',
      statusKey: 'warning',
    },
    {
      no: 6,
      namaIndikator: 'Monthly Recurring Revenue (MRR)',
      kategoriPeran: 'Lagging Indicator',
      roleKey: 'lagging',
      formula: 'Active Paying Subscribers × Harga Paket Rata-rata (Rp 500.000/bln)',
      kondisiAktual: `${formatRupiah(latest.mrr)} (${formatPercent(summary.mrrMomPct, 1)} MoM)`,
      targetSmart: '≥ Rp 1.500.000.000 / bulan (3.000 pelanggan aktif)',
      statusTindakan: 'Menyusut; perlu kenaikan aktivasi & penekanan churn agar MRR melewati biaya tetap',
      statusKey: 'warning',
    },
    {
      no: 7,
      namaIndikator: 'Monthly Churn Rate',
      kategoriPeran: 'Lagging Indicator',
      roleKey: 'lagging',
      formula: '(Pelanggan Berhenti Langganan Bulan t / Total Pelanggan Awal Bulan t) × 100%',
      kondisiAktual: `${formatPercent(latest.churnRate, 1)} (naik dari 14,5% di Juli)`,
      targetSmart: '< 5,0% per bulan (masa langganan ≥ 20 bulan)',
      statusTindakan: 'Bahaya ekstrem: 1 dari 5 pelanggan berhenti tiap bulan akibat OTIF rendah & kejenuhan menu',
      statusKey: 'danger',
    },
    {
      no: 8,
      namaIndikator: 'Net Cash Flow (Arus Kas Bersih)',
      kategoriPeran: 'Lagging Indicator',
      roleKey: 'lagging',
      formula: 'MRR (Kas Masuk Langganan) − Biaya Operasional Dapur, Kurir & Iklan',
      kondisiAktual: `${formatRupiah(latest.netCashFlow)} (defisit +${formatPercent(
        summary.deficitGrowthMomPct,
        1
      )} MoM)`,
      targetSmart: '> Rp 0 (Surplus Kas Operasional dalam 2 kuartal)',
      statusTindakan: 'Status Kritis: hentikan bakar uang iklan vanity; fokus retensi & efisiensi biaya akuisisi',
      statusKey: 'danger',
    },
    {
      no: 9,
      namaIndikator: 'Rasio CLV : CAC',
      kategoriPeran: 'Lagging Indicator',
      roleKey: 'lagging',
      formula: '(Margin Kontribusi/Bln × (1 / Churn Rate)) : (Biaya Pemasaran / Pelanggan Teraktivasi)',
      kondisiAktual: `${formatDecimalId(summary.clvCacRatio, 2)} : 1 (CLV ${formatRupiah(
        summary.clv
      )} vs CAC ${formatRupiah(summary.cac)})`,
      targetSmart: '≥ 3,0 : 1 (sehat & skalabel)',
      statusTindakan: 'Di bawah standar sehat (< 3:1); penurunan churn ke 5% menaikkan CLV hingga Rp 6,5 juta',
      statusKey: 'warning',
    },
  ];
}
