export const SEHATBOX_META = {
  company: 'SehatBox',
  tagline: 'Aplikasi Langganan Katering Sehat',
  periodRange: 'Juli – Desember 2026',
  snapshotMonth: 'Desember 2026',
  avgPackagePrice: 500_000,
  targetSubscribers: 3_000,
  targetChurnRate: 5.0,
  targetActivationRate: 12.0,
  targetOtifRate: 95.0,
  variableCostPerSubscriber: 175_000,
  decMarketingSpend: 364_000_000,
  decNewDownloads: 7_000,
};

export const SEHATBOX_MONTHLY_TRENDS = [
  {
    id: '2026-07',
    monthShort: 'Jul',
    monthLabel: 'Juli 2026',
    quarter: 'Q3',
    igFollowers: 68_000,
    appDownloads: 45_000,
    activeSubscribers: 2_100,
    activationRate: 8.2,
    otifRate: 86,
    mrr: 1_050_000_000,
    operatingCost: 1_180_000_000,
    netCashFlow: -130_000_000,
    churnRate: 14.5,
  },
  {
    id: '2026-08',
    monthShort: 'Agu',
    monthLabel: 'Agustus 2026',
    quarter: 'Q3',
    igFollowers: 79_000,
    appDownloads: 53_000,
    activeSubscribers: 2_050,
    activationRate: 7.5,
    otifRate: 84,
    mrr: 1_025_000_000,
    operatingCost: 1_210_000_000,
    netCashFlow: -185_000_000,
    churnRate: 15.8,
  },
  {
    id: '2026-09',
    monthShort: 'Sep',
    monthLabel: 'September 2026',
    quarter: 'Q3',
    igFollowers: 91_000,
    appDownloads: 62_000,
    activeSubscribers: 1_980,
    activationRate: 6.8,
    otifRate: 81,
    mrr: 990_000_000,
    operatingCost: 1_240_000_000,
    netCashFlow: -250_000_000,
    churnRate: 17.2,
  },
  {
    id: '2026-10',
    monthShort: 'Okt',
    monthLabel: 'Oktober 2026',
    quarter: 'Q4',
    igFollowers: 102_000,
    appDownloads: 70_000,
    activeSubscribers: 1_920,
    activationRate: 6.1,
    otifRate: 79,
    mrr: 960_000_000,
    operatingCost: 1_260_000_000,
    netCashFlow: -300_000_000,
    churnRate: 18.4,
  },
  {
    id: '2026-11',
    monthShort: 'Nov',
    monthLabel: 'November 2026',
    quarter: 'Q4',
    igFollowers: 111_000,
    appDownloads: 78_000,
    activeSubscribers: 1_880,
    activationRate: 5.6,
    otifRate: 77,
    mrr: 940_000_000,
    operatingCost: 1_280_000_000,
    netCashFlow: -340_000_000,
    churnRate: 19.1,
  },
  {
    id: '2026-12',
    monthShort: 'Des',
    monthLabel: 'Desember 2026',
    quarter: 'Q4',
    igFollowers: 120_000,
    appDownloads: 85_000,
    activeSubscribers: 1_850,
    activationRate: 5.2,
    otifRate: 75,
    mrr: 925_000_000,
    operatingCost: 1_300_000_000,
    netCashFlow: -375_000_000,
    churnRate: 20.0,
  },
];

export const SEHATBOX_FUNNEL_STAGES = [
  {
    id: 'followers',
    stepNumber: 1,
    stage: 'Pengikut Instagram (Awareness)',
    shortName: 'Followers IG',
    count: 120_000,
    tier: 'vanity',
  },
  {
    id: 'downloads',
    stepNumber: 2,
    stage: 'Total Unduhan Aplikasi',
    shortName: 'Unduhan App',
    count: 85_000,
    tier: 'vanity',
  },
  {
    id: 'registrations',
    stepNumber: 3,
    stage: 'Registrasi Akun',
    shortName: 'Registrasi',
    count: 28_500,
    tier: 'mid',
  },
  {
    id: 'trial',
    stepNumber: 4,
    stage: 'Mencoba Paket Trial / Order ke-1',
    shortName: 'Paket Trial',
    count: 4_420,
    tier: 'mid',
  },
  {
    id: 'active',
    stepNumber: 5,
    stage: 'Pelanggan Langganan Aktif (NSM)',
    shortName: 'Active (NSM)',
    count: 1_850,
    tier: 'nsm',
  },
];

export const SEHATBOX_AUDIT_CONTENT = {
  scenarioSummary:
    'Manajemen SehatBox membanggakan pencapaian 120.000 pengikut Instagram (+76,5% sejak Juli) dan 85.000 unduhan aplikasi (+88,9% sejak Juli). Namun pada Desember 2026, pelanggan berbayar aktif justru menyusut ke 1.850 orang dan arus kas bersih mengalami defisit -Rp 375.000.000 per bulan.',
  rootCause:
    'Terjadi Vanity Metrics Trap: tim pemasaran mengejar angka popularitas permukaan (followers & unduhan akumulatif), sementara funnel aktivasi 7 hari (5,2%) dan keandalan pengiriman OTIF (75%) mengalami kebocoran berat sehingga biaya akuisisi dan dapur tidak tertutup oleh MRR.',
  vanityMetrics: [
    {
      id: 'ig-followers',
      title: '120.000 Pengikut Instagram',
      tag: 'Vanity Metric #1',
      explanation:
        'Hanya mengukur popularitas dan jangkauan permukaan (awareness). Pengikut media sosial dapat berinteraksi dengan konten diet gratis tanpa pernah memiliki intensi atau kemampuan membayar paket katering harian.',
      businessImpact:
        'Membuat tim marketing mengira kampanye berhasil padahal biaya konten & influencer terus membengkak tanpa menggerakkan kas masuk.',
    },
    {
      id: 'app-downloads',
      title: '85.000 Total Unduhan Aplikasi',
      tag: 'Vanity Metric #2',
      explanation:
        'Angka akumulatif historis yang selalu naik setiap bulan meskipun pengguna langsung menghapus aplikasi (uninstall) dalam hitungan menit atau sekadar melihat harga tanpa memesan.',
      businessImpact:
        'Menyembunyikan fakta bahwa hanya 2,18% dari total unduhan (1.850 dari 85.000) yang benar-benar menjadi pelanggan berlangganan aktif.',
    },
  ],
  northStarMetric: {
    title: 'Active Paying Subscribers (Pelanggan Berlangganan Aktif / Bulan)',
    altLabel: 'Ekuivalen Operasional: Weekly Delivered Paid Meal Boxes',
    currentValue: '1.850 pelanggan aktif (Desember 2026)',
    targetValue: '≥ 3.000 pelanggan aktif (Titik Impas & Surplus Kas)',
    rationale:
      'Mencerminkan nilai inti produk sekaligus menggerakkan kesehatan finansial: pelanggan benar-benar mengonsumsi paket katering sehat secara rutin (bukan sekadar mengunduh), dan setiap kenaikan 1 pelanggan aktif langsung menambah MRR Rp 500.000/bulan untuk menutup biaya operasional dapur & kurir.',
    pillars: [
      {
        team: 'Marketing & Growth',
        focus: 'Beralih dari mengejar jumlah unduhan murah ke kualitas akuisisi yang teraktivasi dalam 7 hari.',
      },
      {
        team: 'Dapur & Logistik',
        focus: 'Menjaga OTIF ≥ 95% dan kualitas menu agar pelanggan betah memperpanjang paket bulan depan.',
      },
      {
        team: 'Produk & Keuangan',
        focus: 'Memudahkan checkout langganan & memantau titik impas arus kas melalui MRR dan rasio CLV:CAC.',
      },
    ],
  },
  indicatorPairs: [
    {
      id: 'pair-1',
      badge: 'Pasangan 1 · Akuisisi → Pendapatan',
      leading: {
        title: '7-Day Activation Rate',
        actual: '5,2% (Des 2026)',
        target: '≥ 12,0%',
        formula: '(Pengguna Baru Memesan Paket ≤ 7 Hari / Total Unduhan Baru) × 100%',
        description:
          'Persentase pengguna baru yang benar-benar melakukan pembelian paket pertama dalam 7 hari setelah mengunduh aplikasi.',
      },
      lagging: {
        title: 'Monthly Recurring Revenue (MRR) & Net Cash Flow',
        actual: 'MRR Rp 925.000.000 · Cash Flow -Rp 375.000.000',
        target: 'MRR ≥ Rp 1.500.000.000 · Net Cash Flow > Rp 0 (Surplus)',
        formula: 'MRR = Pelanggan Aktif × Harga Paket | Net Cash Flow = MRR − Biaya Operasional & Iklan',
        description:
          'Total pendapatan berulang bulanan dan saldo kas bersih setelah dikurangi biaya bahan baku, dapur, kurir, dan pemasaran.',
      },
      causalExplanation:
        'Jika Activation Rate rendah (turun dari 8,2% ke 5,2%), anggaran iklan untuk mengejar unduhan terbuang percuma karena pendaftar berhenti di tahap onboarding. Akibatnya MRR menyusut setiap bulan dan gagal menutup biaya tetap dapur serta iklan sehingga arus kas terus defisit.',
    },
    {
      id: 'pair-2',
      badge: 'Pasangan 2 · Operasional/Kualitas → Retensi',
      leading: {
        title: 'On-Time In-Full (OTIF) Delivery Rate & Menu Satisfaction Score',
        actual: 'OTIF 75% (Des 2026)',
        target: 'OTIF ≥ 95% · Rating Menu ≥ 4,5 / 5,0',
        formula: '(Pengiriman Tepat Waktu Sebelum Jam Makan & Lengkap / Total Pengiriman) × 100%',
        description:
          'Persentase kotak makan yang tiba sebelum jam makan siang/malam dengan menu lengkap serta skor kepuasan rasa harian.',
      },
      lagging: {
        title: 'Monthly Churn Rate',
        actual: '20,0% / bulan (Des 2026)',
        target: '< 5,0% / bulan',
        formula: '(Pelanggan Berhenti Berlangganan pada Bulan t / Total Pelanggan Awal Bulan t) × 100%',
        description:
          'Persentase pelanggan berbayar yang membatalkan atau tidak memperpanjang langganan katering pada bulan berjalan.',
      },
      causalExplanation:
        'Pada bisnis katering sehat harian, keterlambatan makan siang atau menu yang tidak segar (OTIF merosot dari 86% ke 75%) langsung memicu kekecewaan hari ini (leading). Akibatnya, saat siklus tagihan tiba bulan berikutnya, pelanggan menolak perpanjangan sehingga lagging churn melonjak ke 20,0% (rata-rata pelanggan hanya bertahan 5 bulan).',
    },
  ],
};
