"use client";

import type { MetricsReport } from "../../../parser/src/types.js";
import { C, fmt } from "../theme.js";

export function TimeComparison({ report }: { report: MetricsReport }) {
  // WHY: Exclude specs without totals — can't chart time without numeric values.
  const specsWithTotals = report.specs.filter((s) => s.totals !== null);
  const maxH = Math.max(
    ...specsWithTotals.map((s) => s.totals!.human_estimate.high_minutes)
  );

  return (
    <div
      style={{
        background: C.bgCard,
        borderRadius: 12,
        border: `1px solid ${C.border}`,
        padding: 18,
      }}
    >
      <h3
        style={{
          fontSize: 13,
          fontWeight: 600,
          color: C.text,
          margin: "0 0 12px",
        }}
      >
        AI Time vs Human Estimate
      </h3>
      {specsWithTotals.map((s) => {
        const aiMin = s.totals!.ai_time.low_minutes;
        const humanHigh = s.totals!.human_estimate.high_minutes;

        return (
          <div
            key={s.spec_id}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              marginBottom: 6,
            }}
          >
            <div
              style={{
                width: 72,
                fontSize: 9,
                color: C.textMuted,
                textAlign: "right",
                flexShrink: 0,
                fontFamily: "monospace",
              }}
            >
              {s.spec_id}
            </div>
            <div style={{ flex: 1, position: "relative", height: 16 }}>
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  height: "100%",
                  width: `${(humanHigh / maxH) * 100}%`,
                  background: C.textDim + "33",
                  borderRadius: 2,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  top: 2,
                  left: 0,
                  height: 12,
                  width: `${Math.max((aiMin / maxH) * 100, 0.5)}%`,
                  background: `linear-gradient(90deg, ${C.accent}, ${C.accentBright})`,
                  borderRadius: 2,
                  minWidth: 3,
                }}
              />
            </div>
            <div
              style={{
                width: 48,
                fontSize: 8.5,
                color: C.textDim,
                textAlign: "right",
                flexShrink: 0,
              }}
            >
              {fmt(aiMin)}
            </div>
          </div>
        );
      })}
      <div
        style={{
          display: "flex",
          gap: 14,
          marginTop: 10,
          justifyContent: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
          <div
            style={{
              width: 10,
              height: 6,
              borderRadius: 1,
              background: C.accent,
            }}
          />
          <span style={{ fontSize: 9.5, color: C.textMuted }}>AI Time</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
          <div
            style={{
              width: 10,
              height: 6,
              borderRadius: 1,
              background: C.textDim + "44",
            }}
          />
          <span style={{ fontSize: 9.5, color: C.textMuted }}>
            Human Estimate
          </span>
        </div>
      </div>
    </div>
  );
}
