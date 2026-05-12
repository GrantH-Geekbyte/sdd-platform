"use client";

import type { MetricsReport } from "../../../parser/src/types.js";
import { C, fmt, fmtRange } from "../theme.js";
import { Card } from "./shared.js";

export function SummaryCards({ report }: { report: MetricsReport }) {
  const { summary } = report;

  const specsWithMetrics = report.specs.filter((s) => s.totals !== null).length;
  const totalSpecs = report.specs.length;
  const metricsNote =
    specsWithMetrics < totalSpecs
      ? `${specsWithMetrics} of ${totalSpecs} specs with metrics`
      : undefined;

  return (
    <div
      style={{
        display: "flex",
        gap: 10,
        marginBottom: 16,
        flexWrap: "wrap",
      }}
    >
      <Card
        label="Specs Deployed"
        value={String(summary.deployed_specs)}
        sub={metricsNote}
        color={C.accentBright}
        icon={"\uD83D\uDCCB"}
      />
      <Card
        label="Aggregate Speedup"
        value={`${((summary.aggregate_speedup_low + summary.aggregate_speedup_high) / 2).toFixed(1)}x`}
        sub={`Range: ${summary.aggregate_speedup_low.toFixed(1)}\u2013${summary.aggregate_speedup_high.toFixed(1)}x`}
        color={C.green}
        icon={"\u26A1"}
      />
      <Card
        label="Total AI Time"
        value={fmt(summary.total_ai_minutes)}
        sub={`vs ${fmtRange(summary.total_human_low_minutes, summary.total_human_high_minutes)} human est.`}
        color={C.accent}
        icon={"\uD83E\uDD16"}
      />
      <Card
        label="Escape Rate (High+)"
        value={`${(summary.escape_rate_high_plus * 100).toFixed(1)}%`}
        sub={`${summary.deployed_specs} deployed specs`}
        color={summary.escape_rate_high_plus <= 0.1 ? C.green : C.amber}
        icon={"\uD83D\uDEE1\uFE0F"}
      />
    </div>
  );
}
