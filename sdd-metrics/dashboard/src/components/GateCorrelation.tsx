"use client";

import type { MetricsReport } from "../../../parser/src/types.js";
import type { Annotations } from "../types.js";
import { C } from "../theme.js";

export function GateCorrelation({
  report,
  annotations,
}: {
  report: MetricsReport;
  annotations?: Annotations;
}) {
  // WHY: Filter to specs with totals — can't compute speedup without numeric values.
  // Then split by gated status from annotations (default: true = gated).
  const specsWithTotals = report.specs.filter((s) => s.totals !== null);

  const gated = specsWithTotals.filter((s) => {
    const ann = annotations?.specs?.[s.spec_id];
    return ann?.gated !== false;
  });
  const skipped = specsWithTotals.filter((s) => {
    const ann = annotations?.specs?.[s.spec_id];
    return ann?.gated === false;
  });

  const avg = (
    arr: typeof specsWithTotals
  ) =>
    arr.length > 0
      ? arr.reduce(
          (a, s) => a + (s.totals!.speedup_low + s.totals!.speedup_high) / 2,
          0
        ) / arr.length
      : 0;

  const avgG = avg(gated);
  const avgS = avg(skipped);

  return (
    <div
      style={{
        background: `linear-gradient(135deg, ${C.primary}22, ${C.amber}11)`,
        borderRadius: 12,
        border: `1px solid ${C.amber}44`,
        padding: 22,
        marginBottom: 16,
      }}
    >
      <h3
        style={{
          fontSize: 15,
          fontWeight: 700,
          color: C.amberLight,
          margin: "0 0 14px",
          textAlign: "center",
        }}
      >
        Gate Discipline Directly Correlates with Speedup
      </h3>
      <div
        style={{
          display: "flex",
          gap: 20,
          justifyContent: "center",
          alignItems: "stretch",
        }}
      >
        <div
          style={{
            flex: 1,
            maxWidth: 260,
            padding: 18,
            borderRadius: 10,
            background: C.green + "15",
            border: `1px solid ${C.green}44`,
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontSize: 10,
              color: C.green,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              marginBottom: 6,
            }}
          >
            Gates Enforced ({gated.length} specs)
          </div>
          <div style={{ fontSize: 34, fontWeight: 800, color: C.green }}>
            {avgG.toFixed(1)}x
          </div>
          <div style={{ fontSize: 11, color: C.textMuted, marginTop: 3 }}>
            avg speedup
          </div>
        </div>
        {skipped.length > 0 && (
          <div
            style={{
              flex: 1,
              maxWidth: 260,
              padding: 18,
              borderRadius: 10,
              background: C.red + "12",
              border: `1px solid ${C.red}44`,
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontSize: 10,
                color: C.red,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                marginBottom: 6,
              }}
            >
              Gates Skipped/Weak ({skipped.length} specs)
            </div>
            <div style={{ fontSize: 34, fontWeight: 800, color: C.red }}>
              {avgS.toFixed(1)}x
            </div>
            <div style={{ fontSize: 11, color: C.textMuted, marginTop: 3 }}>
              avg speedup
            </div>
          </div>
        )}
      </div>
      <p
        style={{
          fontSize: 11,
          color: C.textMuted,
          textAlign: "center",
          margin: "14px 0 0",
          lineHeight: 1.5,
        }}
      >
        Human judgment gates are what makes AI execution reliable — not more AI
        tooling.
      </p>
    </div>
  );
}
