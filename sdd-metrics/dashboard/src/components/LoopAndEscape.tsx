"use client";

import { useState } from "react";
import { C } from "../theme.js";

// WHY: See PipelineDiagram.tsx for the full rationale. Same bug class:
// useState(false) + setTimeout-driven fade-in hangs silently under Astro
// hybrid prerender + client:load. Default-true state renders immediately
// on SSR and client paths. ESC-REACT-001 in the downstream consumer.

export function LoopAndEscape() {
  const [show] = useState(true);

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
