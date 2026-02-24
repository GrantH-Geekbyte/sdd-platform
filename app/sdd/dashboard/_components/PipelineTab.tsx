"use client";

import { useState, useEffect } from "react";
import { C } from "./theme";

// ---- Pipeline Diagram ----
function PipelineDiagram() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    setTimeout(() => setShow(true), 200);
  }, []);

  const stages = [
    { label: "PM-Spec\nAgent", ai: true, final: false },
    { label: "Spec\nGate", ai: false, final: false },
    { label: "Architect\nReview", ai: true, final: false },
    { label: "Arch\nGate", ai: false, final: false },
    { label: "Implement\n& Test", ai: true, final: false },
    { label: "QA\nGate", ai: false, final: false },
    { label: "Deploy", ai: true, final: false },
    { label: "Deploy\nGate", ai: false, final: false },
    { label: "Production", ai: true, final: true },
  ];

  return (
    <div style={{ overflowX: "auto", padding: "10px 0" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 0,
          minWidth: 820,
          padding: "16px 8px",
          opacity: show ? 1 : 0,
          transform: show ? "translateY(0)" : "translateY(10px)",
          transition: "all 0.6s ease-out",
        }}
      >
        {stages.map((s, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center" }}>
            {s.ai ? (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 5,
                }}
              >
                <div
                  style={{
                    padding: "10px 14px",
                    borderRadius: 9,
                    minWidth: 90,
                    textAlign: "center",
                    background: s.final
                      ? `linear-gradient(135deg, ${C.greenDark}, ${C.green})`
                      : `linear-gradient(135deg, ${C.primary}, ${C.primaryMed})`,
                    boxShadow: s.final
                      ? `0 3px 16px ${C.green}44`
                      : `0 3px 16px ${C.primary}55`,
                    border: s.final
                      ? `1px solid ${C.green}55`
                      : `1px solid ${C.accent}33`,
                  }}
                >
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 600,
                      color: C.white,
                      whiteSpace: "pre-line",
                      lineHeight: 1.3,
                    }}
                  >
                    {s.label}
                  </span>
                </div>
                <span
                  style={{
                    fontSize: 8,
                    color: s.final ? C.green : C.accent,
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                  }}
                >
                  {s.final ? "Live" : "AI Agent"}
                </span>
              </div>
            ) : (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 5,
                }}
              >
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: "50%",
                    background: `linear-gradient(135deg, ${C.amber}, ${C.amberDark})`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: `0 0 16px ${C.amber}44`,
                    border: `2px solid ${C.amberLight}55`,
                  }}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke={C.bg}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  >
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </div>
                <span
                  style={{
                    fontSize: 9,
                    color: C.amberLight,
                    fontWeight: 600,
                    textAlign: "center",
                    whiteSpace: "pre-line",
                    lineHeight: 1.3,
                    maxWidth: 65,
                  }}
                >
                  {s.label}
                </span>
                <span
                  style={{
                    fontSize: 8,
                    color: C.amber,
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                  }}
                >
                  Human
                </span>
              </div>
            )}
            {i < stages.length - 1 && (
              <svg
                width="24"
                height="10"
                viewBox="0 0 24 10"
                style={{ margin: "0 1px", flexShrink: 0 }}
              >
                <line
                  x1="0"
                  y1="5"
                  x2="18"
                  y2="5"
                  stroke={C.accent}
                  strokeWidth="1.5"
                  strokeOpacity="0.5"
                />
                <polygon
                  points="16,1.5 24,5 16,8.5"
                  fill={C.accent}
                  opacity="0.6"
                />
              </svg>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ---- Learning Loop + Escape Path indicators ----
function LoopAndEscape() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    setTimeout(() => setShow(true), 900);
  }, []);

  return (
    <div style={{ opacity: show ? 1 : 0, transition: "opacity 0.8s", marginTop: 8 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: 20,
          flexWrap: "wrap",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "8px 16px",
            borderRadius: 8,
            background: C.green + "12",
            border: `1px solid ${C.green}33`,
          }}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke={C.green}
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="M17 1l4 4-4 4" />
            <path d="M3 11V9a4 4 0 0 1 4-4h14" />
            <path d="M7 23l-4-4 4-4" />
            <path d="M21 13v2a4 4 0 0 1-4 4H3" />
          </svg>
          <span style={{ fontSize: 11, color: C.green }}>
            Learning Loop: Gates → Pattern Libraries → Improved Future Specs
          </span>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "8px 16px",
            borderRadius: 8,
            background: C.red + "12",
            border: `1px solid ${C.red}33`,
          }}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke={C.red}
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
            <line x1="12" y1="9" x2="12" y2="13" />
            <line x1="12" y1="17" x2="12.01" y2="17" />
          </svg>
          <span style={{ fontSize: 11, color: C.red }}>
            Escape Path: Production → Trace to Origin Gate → Root Cause →
            Pattern Update
          </span>
        </div>
      </div>
    </div>
  );
}

// ---- Tier Scale ----
function TierScale() {
  const tiers = [
    {
      name: "Trivial",
      color: C.trivial,
      desc: "Config, copy, dependency bumps",
      gates: "Spec gate only",
      bars: 1,
    },
    {
      name: "Standard",
      color: C.standard,
      desc: "Bug fixes, small features, integrations",
      gates: "All gates (inline arch/deploy)",
      bars: 3,
    },
    {
      name: "Complex",
      color: C.complex,
      desc: "New features, major refactors",
      gates: "All gates, full checklists",
      bars: 4,
    },
    {
      name: "Critical",
      color: C.critical,
      desc: "Security, payments, PII, core domain",
      gates: "Enhanced + 2nd reviewer",
      bars: 5,
    },
  ];

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(4,1fr)",
        gap: 10,
        margin: "16px 0",
      }}
    >
      {tiers.map((t) => (
        <div
          key={t.name}
          style={{
            background: C.bgCard,
            borderRadius: 10,
            border: `1px solid ${t.color}44`,
            padding: 14,
            textAlign: "center",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: `${t.bars * 20}%`,
              background: `linear-gradient(to top, ${t.color}18, transparent)`,
            }}
          />
          <div
            style={{
              fontSize: 13,
              fontWeight: 700,
              color: t.color,
              marginBottom: 3,
              position: "relative",
            }}
          >
            {t.name}
          </div>
          <div
            style={{
              fontSize: 9.5,
              color: C.textMuted,
              marginBottom: 6,
              position: "relative",
              lineHeight: 1.4,
            }}
          >
            {t.desc}
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 2,
              marginBottom: 4,
              position: "relative",
            }}
          >
            {Array.from({ length: t.bars }).map((_, j) => (
              <div
                key={j}
                style={{
                  width: 5,
                  height: 14 + j * 3,
                  borderRadius: 2,
                  background: t.color,
                  opacity: 0.55 + j * 0.1,
                }}
              />
            ))}
          </div>
          <div
            style={{
              fontSize: 8.5,
              color: C.textDim,
              position: "relative",
            }}
          >
            {t.gates}
          </div>
        </div>
      ))}
    </div>
  );
}

// ---- PE Portfolio Bridge ----
function PEBridge() {
  const points = [
    {
      icon: "\uD83D\uDD04",
      title: "M&A Integration",
      desc: "Pattern libraries and specs capture institutional knowledge. New teams inherit process, not tribal knowledge. Day-one productivity on integrations.",
    },
    {
      icon: "\uD83D\uDC64",
      title: "CTO Transitions",
      desc: "Gate ownership + documented patterns = transferable process. When leadership changes, the methodology and its encoded decisions persist.",
    },
    {
      icon: "\uD83D\uDCCA",
      title: "Due Diligence Signal",
      desc: "Velocity metrics (escape rate, first-pass rate, cycle time by tier) give real signal on engineering health \u2014 not vanity metrics.",
    },
  ];

  return (
    <div
      style={{
        background: C.bgCard,
        borderRadius: 12,
        border: `1px solid ${C.accent}33`,
        padding: 18,
        marginTop: 16,
      }}
    >
      <h3
        style={{
          fontSize: 13,
          fontWeight: 600,
          color: C.accentBright,
          margin: "0 0 12px",
        }}
      >
        Why This Matters for Portfolio Companies
      </h3>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: 12,
        }}
      >
        {points.map((p, i) => (
          <div
            key={i}
            style={{
              padding: "10px 12px",
              borderRadius: 8,
              background: C.primary + "15",
              border: `1px solid ${C.primary}33`,
            }}
          >
            <div style={{ fontSize: 16, marginBottom: 4 }}>{p.icon}</div>
            <div
              style={{
                fontSize: 11,
                fontWeight: 600,
                color: C.accent,
                marginBottom: 4,
              }}
            >
              {p.title}
            </div>
            <div
              style={{
                fontSize: 10.5,
                color: C.textMuted,
                lineHeight: 1.5,
              }}
            >
              {p.desc}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ---- Adoption Timeline ----
function AdoptionTimeline() {
  const phases = [
    {
      label: "Foundation",
      weeks: "Wk 1\u20132",
      desc: "Fork patterns, assign gate owners, configure agents. Zero delivery impact.",
      color: C.accent,
    },
    {
      label: "Parallel",
      weeks: "Wk 3\u20138",
      desc: "Run SDD alongside Scrum. 2\u20133 pilot specs. Sprint commitments intact.",
      color: C.green,
    },
    {
      label: "Ceremony Reduction",
      weeks: "Wk 9\u201316",
      desc: "Replace planning with spec review. Standups \u2192 exception-based.",
      color: C.amber,
    },
    {
      label: "Full SDD",
      weeks: "Ongoing",
      desc: "SDD primary process. Retained ceremonies serve SDD purposes.",
      color: C.accentBright,
    },
  ];

  return (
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
          color: C.text,
          margin: "0 0 4px",
        }}
      >
        Adoption: No Delivery Pause Required
      </h3>
      <p
        style={{
          fontSize: 10.5,
          color: C.textDim,
          margin: "0 0 12px",
        }}
      >
        SDD runs alongside existing Scrum — parallel operation keeps sprint
        commitments intact
      </p>
      <div style={{ display: "flex", gap: 6 }}>
        {phases.map((p, i) => (
          <div key={i} style={{ flex: 1, position: "relative" }}>
            <div
              style={{
                padding: "10px 10px",
                borderRadius: 8,
                background: p.color + "12",
                border: `1px solid ${p.color}33`,
                height: "100%",
              }}
            >
              <div
                style={{
                  fontSize: 10,
                  color: p.color,
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  marginBottom: 2,
                }}
              >
                {p.label}
              </div>
              <div
                style={{
                  fontSize: 9,
                  color: p.color,
                  opacity: 0.7,
                  marginBottom: 4,
                }}
              >
                {p.weeks}
              </div>
              <div
                style={{
                  fontSize: 9.5,
                  color: C.textMuted,
                  lineHeight: 1.4,
                }}
              >
                {p.desc}
              </div>
            </div>
            {i < phases.length - 1 && (
              <div
                style={{
                  position: "absolute",
                  right: -5,
                  top: "50%",
                  transform: "translateY(-50%)",
                  zIndex: 2,
                }}
              >
                <svg width="8" height="10" viewBox="0 0 8 10">
                  <polygon
                    points="0,0 8,5 0,10"
                    fill={C.textDim}
                    opacity="0.4"
                  />
                </svg>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ---- Section 1: Pipeline Architecture Tab ----
export default function PipelineTab() {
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

      {/* Core Principles */}
      <div
        style={{
          background: C.bgCard,
          borderRadius: 12,
          border: `1px solid ${C.border}`,
          padding: 18,
          marginTop: 16,
        }}
      >
        <h3
          style={{
            fontSize: 13,
            fontWeight: 600,
            color: C.accentBright,
            margin: "0 0 12px",
          }}
        >
          Core Principles
        </h3>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: 12,
          }}
        >
          {[
            {
              title: "Specification as Contract",
              desc: "AI can\u2019t infer intent. Structured specs make execution deterministic \u2014 no creative interpretation.",
            },
            {
              title: "Verification Over Trust",
              desc: "Every AI output passes human judgment gates with evidence-of-engagement requirements. Not bureaucracy \u2014 quality assurance.",
            },
            {
              title: "Self-Improving System",
              desc: "Every gate event feeds learning loops. Pattern libraries update. The methodology gets measurably better with each spec.",
            },
          ].map((x, i) => (
            <div
              key={i}
              style={{
                padding: "10px 12px",
                borderRadius: 8,
                background: C.primary + "15",
                border: `1px solid ${C.primary}33`,
              }}
            >
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 600,
                  color: C.accent,
                  marginBottom: 5,
                }}
              >
                {x.title}
              </div>
              <div
                style={{
                  fontSize: 10.5,
                  color: C.textMuted,
                  lineHeight: 1.5,
                }}
              >
                {x.desc}
              </div>
            </div>
          ))}
        </div>
      </div>

      <PEBridge />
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
