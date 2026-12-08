import React, { useMemo, useState } from 'react';
import HeaderNav from './components/HeaderNav.jsx';
import AuditStrategyTab from './components/audit/AuditStrategyTab.jsx';
import ExecutiveDashboardTab from './components/dashboard/ExecutiveDashboardTab.jsx';
import KpiTableTab from './components/kpi/KpiTableTab.jsx';
import {
  SEHATBOX_FUNNEL_STAGES,
  SEHATBOX_META,
  SEHATBOX_MONTHLY_TRENDS,
} from './data/sehatboxData.js';
import {
  buildSehatBoxKpiTable,
  computeExecutiveSummary,
  computeFunnelMetrics,
} from './utils/sehatboxAnalytics.js';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const summary = useMemo(
    () => computeExecutiveSummary(SEHATBOX_MONTHLY_TRENDS, SEHATBOX_META),
    []
  );

  const funnel = useMemo(
    () => computeFunnelMetrics(SEHATBOX_FUNNEL_STAGES),
    []
  );

  const kpiRows = useMemo(
    () => buildSehatBoxKpiTable(summary, funnel),
    [summary, funnel]
  );

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-slate-900">
      <HeaderNav
        activeTab={activeTab}
        onTabChange={setActiveTab}
        periodRange={SEHATBOX_META.periodRange}
      />

      <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-6 sm:px-6 lg:px-8">
        {activeTab === 'dashboard' && (
          <ExecutiveDashboardTab
            trends={SEHATBOX_MONTHLY_TRENDS}
            summary={summary}
            funnel={funnel}
            meta={SEHATBOX_META}
          />
        )}
        {activeTab === 'audit' && <AuditStrategyTab />}
        {activeTab === 'kpi' && (
          <KpiTableTab
            kpiRows={kpiRows}
            periodRange={SEHATBOX_META.periodRange}
            snapshotMonth={SEHATBOX_META.snapshotMonth}
          />
        )}
      </main>

      <footer className="border-t border-slate-200/80 bg-white/70 py-3 print:hidden">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-1 px-4 text-[11px] text-slate-500 sm:flex-row sm:px-6 lg:px-8">
          <span>
            Studi Kasus SehatBox · Executive &amp; Analytical BI Dashboard (E-Bisnis 2)
          </span>
          <span>
            Simulasi Periode {SEHATBOX_META.periodRange} · Semua metrik dihitung dinamis
          </span>
        </div>
      </footer>
    </div>
  );
}
