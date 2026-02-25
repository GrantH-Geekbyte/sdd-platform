"use client";

import type { MetricsReport } from "../../../parser/src/types.js";
import type { Annotations, DashboardConfig } from "../types.js";
import { C } from "../theme.js";
import { SummaryCards } from "../components/SummaryCards.js";
import { GateCorrelation } from "../components/GateCorrelation.js";
import { StandardTierBreakout } from "../components/StandardTierBreakout.js";
import { SpeedupChart } from "../components/SpeedupChart.js";
import { TimeComparison } from "../components/TimeComparison.js";
import { GateEffectivenessChart } from "../components/GateEffectivenessChart.js";
import { LearningEvents } from "../components/LearningEvents.js";
import { MetricsTable } from "../components/MetricsTable.js";

export interface SddMetricsViewProps {
  report: MetricsReport;
  annotations?: Annotations;
  config?: DashboardConfig;
}

export function SddMetricsView({
  report,
  annotations,
  config,
}: SddMetricsViewProps) {
  const projectName = config?.projectName || report.project;

  return (
    <div>
      <div style={{ textAlign: "center", marginBottom: 20 }}>
        <h2
          style={{
            fontSize: 24,
            fontWeight: 700,
            color: C.white,
            margin: 0,
            letterSpacing: "-0.02em",
          }}
        >
          {projectName} Validation Metrics
        </h2>
        {config?.subtitle && (
          <p
            style={{
              fontSize: 13,
              color: C.textMuted,
              margin: "6px 0 0",
            }}
          >
            {config.subtitle}
          </p>
        )}
      </div>

      <SummaryCards report={report} />
      <GateCorrelation report={report} annotations={annotations} />
      <StandardTierBreakout report={report} />
      <SpeedupChart report={report} annotations={annotations} />

      {/* Time Comparison + Gate Effectiveness side by side */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 12,
          marginBottom: 16,
        }}
      >
        <TimeComparison report={report} />
        <GateEffectivenessChart report={report} annotations={annotations} />
      </div>

      {/* Learning Events */}
      <div style={{ marginBottom: 16 }}>
        <LearningEvents report={report} />
      </div>

      <MetricsTable report={report} annotations={annotations} />
    </div>
  );
}
