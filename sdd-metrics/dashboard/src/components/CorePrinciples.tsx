"use client";

import { C } from "../theme.js";

export function CorePrinciples() {
  const principles = [
    {
      title: "Specification as Contract",
      desc: "AI can\u2019t infer intent. Structured specs make execution deterministic — no creative interpretation.",
    },
    {
      title: "Verification Over Trust",
      desc: "Every AI output passes human judgment gates with evidence-of-engagement requirements. Not bureaucracy — quality assurance.",
    },
    {
      title: "Self-Improving System",
      desc: "Every gate event feeds learning loops. Pattern libraries update. The methodology gets measurably better with each spec.",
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
        {principles.map((x, i) => (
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
  );
}
