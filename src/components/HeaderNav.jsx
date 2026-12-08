import React from 'react';
import {
  FileSpreadsheet,
  LayoutDashboard,
  Leaf,
  ShieldAlert,
} from 'lucide-react';

const TABS = [
  {
    id: 'dashboard',
    label: 'Executive Dashboard',
    icon: LayoutDashboard,
  },
  {
    id: 'audit',
    label: 'Audit KPI & Strategi',
    icon: ShieldAlert,
  },
  {
    id: 'kpi',
    label: 'Tabel Indikator KPI',
    icon: FileSpreadsheet,
  },
];

export default function HeaderNav({ activeTab, onTabChange, periodRange }) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur print:hidden">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-600 text-white">
              <Leaf className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base font-bold tracking-tight text-slate-900">
                  SehatBox BI
                </h1>
                <span className="rounded-md border border-emerald-200 bg-emerald-50 px-1.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                  E-Bisnis 2
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Executive &amp; Analytical Dashboard · Katering Sehat
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600 lg:hidden">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span>{periodRange}</span>
          </div>
        </div>

        <nav
          aria-label="Navigasi Utama SehatBox BI"
          className="flex items-center gap-1 overflow-x-auto rounded-lg border border-slate-200 bg-slate-50 p-1"
        >
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onTabChange(tab.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex shrink-0 items-center gap-2 rounded-md px-3 py-1.5 text-xs font-medium transition-colors sm:text-sm ${
                  isActive
                    ? 'bg-white text-emerald-700 shadow-xs ring-1 ring-slate-200'
                    : 'text-slate-600 hover:bg-white/60 hover:text-slate-900'
                }`}
              >
                <Icon
                  className={`h-4 w-4 ${
                    isActive ? 'text-emerald-600' : 'text-slate-400'
                  }`}
                />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 lg:flex">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          <span>Periode: {periodRange}</span>
        </div>
      </div>
    </header>
  );
}
