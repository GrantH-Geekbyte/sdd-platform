"use client";

import type { MetricsReport } from "../../../parser/src/types.js";
import { C } from "../theme.js";

export function LearningEvents({ report }: { report: MetricsReport }) {
  const events = report.learning_events;

  const cfg: Record<string, { label: string; color: string; icon: string }> = {
    escape: { label: "Production Escape", color: C.red, icon: "\u26A0" },
    catch: { label: "Pre-Prod Catch", color: C.green, icon: "\u2713" },
    gap: { label: "Process Gap", color: C.amber, icon: "\u25C6" },
  };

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
          margin: "0 0 3px",
        }}
      >
        Learning Events
      </h3>
      <p style={{ fontSize: 10, color: C.textDim, margin: "0 0 12px" }}>
        Three-category taxonomy: every event improves future specs
      </p>
      <div style={{ display: "flex", gap: 10, marginBottom: 14 }}>
        {Object.entries(cfg).map(([k, v]) => {
          const n = events.filter((e) => e.type === k).length;
          return (
            <div
              key={k}
              style={{
                flex: 1,
                padding: "8px 10px",
                borderRadius: 8,
                background: v.color + "12",
                border: `1px solid ${v.color}33`,
                textAlign: "center",
              }}
            >
              <div style={{ fontSize: 20, fontWeight: 700, color: v.color }}>
                {n}
              </div>
              <div style={{ fontSize: 9, color: v.color, opacity: 0.85 }}>
                {v.label}s
              </div>
            </div>
          );
        })}
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 6,
          maxHeight: 260,
          overflowY: "auto",
        }}
      >
        {events.map((ev) => {
          const c = cfg[ev.type] ?? cfg.gap;
          if (!c) return null;
          return (
            <div
              key={ev.id}
              style={{
                display: "flex",
                gap: 10,
                padding: "8px 12px",
                borderRadius: 7,
                background: C.bg + "66",
                border: `1px solid ${C.border}44`,
                alignItems: "flex-start",
              }}
            >
              <div
                style={{
                  width: 20,
                  height: 20,
                  borderRadius: "50%",
                  flexShrink: 0,
                  background: c.color + "22",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 10,
                  color: c.color,
                  fontWeight: 700,
                  marginTop: 1,
                }}
              >
                {c.icon}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  style={{
                    display: "flex",
                    gap: 6,
                    alignItems: "center",
                    flexWrap: "wrap",
                    marginBottom: 2,
                  }}
                >
                  <span
                    style={{
                      fontSize: 9.5,
                      fontFamily: "monospace",
                      color: c.color,
                      fontWeight: 600,
                    }}
                  >
                    {ev.id}
                  </span>
                  <span style={{ fontSize: 8.5, color: C.textDim }}>
                    ({ev.spec})
                  </span>
                  {ev.severity && (
                    <span
                      style={{
                        fontSize: 8,
                        padding: "0px 5px",
                        borderRadius: 3,
                        background:
                          ev.severity === "high" || ev.severity === "critical"
                            ? C.red + "22"
                            : C.textDim + "22",
                        color:
                          ev.severity === "high" || ev.severity === "critical"
                            ? C.red
                            : C.textDim,
                      }}
                    >
                      {ev.severity.charAt(0).toUpperCase() + ev.severity.slice(1)}
                    </span>
                  )}
                </div>
                <div
                  style={{
                    fontSize: 11,
                    color: C.text,
                    marginBottom: 1,
                  }}
                >
                  {ev.description}
                </div>
                <div style={{ fontSize: 9.5, color: C.textDim }}>
                  {ev.impact}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
