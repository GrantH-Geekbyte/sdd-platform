"use client";

import type { MetricsReport } from "../../../parser/src/types.js";
import type { Annotations } from "../types.js";
import { C, fmt, fmtRange } from "../theme.js";
import { displayTier, displayStatus, fpToBoolean } from "../helpers.js";
import { TierBadge, Tooltip } from "./shared.js";

export function MetricsTable({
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
        overflowX: "auto",
      }}
    >
      <h3
        style={{
          fontSize: 13,
          fontWeight: 600,
          color: C.text,
          margin: "0 0 10px",
        }}
      >
        Full Spec Metrics — {report.summary.deployed_specs} Deployed Specs
      </h3>
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: 10.5,
        }}
      >
        <thead>
          <tr style={{ borderBottom: `1px solid ${C.border}` }}>
            {[
              "Spec",
              "Description",
              "AI Time",
              "Human Est.",
              "Speedup",
              "Tier",
              "1st Pass",
              "Status",
            ].map((h) => (
              <th
                key={h}
                style={{
                  padding: "7px 8px",
                  textAlign: "left",
                  color: C.textDim,
                  fontWeight: 600,
                  fontSize: 9.5,
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                }}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {report.specs.map((s, i) => {
            const hasTotals = s.totals !== null;
            const ann = annotations?.specs?.[s.spec_id];
            const isGated = ann?.gated !== false;
            const tierName = displayTier(s.complexity_tier);
            const statusName = displayStatus(s.status);
            const fp = fpToBoolean(s.first_pass_gate);

            const sLow = hasTotals ? s.totals!.speedup_low : 0;
            const sHigh = hasTotals ? s.totals!.speedup_high : 0;
            const avg = (sLow + sHigh) / 2;

            return (
              <tr
                key={s.spec_id}
                style={{
                  borderBottom: `1px solid ${C.border}22`,
                  background: i % 2 === 0 ? "transparent" : C.bg + "44",
                }}
              >
                <td
                  style={{
                    padding: "6px 8px",
                    fontFamily: "monospace",
                    color: C.accentBright,
                    fontWeight: 600,
                  }}
                >
                  {s.spec_id}
                </td>
                <td style={{ padding: "6px 8px", color: C.text }}>
                  {s.title}
                </td>
                <td
                  style={{
                    padding: "6px 8px",
                    color: C.text,
                    fontFamily: "monospace",
                  }}
                >
                  {hasTotals
                    ? fmt(s.totals!.ai_time.low_minutes)
                    : "\u2014"}
                </td>
                <td
                  style={{
                    padding: "6px 8px",
                    color: C.textMuted,
                    fontFamily: "monospace",
                  }}
                >
                  {hasTotals
                    ? fmtRange(
                        s.totals!.human_estimate.low_minutes,
                        s.totals!.human_estimate.high_minutes
                      )
                    : "\u2014"}
                </td>
                <td
                  style={{
                    padding: "6px 8px",
                    fontWeight: 700,
                    fontFamily: "monospace",
                    color: !hasTotals
                      ? C.textDim
                      : !isGated
                        ? C.amber
                        : avg >= 7
                          ? C.green
                          : C.text,
                  }}
                >
                  {hasTotals ? (
                    <>
                      {sLow === sHigh
                        ? `${sLow}x`
                        : `${sLow}\u2013${sHigh}x`}
                      {!isGated && (
                        <Tooltip
                          text={
                            ann?.gateNote ||
                            "Gates skipped or weak enforcement"
                          }
                        >
                          <span
                            style={{
                              fontSize: 8,
                              color: C.red,
                              marginLeft: 3,
                            }}
                          >
                            {"\u26A0"}
                          </span>
                        </Tooltip>
                      )}
                    </>
                  ) : (
                    "\u2014"
                  )}
                </td>
                <td style={{ padding: "6px 8px" }}>
                  <TierBadge tier={tierName} small />
                </td>
                <td
                  style={{
                    padding: "6px 8px",
                    color:
                      fp === true
                        ? C.green
                        : fp === false
                          ? C.amber
                          : C.textDim,
                    fontSize: 10,
                  }}
                >
                  {fp === true ? "Yes" : fp === false ? "No" : "N/A"}
                </td>
                <td
                  style={{
                    padding: "6px 8px",
                    color:
                      statusName === "Deployed" ? C.green : C.text,
                    fontSize: 10,
                  }}
                >
                  {statusName}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
