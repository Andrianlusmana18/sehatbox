import React from 'react';
import AnalyticsCharts from './AnalyticsCharts.jsx';
import KpiCards from './KpiCards.jsx';
import KpiSimulator from './KpiSimulator.jsx';
import VanityTrapBanner from './VanityTrapBanner.jsx';

export default function ExecutiveDashboardTab({ trends, summary, funnel, meta }) {
  return (
    <div className="space-y-5">
      {/* Top Warning Strip: Vanity Metrics Trap */}
      <VanityTrapBanner summary={summary} />

      {/* F-Pattern Row 1: 4 Actionable KPI Cards */}
      <KpiCards summary={summary} meta={meta} />

      {/* F-Pattern Row 2: Dual-Axis Illusion Chart + Conversion Funnel */}
      <AnalyticsCharts trends={trends} funnel={funnel} />

      {/* F-Pattern Row 3: Interactive Leading -> Lagging Simulator */}
      <KpiSimulator summary={summary} meta={meta} />
    </div>
  );
}
