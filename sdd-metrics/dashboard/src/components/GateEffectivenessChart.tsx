"use client";

import type { MetricsReport } from "../../../parser/src/types.js";
import type { Annotations } from "../types.js";
import { C } from "../theme.js";
import { displayGateName, getGateDisplayRate, getGatePassString } from "../helpers.js";

export function GateEffectivenessChart({
  report,
  annotations,
}: {
  report: MetricsReport;
  annotations?: Annotations;
}) {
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
        Gate Effectiveness
      </h3>
      {report.gate_effectiveness.map((ge) => {
        const rate = getGateDisplayRate(ge);
        const ratePercent = rate !== null ? Math.round(rate * 100) : null;
        const passStr = getGatePassString(ge);
        const gateNote = annotations?.gates?.[ge.gate]?.note;
        const barC =
          ratePercent === null
            ? C.textDim
            : ratePercent >= 90
              ? C.green
              : ratePercent >= 80
                ? C.amber
                : C.red;

        return (
          <div key={ge.gate} style={{ marginBottom: 10 }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: 3,
              }}
            >
              <span
                style={{ fontSize: 11, color: C.text, fontWeight: 600 }}
              >
                {displayGateName(ge.gate)}
              </span>
              <span
                style={{
                  fontSize: 11,
                  color: barC,
                  fontWeight: 700,
                  fontFamily: "monospace",
                }}
              >
                {passStr}
                {ratePercent !== null && ` (${ratePercent}%)`}
              </span>
            </div>
            <div
              style={{
                height: 8,
                background: C.bg,
                borderRadius: 4,
                overflow: "hidden",
                marginBottom: 2,
              }}
            >
              <div
                style={{
                  height: "100%",
                  width: ratePercent !== null ? `${ratePercent}%` : "0%",
                  background: `linear-gradient(90deg, ${barC}CC, ${barC})`,
                  borderRadius: 4,
                  transition: "width 0.8s ease-out",
                }}
              />
            </div>
            {gateNote && (
              <div style={{ fontSize: 9.5, color: C.textDim }}>
                {gateNote}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
