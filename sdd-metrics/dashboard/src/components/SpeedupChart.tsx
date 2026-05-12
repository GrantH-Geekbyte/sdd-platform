"use client";

import type { MetricsReport } from "../../../parser/src/types.js";
import type { Annotations } from "../types.js";
import { C, tierColor } from "../theme.js";
import { displayTier } from "../helpers.js";
import { TierBadge, Tooltip } from "./shared.js";

export function SpeedupChart({
  report,
  annotations,
}: {
  report: MetricsReport;
  annotations?: Annotations;
}) {
  // WHY: Exclude specs without totals — bar chart requires numeric speedup values.
  const specsWithTotals = report.specs.filter((s) => s.totals !== null);

  const sorted = [...specsWithTotals].sort(
    (a, b) =>
      (b.totals!.speedup_low + b.totals!.speedup_high) / 2 -
      (a.totals!.speedup_low + a.totals!.speedup_high) / 2
  );
  const max = Math.max(
    ...specsWithTotals.map((s) => s.totals!.speedup_high)
  );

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
          margin: "0 0 3px",
        }}
      >
        Speedup Factor by Spec
      </h3>
      <p style={{ fontSize: 10, color: C.textDim, margin: "0 0 12px" }}>
        Sorted by speedup · Color = tier ·{" "}
        <span style={{ color: C.red }}>
          {"\u26A0"} = gates skipped/weak (hover for detail)
        </span>
      </p>
      {sorted.map((s) => {
        const sLow = s.totals!.speedup_low;
        const sHigh = s.totals!.speedup_high;
        const avg = (sLow + sHigh) / 2;
        const w = (avg / max) * 100;
        const tierName = displayTier(s.complexity_tier);
        const tc = tierColor(tierName);
        const ann = annotations?.specs?.[s.spec_id];
        const isGated = ann?.gated !== false;
        const barC = isGated ? tc : C.red + "AA";

        return (
          <div
            key={s.spec_id}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              marginBottom: 5,
            }}
          >
            <div
              style={{
                width: 80,
                fontSize: 9.5,
                color: C.textMuted,
                textAlign: "right",
                flexShrink: 0,
                fontFamily: "monospace",
              }}
            >
              {s.spec_id}
            </div>
            <div
              style={{
                flex: 1,
                height: 20,
                background: C.bg,
                borderRadius: 3,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  height: "100%",
                  borderRadius: 3,
                  width: `${w}%`,
                  background: `linear-gradient(90deg, ${barC}, ${barC}CC)`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "flex-end",
                  paddingRight: 6,
                  transition: "width 0.8s ease-out",
                }}
              >
                <span
                  style={{ fontSize: 9.5, fontWeight: 700, color: C.white }}
                >
                  {sLow === sHigh
                    ? `${sLow}x`
                    : `${sLow}\u2013${sHigh}x`}
                </span>
              </div>
            </div>
            <TierBadge tier={tierName} small />
            {!isGated && (
              <Tooltip
                text={ann?.gateNote || "Gates skipped or weak enforcement"}
              >
                <span
                  style={{ fontSize: 9, color: C.red, fontWeight: 600 }}
                >
                  {"\u26A0"}
                </span>
              </Tooltip>
            )}
          </div>
        );
      })}
    </div>
  );
}
