"use client";

import { C } from "../theme.js";
import { PipelineDiagram } from "../components/PipelineDiagram.js";
import { LoopAndEscape } from "../components/LoopAndEscape.js";
import { TierScale } from "../components/TierScale.js";
import { CorePrinciples } from "../components/CorePrinciples.js";
import { AdoptionTimeline } from "../components/AdoptionTimeline.js";

// WHY: No props — SddPipelineView is entirely static methodology content.
// Consumers who need custom narrative sections should compose individual
// components (PipelineDiagram, TierScale, etc.) directly.

export function SddPipelineView() {
  return (
    <div>
      <div style={{ textAlign: "center", marginBottom: 20 }}>
        <h2
          style={{
            fontSize: 24,
            fontWeight: 700,
            color: C.white,
            margin: 0,
            letterSpacing: "-0.02em",
          }}
        >
          SDD Pipeline Architecture
        </h2>
        <p
          style={{
            fontSize: 13,
            color: C.textMuted,
            margin: "6px 0 0",
          }}
        >
          AI agents execute. Humans judge. Every gate generates organizational
          knowledge.
        </p>
      </div>

      {/* Pipeline Diagram Card */}
      <div
        style={{
          background: C.bgCard,
          borderRadius: 14,
          border: `1px solid ${C.border}`,
          padding: "24px 16px 16px",
          marginBottom: 16,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 20,
            marginBottom: 12,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: 3,
                background: `linear-gradient(135deg, ${C.primary}, ${C.primaryMed})`,
              }}
            />
            <span style={{ fontSize: 10, color: C.textMuted }}>
              AI Execution Stage
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                background: `linear-gradient(135deg, ${C.amber}, ${C.amberDark})`,
              }}
            />
            <span style={{ fontSize: 10, color: C.textMuted }}>
              Human Judgment Gate
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: 3,
                background: `linear-gradient(135deg, ${C.greenDark}, ${C.green})`,
              }}
            />
            <span style={{ fontSize: 10, color: C.textMuted }}>
              Production
            </span>
          </div>
        </div>
        <PipelineDiagram />
        <LoopAndEscape />
      </div>

      {/* Tier Scale */}
      <div style={{ textAlign: "center", marginBottom: 10 }}>
        <h3
          style={{
            fontSize: 15,
            fontWeight: 600,
            color: C.text,
            margin: 0,
          }}
        >
          Adaptive Depth: Process Scales with Risk
        </h3>
        <p
          style={{
            fontSize: 11,
            color: C.textDim,
            margin: "3px 0 0",
          }}
        >
          Trivial tasks move fast. Critical changes get rigorous review. No
          one-size-fits-all.
        </p>
      </div>
      <TierScale />

      <CorePrinciples />
      <AdoptionTimeline />

      {/* Core Insight */}
      <div
        style={{
          background: C.bgCard,
          borderRadius: 12,
          border: `1px solid ${C.border}`,
          padding: 18,
          marginTop: 12,
        }}
      >
        <h3
          style={{
            fontSize: 13,
            fontWeight: 600,
            color: C.amberLight,
            margin: "0 0 10px",
          }}
        >
          The Core Insight
        </h3>
        <p
          style={{
            fontSize: 12,
            color: C.textMuted,
            lineHeight: 1.7,
            margin: 0,
          }}
        >
          The scarce resource in AI-native development is{" "}
          <span style={{ color: C.white, fontWeight: 600 }}>
            not code generation
          </span>{" "}
          — it&apos;s{" "}
          <span style={{ color: C.amberLight, fontWeight: 600 }}>
            human judgment
          </span>{" "}
          about what to build, how to verify it, and when to deploy it. SDD
          concentrates human attention where it has the highest leverage and
          delegates execution to AI agents in a structured, verified pipeline.
          More AI tooling without this structure just generates more low-quality
          output faster.
        </p>
      </div>
    </div>
  );
}
