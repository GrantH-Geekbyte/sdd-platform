"use client";

import type { MetricsReport } from "../../../parser/src/types.js";
import { C } from "../theme.js";
import { displayTier } from "../helpers.js";

export function StandardTierBreakout({ report }: { report: MetricsReport }) {
  // WHY: Use by_tier aggregates from the report rather than re-computing from specs.
  // Filter to tiers that have specs with totals (avg_speedup > 0 implies data exists).
  const tiers = report.by_tier.filter((t) => t.spec_count > 0);

  return (
    <div
      style={{
        background: C.bgCard,
        borderRadius: 12,
        border: `1px solid ${C.border}`,
        padding: 18,
        marginBottom: 16,
      }}
    >
      <h3
        style={{
          fontSize: 13,
          fontWeight: 600,
          color: C.text,
          margin: "0 0 4px",
        }}
      >
        Speedup by Tier
      </h3>
      <p style={{ fontSize: 10, color: C.textDim, margin: "0 0 14px" }}>
        Complexity tier comparison — higher tiers represent more meaningful
        engineering work.
      </p>
      <div style={{ display: "flex", gap: 14 }}>
        {tiers.map((t) => {
          const tierName = displayTier(t.tier);
          const tierC =
            C[t.tier as keyof typeof C] || C.textDim;
          const avgSpeedup = (t.avg_speedup_low + t.avg_speedup_high) / 2;
          const fpRate = t.first_pass_rate;

          return (
            <div
              key={t.tier}
              style={{
                flex: 1,
                padding: 14,
                borderRadius: 10,
                background: tierC + "12",
                border: `1px solid ${tierC}40`,
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontSize: 10,
                  color: tierC,
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                  marginBottom: 4,
                  fontWeight: 600,
                }}
              >
                {tierName} ({t.spec_count} specs)
              </div>
              <div style={{ fontSize: 30, fontWeight: 800, color: tierC }}>
                {avgSpeedup.toFixed(1)}x
              </div>
              <div style={{ fontSize: 10, color: C.textMuted, marginTop: 3 }}>
                avg speedup
              </div>
              {fpRate !== null && (
                <div style={{ fontSize: 10, color: C.textDim, marginTop: 6 }}>
                  {(fpRate * 100).toFixed(0)}% first-pass
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
