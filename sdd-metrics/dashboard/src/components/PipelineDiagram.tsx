"use client";

import { useState } from "react";
import { C } from "../theme.js";

// WHY: `show` is kept as state (initialized to true) so consumers can later
// re-introduce an entry animation if they want it, without rewriting the JSX.
// The previous pattern was `useState(false) + useEffect(() => setTimeout(
// setShow(true), 200))` to fade the diagram in on mount. That pattern hangs
// silently at opacity:0 when the component is rendered under Astro hybrid
// prerender + `client:load` hydration — SSR serializes the false state and
// the post-hydration setTimeout doesn't reliably re-fire the state update.
// Result: the diagram never appears for the user. See ESC-REACT-001 in the
// downstream consumer (geekbyte.biz) for the full diagnosis. Default-true
// state renders the diagram immediately on both SSR and client paths.

export function PipelineDiagram() {
  const [show] = useState(true);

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
