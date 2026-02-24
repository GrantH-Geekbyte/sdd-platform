"use client";

import { C, tierColor, fmt, fmtRange } from "./theme";
import { Card, TierBadge, Tooltip } from "./shared";
import type { SpecData, LearningEvent, GateEffectivenessData } from "./types";

interface MetricsTabProps {
  specsData: SpecData[];
  learningEvents: LearningEvent[];
  gateEffectiveness: GateEffectivenessData[];
}

// ---- Gate Correlation ----
function GateCorrelation({ specsData }: { specsData: SpecData[] }) {
  const gated = specsData.filter((s) => s.gated);
  const skipped = specsData.filter((s) => !s.gated);
  const avg = (arr: SpecData[]) =>
    arr.reduce((a, s) => a + (s.sLow + s.sHigh) / 2, 0) / arr.length;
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
            avg speedup (range 4\u201317x)
          </div>
          <div
            style={{
              fontSize: 10,
              color: C.greenDark,
              marginTop: 7,
              fontWeight: 600,
            }}
          >
            Escapes (High+): 0
          </div>
        </div>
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
            avg speedup (range 1.5\u20132.4x)
          </div>
          <div
            style={{
              fontSize: 10,
              color: C.redDark,
              marginTop: 7,
              fontWeight: 600,
            }}
          >
            1 High escape (FormData bug)
          </div>
        </div>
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
      <p
        style={{
          fontSize: 10,
          color: C.textDim,
          textAlign: "center",
          margin: "6px 0 0",
          lineHeight: 1.5,
          fontStyle: "italic",
        }}
      >
        &ldquo;Skipped/Weak&rdquo; includes: under-classification bypassing
        gates (SPEC-019 was Trivial → arch gate skipped) and gate reviews that
        didn&apos;t catch cross-spec config interactions (SPEC-015). Both
        generated learning events that updated patterns.
      </p>
    </div>
  );
}

// ---- Standard Tier Breakout ----
function StandardTierBreakout({ specsData }: { specsData: SpecData[] }) {
  const standard = specsData.filter((s) => s.tier === "Standard");
  const trivial = specsData.filter((s) => s.tier === "Trivial");
  const avgStd =
    standard.reduce((a, s) => a + (s.sLow + s.sHigh) / 2, 0) / standard.length;
  const avgTriv =
    trivial.reduce((a, s) => a + (s.sLow + s.sHigh) / 2, 0) / trivial.length;
  const stdFP = standard.filter((s) => s.fp === true).length;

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
          margin: "0 0 4px",
        }}
      >
        Speedup by Tier — The Real Engineering Story
      </h3>
      <p style={{ fontSize: 10, color: C.textDim, margin: "0 0 14px" }}>
        Standard tier represents meaningful engineering work. Trivial tier is
        pipeline setup and config.
      </p>
      <div style={{ display: "flex", gap: 14 }}>
        <div
          style={{
            flex: 1,
            padding: 14,
            borderRadius: 10,
            background: C.standard + "12",
            border: `1px solid ${C.standard}40`,
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontSize: 10,
              color: C.standard,
              textTransform: "uppercase",
              letterSpacing: "0.06em",
              marginBottom: 4,
              fontWeight: 600,
            }}
          >
            Standard ({standard.length} specs)
          </div>
          <div style={{ fontSize: 30, fontWeight: 800, color: C.standard }}>
            {avgStd.toFixed(1)}x
          </div>
          <div style={{ fontSize: 10, color: C.textMuted, marginTop: 3 }}>
            avg speedup (1.5\u201315x range)
          </div>
          <div style={{ fontSize: 10, color: C.textDim, marginTop: 6 }}>
            {stdFP}/{standard.length} first-pass (
            {((stdFP / standard.length) * 100).toFixed(0)}%)
          </div>
          <div
            style={{
              fontSize: 9.5,
              color: C.textDim,
              marginTop: 3,
              fontStyle: "italic",
            }}
          >
            Includes test frameworks, CI/CD, integrations, landing pages
          </div>
        </div>
        <div
          style={{
            flex: 1,
            padding: 14,
            borderRadius: 10,
            background: C.trivial + "12",
            border: `1px solid ${C.trivial}40`,
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontSize: 10,
              color: C.trivial,
              textTransform: "uppercase",
              letterSpacing: "0.06em",
              marginBottom: 4,
              fontWeight: 600,
            }}
          >
            Trivial ({trivial.length} specs)
          </div>
          <div style={{ fontSize: 30, fontWeight: 800, color: C.trivial }}>
            {avgTriv.toFixed(1)}x
          </div>
          <div style={{ fontSize: 10, color: C.textMuted, marginTop: 3 }}>
            avg speedup (5\u201317x range)
          </div>
          <div style={{ fontSize: 10, color: C.textDim, marginTop: 6 }}>
            6/6 first-pass (100%)
          </div>
          <div
            style={{
              fontSize: 9.5,
              color: C.textDim,
              marginTop: 3,
              fontStyle: "italic",
            }}
          >
            GitHub config, labels, templates, workflow setup
          </div>
        </div>
      </div>
    </div>
  );
}

// ---- Speedup Chart ----
function SpeedupChart({ specsData }: { specsData: SpecData[] }) {
  const sorted = [...specsData].sort(
    (a, b) => (b.sLow + b.sHigh) / 2 - (a.sLow + a.sHigh) / 2
  );
  const max = Math.max(...specsData.map((s) => s.sHigh));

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
          \u26A0 = gates skipped/weak (hover for detail)
        </span>
      </p>
      {sorted.map((s) => {
        const avg = (s.sLow + s.sHigh) / 2;
        const w = (avg / max) * 100;
        const tc = tierColor(s.tier);
        const barC = s.gated ? tc : C.red + "AA";
        return (
          <div
            key={s.id}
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
              {s.id}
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
                  {s.sLow === s.sHigh
                    ? `${s.sLow}x`
                    : `${s.sLow}\u2013${s.sHigh}x`}
                </span>
              </div>
            </div>
            <TierBadge tier={s.tier} small />
            {!s.gated && (
              <Tooltip
                text={s.gateNote || "Gates skipped or weak enforcement"}
              >
                <span
                  style={{ fontSize: 9, color: C.red, fontWeight: 600 }}
                >
                  \u26A0
                </span>
              </Tooltip>
            )}
          </div>
        );
      })}
    </div>
  );
}

// ---- Time Comparison ----
function TimeComparison({ specsData }: { specsData: SpecData[] }) {
  const maxH = Math.max(...specsData.map((s) => s.humanHigh));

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
      {specsData.map((s) => (
        <div
          key={s.id}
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
            {s.id}
          </div>
          <div style={{ flex: 1, position: "relative", height: 16 }}>
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                height: "100%",
                width: `${(s.humanHigh / maxH) * 100}%`,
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
                width: `${Math.max((s.aiMin / maxH) * 100, 0.5)}%`,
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
            {fmt(s.aiMin)}
          </div>
        </div>
      ))}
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
      <div
        style={{
          marginTop: 10,
          padding: "8px 10px",
          borderRadius: 6,
          background: C.primary + "12",
          border: `1px solid ${C.primary}25`,
        }}
      >
        <p
          style={{
            fontSize: 9.5,
            color: C.textDim,
            lineHeight: 1.5,
            margin: 0,
          }}
        >
          <span style={{ fontWeight: 600, color: C.textMuted }}>
            Methodology note:
          </span>{" "}
          Human estimates based on detailed task breakdowns assuming focused,
          uninterrupted work by an experienced developer. Organizational
          overhead (context-switching, reviews, meetings) typically adds
          1.5\u20132x — making these baselines conservative.
        </p>
      </div>
    </div>
  );
}

// ---- Gate Effectiveness Chart ----
function GateEffectivenessChart({
  gateEffectiveness,
}: {
  gateEffectiveness: GateEffectivenessData[];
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
      {gateEffectiveness.map((g) => {
        const barC =
          g.rate >= 90 ? C.green : g.rate >= 80 ? C.amber : C.red;
        return (
          <div key={g.gate} style={{ marginBottom: 10 }}>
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
                {g.gate}
              </span>
              <span
                style={{
                  fontSize: 11,
                  color: barC,
                  fontWeight: 700,
                  fontFamily: "monospace",
                }}
              >
                {g.pass} ({g.rate}%)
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
                  width: `${g.rate}%`,
                  background: `linear-gradient(90deg, ${barC}CC, ${barC})`,
                  borderRadius: 4,
                  transition: "width 0.8s ease-out",
                }}
              />
            </div>
            <div style={{ fontSize: 9.5, color: C.textDim }}>{g.note}</div>
          </div>
        );
      })}
    </div>
  );
}

// ---- Learning Events ----
function LearningEventsSection({
  learningEvents,
}: {
  learningEvents: LearningEvent[];
}) {
  const cfg: Record<
    string,
    { label: string; color: string; icon: string }
  > = {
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
          const n = learningEvents.filter((e) => e.type === k).length;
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
              <div
                style={{ fontSize: 20, fontWeight: 700, color: v.color }}
              >
                {n}
              </div>
              <div
                style={{ fontSize: 9, color: v.color, opacity: 0.85 }}
              >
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
        {learningEvents.map((ev) => {
          const c = cfg[ev.type];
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
                  {ev.spec !== "\u2014" && (
                    <span style={{ fontSize: 8.5, color: C.textDim }}>
                      ({ev.spec})
                    </span>
                  )}
                  {ev.sev && (
                    <span
                      style={{
                        fontSize: 8,
                        padding: "0px 5px",
                        borderRadius: 3,
                        background:
                          ev.sev === "High"
                            ? C.red + "22"
                            : C.textDim + "22",
                        color:
                          ev.sev === "High" ? C.red : C.textDim,
                      }}
                    >
                      {ev.sev}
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
                  {ev.desc}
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

// ---- Limitations ----
function Limitations() {
  return (
    <div
      style={{
        background: C.bgCard,
        borderRadius: 12,
        border: `1px solid ${C.amber}33`,
        padding: 18,
        marginTop: 16,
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
        What We Haven&apos;t Proven Yet
      </h3>
      <p
        style={{
          fontSize: 10.5,
          color: C.textDim,
          margin: "0 0 12px",
        }}
      >
        Intellectual honesty about where validation stands — and the roadmap
        to close gaps.
      </p>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: 10,
        }}
      >
        {[
          {
            gap: "Complex / Critical Tiers",
            detail:
              "All 14 validated specs are Trivial or Standard. The tiers where gate discipline matters most are untested.",
            path: "First portfolio pilot targets Complex-tier work.",
          },
          {
            gap: "Team-Scale Execution",
            detail:
              "Validation is solo operator on a greenfield marketing site. Multi-developer, multi-gate-owner dynamics are unproven.",
            path: "Gate ownership model and role mapping designed for teams from day one.",
          },
          {
            gap: "Legacy Codebase",
            detail:
              "Greenfield work avoids existing tech debt, tribal knowledge gaps, and cross-team dependencies.",
            path: "Pattern libraries capture institutional knowledge \u2014 designed for exactly this problem.",
          },
        ].map((l, i) => (
          <div
            key={i}
            style={{
              padding: "10px 12px",
              borderRadius: 8,
              background: C.amber + "08",
              border: `1px solid ${C.amber}22`,
            }}
          >
            <div
              style={{
                fontSize: 11,
                fontWeight: 600,
                color: C.amberLight,
                marginBottom: 4,
              }}
            >
              {l.gap}
            </div>
            <div
              style={{
                fontSize: 10,
                color: C.textMuted,
                lineHeight: 1.5,
                marginBottom: 6,
              }}
            >
              {l.detail}
            </div>
            <div
              style={{ fontSize: 9.5, color: C.green, lineHeight: 1.4 }}
            >
              → {l.path}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ---- Metrics Table ----
function MetricsTable({ specsData }: { specsData: SpecData[] }) {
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
        Full Spec Metrics — 14 Deployed Specs in 17 Days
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
          {specsData.map((s, i) => {
            const avg = (s.sLow + s.sHigh) / 2;
            return (
              <tr
                key={s.id}
                style={{
                  borderBottom: `1px solid ${C.border}22`,
                  background:
                    i % 2 === 0 ? "transparent" : C.bg + "44",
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
                  {s.id}
                </td>
                <td
                  style={{
                    padding: "6px 8px",
                    color: C.text,
                  }}
                >
                  {s.title}
                </td>
                <td
                  style={{
                    padding: "6px 8px",
                    color: C.text,
                    fontFamily: "monospace",
                  }}
                >
                  {fmt(s.aiMin)}
                </td>
                <td
                  style={{
                    padding: "6px 8px",
                    color: C.textMuted,
                    fontFamily: "monospace",
                  }}
                >
                  {fmtRange(s.humanLow, s.humanHigh)}
                </td>
                <td
                  style={{
                    padding: "6px 8px",
                    fontWeight: 700,
                    fontFamily: "monospace",
                    color: !s.gated
                      ? C.amber
                      : avg >= 7
                        ? C.green
                        : C.text,
                  }}
                >
                  {s.sLow === s.sHigh
                    ? `${s.sLow}x`
                    : `${s.sLow}\u2013${s.sHigh}x`}
                  {!s.gated && (
                    <Tooltip
                      text={
                        s.gateNote ||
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
                        \u26A0
                      </span>
                    </Tooltip>
                  )}
                </td>
                <td style={{ padding: "6px 8px" }}>
                  <TierBadge tier={s.tier} small />
                </td>
                <td
                  style={{
                    padding: "6px 8px",
                    color:
                      s.fp === true
                        ? C.green
                        : s.fp === false
                          ? C.amber
                          : C.textDim,
                    fontSize: 10,
                  }}
                >
                  {s.fp === true
                    ? "Yes"
                    : s.fp === false
                      ? "No"
                      : "N/A"}
                </td>
                <td
                  style={{
                    padding: "6px 8px",
                    color:
                      s.status === "Deployed" ? C.green : C.text,
                    fontSize: 10,
                  }}
                >
                  {s.status}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

// ---- Key Findings ----
function KeyFindings() {
  const findings = [
    {
      label: "Standard tier averages 6x on real engineering work",
      detail:
        "Test frameworks, CI/CD pipelines, integrations, landing pages. Investigation-heavy specs (debugging, env issues) pull the average down; greenfield features hit 10\u201315x.",
      color: C.accent,
    },
    {
      label: "Trivial specs are reliable and fast",
      detail:
        "100% first-pass, 8\u201310x avg. Pipeline overhead is minimal \u2014 but these aren\u2019t the specs that test the methodology.",
      color: C.green,
    },
    {
      label: "Gate enforcement is the variable that matters",
      detail:
        "Not AI model quality, not developer skill \u2014 gate discipline. Enforced gates avg 9x with zero High+ escapes. Weak gates avg 1.8x with the only functional production escape.",
      color: C.amberLight,
    },
    {
      label: "Investigation resists speedup",
      detail:
        "When the bottleneck is understanding an environment (Vercel config, deployment debugging), AI speed gains are modest (1.5\u20132.5x). The methodology surfaces this honestly.",
      color: C.amber,
    },
    {
      label: "The system catches its own failures",
      detail:
        "3 pre-production catches, 3 process gaps documented, 2 pattern updates applied. Every event made the next spec better.",
      color: C.green,
    },
  ];

  return (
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
          color: C.text,
          margin: "0 0 12px",
        }}
      >
        Key Findings
      </h3>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 8,
        }}
      >
        {findings.map((f, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              gap: 10,
              alignItems: "flex-start",
            }}
          >
            <div
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: f.color,
                marginTop: 5,
                flexShrink: 0,
              }}
            />
            <div>
              <span
                style={{
                  fontSize: 11.5,
                  color: C.white,
                  fontWeight: 600,
                }}
              >
                {f.label}:{" "}
              </span>
              <span
                style={{
                  fontSize: 11.5,
                  color: C.textMuted,
                  lineHeight: 1.5,
                }}
              >
                {f.detail}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ---- Section 2: Validation Metrics Tab ----
export default function MetricsTab({
  specsData,
  learningEvents,
  gateEffectiveness,
}: MetricsTabProps) {
  const totalAi = specsData.reduce((a, s) => a + s.aiMin, 0);
  const totalHuLo = specsData.reduce((a, s) => a + s.humanLow, 0);
  const totalHuHi = specsData.reduce((a, s) => a + s.humanHigh, 0);
  const avgSpd =
    specsData.reduce((a, s) => a + (s.sLow + s.sHigh) / 2, 0) /
    specsData.length;
  const highEscapes = learningEvents.filter(
    (e) => e.type === "escape" && e.sev !== "Cosmetic"
  ).length;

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
          GeekByte Dogfooding Metrics
        </h2>
        <p
          style={{
            fontSize: 13,
            color: C.textMuted,
            margin: "6px 0 0",
          }}
        >
          SDD validated on geekbyte.biz — 14 specs deployed in 17 days
        </p>
      </div>

      {/* Summary cards */}
      <div
        style={{
          display: "flex",
          gap: 10,
          marginBottom: 16,
          flexWrap: "wrap",
        }}
      >
        <Card
          label="Specs Deployed"
          value="14"
          sub="17 days \u00B7 ~0.82 specs/day"
          color={C.accentBright}
          icon="\uD83D\uDCCB"
        />
        <Card
          label="Aggregate Speedup"
          value={`${avgSpd.toFixed(1)}x`}
          sub="Range: 1.5\u201317x"
          color={C.green}
          icon="\u26A1"
        />
        <Card
          label="Total AI Time"
          value={fmt(totalAi)}
          sub={`vs ${fmtRange(totalHuLo, totalHuHi)} human est.`}
          color={C.accent}
          icon="\uD83E\uDD16"
        />
        <Card
          label="Escape Rate (High+)"
          value={`${((highEscapes / 14) * 100).toFixed(1)}%`}
          sub={`${highEscapes} of 14 \u00B7 2 cosmetic excluded`}
          color={highEscapes <= 1 ? C.green : C.amber}
          icon="\uD83D\uDEE1\uFE0F"
        />
      </div>

      <GateCorrelation specsData={specsData} />
      <StandardTierBreakout specsData={specsData} />
      <SpeedupChart specsData={specsData} />

      {/* Time Comparison + Gate Effectiveness side by side */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 12,
          marginBottom: 16,
        }}
      >
        <TimeComparison specsData={specsData} />
        <GateEffectivenessChart gateEffectiveness={gateEffectiveness} />
      </div>

      {/* Learning Events + Honest Story / Validation Roadmap */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 12,
          marginBottom: 0,
        }}
      >
        <LearningEventsSection learningEvents={learningEvents} />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 12,
          }}
        >
          {/* Honest Story */}
          <div
            style={{
              background: C.bgCard,
              borderRadius: 12,
              border: `1px solid ${C.border}`,
              padding: 18,
              flex: 1,
            }}
          >
            <h3
              style={{
                fontSize: 13,
                fontWeight: 600,
                color: C.text,
                margin: "0 0 8px",
              }}
            >
              The Honest Story
            </h3>
            <p
              style={{
                fontSize: 11,
                color: C.textMuted,
                lineHeight: 1.6,
                margin: 0,
              }}
            >
              SDD doesn&apos;t hide failures.{" "}
              <span style={{ color: C.white, fontWeight: 500 }}>
                1.5x to 17x
              </span>{" "}
              range proves the measurement captures real friction, not just
              best cases. Investigation-heavy specs drag the average down —
              and that&apos;s the point. When the methodology surfaces where
              AI struggles, it creates actionable intelligence for process
              improvement.
            </p>
            <p
              style={{
                fontSize: 11,
                color: C.textMuted,
                lineHeight: 1.6,
                margin: "8px 0 0",
              }}
            >
              <span style={{ color: C.amberLight, fontWeight: 500 }}>
                3 production escapes
              </span>{" "}
              — 1 functional (High), 2 cosmetic. All traced to root cause.
              All generated pattern updates. The methodology works{" "}
              <em>because</em> it measures honestly.
            </p>
          </div>

          {/* Validation Roadmap */}
          <div
            style={{
              background: C.bgCard,
              borderRadius: 12,
              border: `1px solid ${C.green}33`,
              padding: 18,
            }}
          >
            <h3
              style={{
                fontSize: 13,
                fontWeight: 600,
                color: C.green,
                margin: "0 0 8px",
              }}
            >
              From Validation to Portfolio
            </h3>
            <div
              style={{
                display: "flex",
                gap: 6,
                marginBottom: 10,
              }}
            >
              {[
                {
                  label: "Solo Greenfield",
                  status: "Proven",
                  color: C.green,
                },
                {
                  label: "Team Greenfield",
                  status: "Next",
                  color: C.amber,
                },
                {
                  label: "Team + Legacy",
                  status: "Planned",
                  color: C.textDim,
                },
                {
                  label: "Enterprise",
                  status: "Target",
                  color: C.textDim,
                },
              ].map((s, i) => (
                <div key={i} style={{ flex: 1, textAlign: "center" }}>
                  <div
                    style={{
                      height: 4,
                      borderRadius: 2,
                      background: s.color,
                      opacity: s.status === "Proven" ? 1 : 0.35,
                      marginBottom: 5,
                    }}
                  />
                  <div
                    style={{
                      fontSize: 9,
                      fontWeight: 600,
                      color: s.color,
                    }}
                  >
                    {s.label}
                  </div>
                  <div
                    style={{
                      fontSize: 8,
                      color:
                        s.status === "Proven" ? s.color : C.textDim,
                      marginTop: 2,
                    }}
                  >
                    {s.status}
                  </div>
                </div>
              ))}
            </div>
            <p
              style={{
                fontSize: 10,
                color: C.textMuted,
                lineHeight: 1.5,
                margin: 0,
              }}
            >
              Architecture designed for teams from day one: gate ownership
              model, pattern libraries, role mapping, Scrum migration path.
              Portfolio pilot validates the scaling story.
            </p>
          </div>
        </div>
      </div>

      <MetricsTable specsData={specsData} />
      <KeyFindings />
      <Limitations />

      {/* Engagement footer */}
      <div
        style={{
          marginTop: 16,
          padding: "14px 18px",
          borderRadius: 10,
          background: `linear-gradient(90deg, ${C.primary}22, ${C.accent}11)`,
          border: `1px solid ${C.accent}33`,
          textAlign: "center",
        }}
      >
        <p
          style={{
            fontSize: 12,
            color: C.text,
            margin: 0,
            lineHeight: 1.6,
          }}
        >
          <span
            style={{ fontWeight: 600, color: C.accentBright }}
          >
            GeekByte provides advisory guidance and technical leadership
          </span>{" "}
          — your team implements, we show them what good looks like.
          <span style={{ color: C.textMuted }}>
            {" "}
            4 exits, 27+ M&A integrations as CTO/SVP at PE portfolio
            companies.
          </span>
        </p>
      </div>
    </div>
  );
}
