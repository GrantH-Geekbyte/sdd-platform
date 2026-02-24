import { C } from "./theme";

export default function Footer() {
  return (
    <div
      style={{
        borderTop: `1px solid ${C.border}`,
        padding: "14px 28px",
        textAlign: "center",
        background: C.bgCard,
      }}
    >
      <span style={{ fontSize: 9.5, color: C.textDim }}>
        Confidential · GeekByte LLC © 2026 · Spec-Driven Development is
        proprietary methodology of GeekByte LLC
      </span>
    </div>
  );
}
