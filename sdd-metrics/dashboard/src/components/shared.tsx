"use client";

import { useState } from "react";
import { C, tierColor } from "../theme.js";

export function TierBadge({ tier, small }: { tier: string; small?: boolean }) {
  const c = tierColor(tier);
  return (
    <span
      style={{
        display: "inline-block",
        padding: small ? "1px 7px" : "2px 10px",
        borderRadius: 4,
        fontSize: small ? 9 : 11,
        fontWeight: 600,
        letterSpacing: "0.05em",
        textTransform: "uppercase",
        background: c + "22",
        color: c,
        border: `1px solid ${c}44`,
      }}
    >
      {tier}
    </span>
  );
}

export function Tooltip({
  children,
  text,
}: {
  children: React.ReactNode;
  text: string;
}) {
  const [show, setShow] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleEnter = (e: React.MouseEvent<HTMLSpanElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPos({ x: rect.left + rect.width / 2, y: rect.top });
    setShow(true);
  };

  return (
    <span
      onMouseEnter={handleEnter}
      onMouseLeave={() => setShow(false)}
      style={{
        cursor: "help",
        position: "relative",
        display: "inline-flex",
        alignItems: "center",
      }}
    >
      {children}
      {show && (
        <span
          style={{
            position: "fixed",
            left: Math.min(
              Math.max(pos.x - 150, 8),
              typeof window !== "undefined" ? window.innerWidth - 320 : 600
            ),
            top: pos.y - 8,
            transform: "translateY(-100%)",
            zIndex: 9999,
            width: 300,
            padding: "10px 14px",
            borderRadius: 8,
            background: "#1a2332",
            border: `1px solid ${C.amber}55`,
            color: C.text,
            fontSize: 11,
            lineHeight: 1.5,
            boxShadow: "0 8px 24px rgba(0,0,0,0.5)",
            pointerEvents: "none",
          }}
        >
          <span
            style={{
              display: "block",
              fontWeight: 600,
              color: C.amberLight,
              marginBottom: 4,
              fontSize: 10,
              textTransform: "uppercase",
              letterSpacing: "0.06em",
            }}
          >
            Gate Discipline Note
          </span>
          {text}
        </span>
      )}
    </span>
  );
}

export function Card({
  label,
  value,
  sub,
  color,
  icon,
}: {
  label: string;
  value: string;
  sub?: string;
  color?: string;
  icon?: string;
}) {
  return (
    <div
      style={{
        background: C.bgCard,
        border: `1px solid ${C.border}`,
        borderRadius: 12,
        padding: "18px 20px",
        flex: 1,
        minWidth: 160,
      }}
    >
      <div
        style={{
          fontSize: 11,
          color: C.textMuted,
          textTransform: "uppercase",
          letterSpacing: "0.08em",
          marginBottom: 6,
        }}
      >
        {icon && <span style={{ marginRight: 5 }}>{icon}</span>}
        {label}
      </div>
      <div
        style={{
          fontSize: 28,
          fontWeight: 700,
          color: color || C.white,
          lineHeight: 1.1,
        }}
      >
        {value}
      </div>
      {sub && (
        <div style={{ fontSize: 11, color: C.textDim, marginTop: 5 }}>
          {sub}
        </div>
      )}
    </div>
  );
}
