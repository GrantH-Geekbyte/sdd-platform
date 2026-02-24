"use client";

import { C } from "./theme";
import type { TabId } from "./types";

interface HeaderProps {
  tab: TabId;
  onTabChange: (tab: TabId) => void;
}

export default function Header({ tab, onTabChange }: HeaderProps) {
  return (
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
            <div
              style={{
                fontSize: 10,
                color: C.accent,
                textTransform: "uppercase",
                letterSpacing: "0.12em",
                fontWeight: 600,
                marginBottom: 5,
              }}
            >
              GeekByte LLC — Technical Leadership Advisory
            </div>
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
              An AI-native methodology that makes delivery metrics move
            </p>
          </div>
          <div style={{ textAlign: "right", paddingTop: 6 }}>
            <div style={{ fontSize: 10, color: C.textDim }}>
              SDD v3.1 · February 2026
            </div>
            <div style={{ fontSize: 10, color: C.textDim, marginTop: 2 }}>
              Grant Howe, Managing Partner
            </div>
          </div>
        </div>

        {/* AI Productivity Paradox banner */}
        <div
          style={{
            padding: "10px 18px",
            borderRadius: "9px 9px 0 0",
            background: `linear-gradient(90deg, ${C.amber}15, ${C.red}10)`,
            border: `1px solid ${C.amber}33`,
            borderBottom: "none",
            marginBottom: -1,
          }}
        >
          <div
            style={{
              fontSize: 12,
              color: C.amberLight,
              fontWeight: 600,
              marginBottom: 2,
            }}
          >
            The AI Productivity Paradox
          </div>
          <div
            style={{ fontSize: 11.5, color: C.textMuted, lineHeight: 1.5 }}
          >
            Your engineering team is using AI. Your delivery metrics haven&apos;t
            moved.
            <span style={{ color: C.text, fontWeight: 500 }}>
              {" "}
              AI → +21% individual tasks, +98% PRs merged, organizational
              delivery flat.
            </span>{" "}
            The bottleneck moved downstream. SDD fixes the pipeline, not the
            tooling.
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
              onClick={() => onTabChange(t.id)}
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
  );
}
