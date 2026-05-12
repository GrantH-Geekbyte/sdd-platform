// WHY: Inline styles used throughout the dashboard to match the reference design
// (docs/sdd-presentation.jsx). Porting 790 lines of inline styles to Tailwind
// would be a rewrite, not a port. See SPEC-002 Risk 3.

export const C = {
  bg: "#0B1120",
  bgCard: "#111827",
  border: "#1E3A5F",
  primary: "#1F4E79",
  primaryMed: "#2E75B6",
  accent: "#4A90D9",
  accentBright: "#60A5FA",
  amber: "#F59E0B",
  amberDark: "#D97706",
  amberLight: "#FCD34D",
  green: "#10B981",
  greenDark: "#059669",
  red: "#EF4444",
  redDark: "#DC2626",
  text: "#E2E8F0",
  textMuted: "#94A3B8",
  textDim: "#64748B",
  white: "#FFFFFF",
  trivial: "#6B7280",
  standard: "#2E75B6",
  complex: "#F97316",
  critical: "#EF4444",
} as const;

export const FONT_STACK =
  "'Geist','SF Pro Display',-apple-system,BlinkMacSystemFont,sans-serif";

export function tierColor(tier: string): string {
  const map: Record<string, string> = {
    trivial: C.trivial,
    standard: C.standard,
    complex: C.complex,
    critical: C.critical,
    // WHY: Also match capitalized versions for display values
    Trivial: C.trivial,
    Standard: C.standard,
    Complex: C.complex,
    Critical: C.critical,
  };
  return map[tier] || C.textDim;
}

export function fmt(minutes: number): string {
  if (minutes >= 60) {
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return m ? `${h}h ${m}m` : `${h}h`;
  }
  return `${minutes}m`;
}

export function fmtRange(lo: number, hi: number): string {
  const f = (m: number) => {
    const h = m / 60;
    return h % 1 === 0 ? `${h}` : `${h.toFixed(1)}`;
  };
  return `${f(lo)}\u2013${f(hi)}h`;
}
