"use client";

import { useState } from "react";
import type { MetricsReport } from "../../../parser/src/types.js";
import type { Annotations, DashboardConfig, TabId } from "../types.js";
import { C, FONT_STACK } from "../theme.js";
import { SddPipelineView } from "./SddPipelineView.js";
import { SddMetricsView } from "./SddMetricsView.js";

export interface SddDashboardProps {
  report: MetricsReport;
  annotations?: Annotations;
  config?: DashboardConfig;
}

export function SddDashboard({
  report,
  annotations,
  config,
}: SddDashboardProps) {
  const [tab, setTab] = useState<TabId>("pipeline");
  const projectName = config?.projectName || report.project;

  return (
    <div
      style={{
        minHeight: "100vh",
        background: C.bg,
        fontFamily: FONT_STACK,
        color: C.text,
      }}
    >
      {/* Header */}
      <div
        style={{
          background: `linear-gradient(180deg, ${C.primary}33 0%, ${C.bg} 100%)`,
          borderBottom: `1px solid ${C.border}`,
          padding: "20px 28px 0",
        }}
      >
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              marginBottom: 14,
            }}
          >
            <div>
              <h1
                style={{
                  fontSize: 28,
                  fontWeight: 800,
                  color: C.white,
                  margin: 0,
                  letterSpacing: "-0.03em",
                  lineHeight: 1.15,
                }}
              >
                Spec-Driven Development
              </h1>
              <p
                style={{
                  fontSize: 14,
                  color: C.textMuted,
                  margin: "4px 0 0",
                }}
              >
                {config?.subtitle ||
                  "An AI-native methodology that makes delivery metrics move"}
              </p>
            </div>
            <div style={{ textAlign: "right", paddingTop: 6 }}>
              <div style={{ fontSize: 10, color: C.textDim }}>
                {projectName}
              </div>
            </div>
          </div>

          {/* Tab buttons */}
          <div style={{ display: "flex", gap: 0 }}>
            {(
              [
                { id: "pipeline" as TabId, label: "Pipeline Architecture" },
                { id: "metrics" as TabId, label: "Validation Metrics" },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                style={{
                  padding: "10px 22px",
                  background: tab === t.id ? C.bgCard : "transparent",
                  border: `1px solid ${tab === t.id ? C.border : "transparent"}`,
                  borderBottom:
                    tab === t.id
                      ? `1px solid ${C.bgCard}`
                      : `1px solid ${C.border}`,
                  borderRadius: "7px 7px 0 0",
                  color: tab === t.id ? C.white : C.textDim,
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: "pointer",
                  letterSpacing: "0.02em",
                  transition: "all 0.2s",
                }}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          padding: "20px 28px 50px",
        }}
      >
        {tab === "pipeline" ? (
          <SddPipelineView />
        ) : (
          <SddMetricsView
            report={report}
            annotations={annotations}
            config={config}
          />
        )}
      </div>

      {/* Footer */}
      <div
        style={{
          borderTop: `1px solid ${C.border}`,
          padding: "14px 28px",
          textAlign: "center",
          background: C.bgCard,
        }}
      >
        <span style={{ fontSize: 9.5, color: C.textDim }}>
          Powered by SDD Metrics · Spec-Driven Development
        </span>
      </div>
    </div>
  );
}
