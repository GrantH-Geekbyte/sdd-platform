"use client";

import { C } from "../theme.js";

export function AdoptionTimeline() {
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
