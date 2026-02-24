import type { SpecData, LearningEvent, GateEffectivenessData } from "./_components/types";

// Data sourced from docs/sdd-presentation.jsx — velocity-baseline.md (Feb 2026)
export const specsData: SpecData[] = [
  { id: "SPEC-001", title: "Fix About Page 404", aiMin: 35, humanLow: 360, humanHigh: 510, sLow: 10, sHigh: 15, tier: "Standard", status: "Deployed", fp: null, gated: true, note: "Pre-SDD (retroactive)" },
  { id: "SPEC-002", title: "Playwright Test Framework", aiMin: 68, humanLow: 750, humanHigh: 990, sLow: 11, sHigh: 15, tier: "Standard", status: "Deployed", fp: true, gated: true },
  { id: "SPEC-003", title: "GitHub Projects Board", aiMin: 26, humanLow: 135, humanHigh: 180, sLow: 5, sHigh: 7, tier: "Trivial", status: "Deployed", fp: true, gated: true },
  { id: "SPEC-004", title: "Calibrate Playwright Tests", aiMin: 13, humanLow: 90, humanHigh: 120, sLow: 7, sHigh: 9, tier: "Trivial", status: "Deployed", fp: true, gated: true },
  { id: "SPEC-005", title: "Support Ticket Integration", aiMin: 25, humanLow: 180, humanHigh: 240, sLow: 7, sHigh: 10, tier: "Trivial", status: "Deployed", fp: true, gated: true },
  { id: "SPEC-006", title: "Work Assignment Workflow", aiMin: 26, humanLow: 150, humanHigh: 180, sLow: 6, sHigh: 7, tier: "Trivial", status: "Deployed", fp: true, gated: true },
  { id: "SPEC-007", title: "CI/CD Pipeline Integration", aiMin: 30, humanLow: 360, humanHigh: 450, sLow: 12, sHigh: 15, tier: "Standard", status: "Deployed", fp: true, gated: true },
  { id: "SPEC-008", title: "Auto-Issue on Smoke Fail", aiMin: 12, humanLow: 150, humanHigh: 210, sLow: 12, sHigh: 17, tier: "Trivial", status: "Deployed", fp: true, gated: true },
  { id: "SPEC-009", title: "Slack Notifications", aiMin: 33, humanLow: 270, humanHigh: 330, sLow: 8, sHigh: 10, tier: "Trivial", status: "Deployed", fp: true, gated: true },
  { id: "SPEC-015", title: "GA4 Integration", aiMin: 190, humanLow: 345, humanHigh: 465, sLow: 1.8, sHigh: 2.4, tier: "Standard", status: "Deployed", fp: false, gated: false, gateNote: "Arch gate present but didn\u2019t catch vercel.json config conflict across specs. Gate was weak, not skipped \u2014 review didn\u2019t verify config file interactions." },
  { id: "SPEC-016", title: "Fix Vercel Auto-Deployment", aiMin: 90, humanLow: 135, humanHigh: 210, sLow: 2, sHigh: 2.5, tier: "Standard", status: "Deployed", fp: true, gated: true, flag: "Investigation-heavy" },
  { id: "SPEC-017", title: "Remove CEO Brief Gate", aiMin: 90, humanLow: 330, humanHigh: 435, sLow: 4, sHigh: 5, tier: "Standard", status: "Deployed", fp: false, gated: true, hasCatch: true },
  { id: "SPEC-019", title: "Contact Form (Vercel+Resend)", aiMin: 225, humanLow: 345, humanHigh: 420, sLow: 1.5, sHigh: 2, tier: "Standard", status: "Deployed", fp: false, gated: false, gateNote: "Originally classified Trivial \u2014 arch gate skipped per tier rules. Spec gate missed that Vercel Forms doesn\u2019t exist. Tier later upgraded to Standard, but upstream damage was done. Only High-severity production escape came from this spec." },
  { id: "SPEC-021", title: "SDD Methodology Landing Page", aiMin: 80, humanLow: 780, humanHigh: 1080, sLow: 10, sHigh: 14, tier: "Standard", status: "Deployed", fp: true, gated: true },
];

export const learningEvents: LearningEvent[] = [
  { type: "escape", id: "INC-019-002", spec: "SPEC-019", desc: "FormData vs JSON content-type bug", gate: "QA Gate", sev: "High", impact: "Contact form broken ~12 hours" },
  { type: "escape", id: "ESC-CSS-001", spec: "Pre-SDD", desc: "Missing -webkit-backdrop-filter for Safari/iOS", gate: "QA Gate", sev: "Cosmetic", impact: "Blur effects not rendering on Safari" },
  { type: "escape", id: "ESC-CSS-002", spec: "Pre-SDD", desc: "Mobile hero layout \u2014 desktop CSS specificity leak", gate: "QA Gate", sev: "Cosmetic", impact: "Wrong order/alignment on mobile" },
  { type: "catch", id: "CATCH-014-001", spec: "SPEC-017", desc: "Missing test file update on feature removal", gate: "CI/CD", impact: "Caught pre-merge by pipeline" },
  { type: "catch", id: "CATCH-015-001", spec: "SPEC-015", desc: "vercel.json routing conflicts block deploy", gate: "Staging", impact: "Caught by smoke tests before users" },
  { type: "catch", id: "CATCH-019-001", spec: "SPEC-019", desc: "Assumed Vercel Forms existed; pivoted to serverless", gate: "Dev", impact: "Architecture pivot before implementation" },
  { type: "gap", id: "GAP-019-003", spec: "SPEC-019", desc: "API key exposure risk in conversation", gate: "Spec Gate", impact: "No NFR for secrets management" },
  { type: "gap", id: "GAP-021-001", spec: "SPEC-021", desc: "Tests run without local dev server (188 false failures)", gate: "QA Gate", impact: "Wasted debugging time" },
  { type: "gap", id: "GAP-021-002", spec: "SPEC-021", desc: "Feature branch created after implementation", gate: "Deploy Gate", impact: "Working directory conflicts" },
];

export const gateEffectiveness: GateEffectivenessData[] = [
  { gate: "Spec Gate", rate: 93, pass: "13/14", note: "Missed platform assumption (SPEC-019)" },
  { gate: "Arch Gate", rate: 100, pass: "14/14", note: "Caught routing conflicts, SEO decisions" },
  { gate: "QA Gate", rate: 79, pass: "11/14", note: "Strongest catch rate \u2014 3 pre-prod catches" },
  { gate: "Deploy Gate", rate: 86, pass: "12/14", note: "Config issues in SPEC-015/016" },
];
