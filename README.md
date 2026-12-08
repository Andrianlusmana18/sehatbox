# SehatBox BI Dashboard — Executive & Analytical KPI Audit

Aplikasi web **Executive & Analytical Business Intelligence Dashboard** untuk studi kasus **SehatBox** (Aplikasi Langganan Katering Sehat) pada mata kuliah **E-Bisnis 2**, dibangun dengan **React, Vite, Tailwind CSS v4, Recharts, dan Lucide Icons**.

## Fitur Utama

1. **Executive Dashboard**
   - Banner peringatan *Vanity Metrics Trap* (`120.000` Pengikut Instagram & `85.000` Total Unduhan).
   - 4 *Actionable KPI Cards* dengan konteks MoM & target (*North Star Metric*, *MRR*, *Net Cash Flow*, *Monthly Churn Rate*).
   - Grafik **"Ilusi Pertumbuhan"** (*Composed Chart* dua sumbu) dengan filter periode (`6 Bln`, `Q4`, `Q3`) dan toggle metrik (*Net Cash Flow*, *Active Subscribers*, *Churn Rate*).
   - **Conversion Funnel Kebocoran Akuisisi** (`120.000` → `1.850`, lengkap dengan *drop-off* tiap tahap).
   - **Simulator Perbaikan KPI (*What-If*)** dengan 2 slider interaktif (*7-Day Activation Rate* & *OTIF*) yang memproyeksikan perubahan *Active Subscribers*, *MRR*, dan *Net Cash Flow* secara *real-time*.
2. **Audit KPI & Strategi**
   - Pembahasan terstruktur studi kasus Bab 1: identifikasi 2 *Vanity Metrics*, usulan 1 *North Star Metric*, dan keterhubungan 2 *Leading Indicators* dengan 2 *Lagging Indicators*.
3. **Tabel Indikator KPI (Siap Cetak)**
   - Katalog 9 indikator KPI lengkap dengan formula, kondisi aktual simulasi, target SMART, tindakan strategis, filter peran, serta tombol **Print / Export PDF** (`@media print`).

## Menjalankan Proyek Secara Lokal

```bash
npm install
npm run dev
```

Build produksi:

```bash
npm run build
```
