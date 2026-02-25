"use client";

import { C } from "../theme.js";

export function TierScale() {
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
