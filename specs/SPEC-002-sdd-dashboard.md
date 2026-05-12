---
spec_id: SPEC-002
title: SDD Dashboard — Full Visual Implementation
version: 1.0
status: draft
complexity_tier: complex
first_pass_gate: n/a
last_updated: 2026-02-24
---

# SPEC-002: SDD Dashboard — Full Visual Implementation

## Summary

Build the SDD metrics dashboard as a Next.js App Router page at `/sdd/dashboard`,
matching the reference design in `docs/sdd-presentation.jsx`. The dashboard has
two tabs — Pipeline Architecture and Validation Metrics — with a dark theme,
animated pipeline diagram, data-driven charts, and GeekByte branding. This also
sets up the Next.js application at the project root (Phase 1 of the product roadmap).

## Decision Rationale

<!-- WHY: The reference component (790 lines, PE CTO meeting presentation) proves
the visual design and information architecture. Porting it to a proper Next.js
app gives us:
1. A real URL at /sdd/dashboard to show prospects
2. Production-ready SSR with Vercel deployment path
3. The foundation for all future SDD Platform pages (docs, AI advisory, etc.)
4. Data-driven rendering from MetricsReport instead of hardcoded arrays -->

## Scope

### In Scope
- **Next.js App Router setup** at project root (package.json, next.config.ts, tsconfig,
  Tailwind config, root layout, robots noindex)
- **Dashboard page** at `app/sdd/dashboard/page.tsx`
- **Dashboard components** collocated at `app/sdd/dashboard/_components/`:
  - `theme.ts` — color constants, font stack, style helpers
  - `types.ts` — DashboardProps, SpecAnnotation interfaces
  - `shared.tsx` — Card, TierBadge, Tooltip reusable components
  - `Header.tsx` — branded header, AI Productivity Paradox banner, tab navigation
  - `PipelineTab.tsx` — Pipeline Architecture tab (Section 1)
  - `MetricsTab.tsx` — Validation Metrics tab (Section 2)
  - `SddDashboard.tsx` — main client component (tab state, composition)
  - `Footer.tsx` — engagement banner + confidential notice
- **Static data file** — GeekByte dogfooding metrics from reference translated to
  MetricsReport format + annotations map
- **All 15+ visual sections** from the reference (see Detailed Requirements below)

### Out of Scope
- Database integration (static data for now)
- Authentication
- API routes for dynamic data loading
- Mobile-responsive layout (desktop-first, 1100px+ width)
- Tailwind usage in the dashboard (inline styles to match reference)
- Changes to sdd-metrics parser or data contract

## Detailed Requirements

### Visual Design (from reference)
- Background: #0B1120
- Card backgrounds: #111827, borders: #1E3A5F, border-radius: 12px
- Colors: primary #1F4E79, accent #4A90D9/#60A5FA, amber #F59E0B, green #10B981, red #EF4444
- Text: #E2E8F0 (primary), #94A3B8 (muted), #64748B (dim)
- Font: 'Geist','SF Pro Display',-apple-system,BlinkMacSystemFont,sans-serif
- Inline React styles throughout (matching reference pattern)

### Header
- Top bar: "GeekByte LLC — Technical Leadership Advisory"
- Title: "Spec-Driven Development" / subtitle: "An AI-native methodology..."
- Version/date top-right
- AI Productivity Paradox banner (amber/red gradient)
- Tab buttons with active state (filled bg, border trick)

### Pipeline Architecture Tab
1. Animated pipeline diagram — 9 stages (AI blue boxes + human amber gate circles + arrows)
2. Learning Loop + Escape Path indicators
3. Tier Scale — 4 cards with ascending bar visualization
4. Core Principles — 3-card grid
5. PE Portfolio Bridge — "Why This Matters for Portfolio Companies" 3-card grid
6. Adoption Timeline — 4-phase connected timeline
7. Core Insight callout — amber-highlighted

### Validation Metrics Tab (data-driven from MetricsReport)
1. Summary cards — deployed specs, aggregate speedup (midpoint), total AI time, escape rate
2. Gate Correlation centerpiece — gated vs ungated specs side-by-side
3. Standard Tier Breakout — Standard vs Trivial comparison
4. Speedup Chart — horizontal bars, deployed only, sorted, tier-colored, gate warning tooltips
5. Time Comparison — dual bars (AI vs human) + methodology note
6. Gate Effectiveness — progress bars, colored by threshold (green >90%, amber >80%, red <80%)
7. Learning Events — cards grouped by type (escape/catch/gap), colored icons, no parser warnings
8. Honest Story — narrative card with computed escape/range numbers
9. Validation Roadmap — 4-stage progress (Solo Greenfield proven → Enterprise target)
10. Metrics Table — dark themed, alternating rows, tier badges, monospace numbers
11. Key Findings — 5 bullets with colored dots
12. Limitations — "What We Haven't Proven Yet" 3-column amber card
13. Engagement Footer — gradient banner

### Data Handling
- MetricsReport consumed as prop from static data file
- `annotations` prop (Record<string, SpecAnnotation>) for editorial overrides:
  - `gated` (boolean) — whether gates were properly enforced
  - `gateNote` (string) — tooltip text for gate-discipline issues
  - `note` (string) — general annotation
  - `flag` (string) — e.g., "Investigation-heavy"
- GeekByte narrative text (header, footer, paradox, key findings, limitations) hardcoded
- All metrics numbers computed from MetricsReport, never hardcoded

## Acceptance Criteria

1. `npm run dev` starts Next.js dev server
2. `http://localhost:3000/sdd/dashboard` renders the dashboard
3. Pipeline Architecture tab displays all 7 sections with animations
4. Validation Metrics tab displays all 13 sections with correct computed data
5. Hover tooltips work on gate-warning specs (SPEC-015, SPEC-019)
6. Dark theme matches reference color scheme
7. `npm run build` produces a successful Next.js production build
8. `cd sdd-metrics && npm test` still passes (no parser changes)
9. robots.txt has noindex directive

## Effort Comparison

| Stage | AI Time (Actual) | Human Estimate | Human Breakdown |
|-------|------------------|----------------|-----------------|
| **Spec Writing** | TBD | 1-1.5 hours | Analyze reference (30m), write spec (20m), review (15m) |
| **Architecture Review** | TBD | 1-2 hours | Validate Next.js setup approach (30m), review component structure (30m), data flow review (30m) |
| **Implementation + Test** | TBD | 16-24 hours | Next.js setup (2h), theme+shared (1h), Pipeline tab (4h), Metrics tab (6h), header/footer (1h), data file (1h), integration+debug (3h) |
| **Deployment** | TBD | 30-45 min | Verify build (15m), verify all sections render (15m) |
| **Total** | TBD | 19-28 hours | **AI Speedup: TBD** |

## Risk Register

### Risk 1: No dashboard tests (Accepted)
The dashboard is a visual presentation component. Meaningful tests require jsdom + React
Testing Library setup. For this v1 visual port, **visual verification at Deployment Gate**
is more valuable than automated component tests. If the dashboard grows interactive features
(filters, user input), tests should be added as a follow-up spec.

### Risk 2: sdd-metrics dependency mechanism (Mitigated)
The spec references sdd-metrics for TypeScript types but doesn't specify how. **Resolution:**
Use `file:./sdd-metrics` dependency in root package.json. This gives the Next.js app access
to the parser types without npm publishing. If this causes build issues, fall back to a
TypeScript path alias in tsconfig.json pointing to `sdd-metrics/parser/src/types.ts`.

### Risk 3: Inline styles deviate from Tailwind convention (Accepted)
CLAUDE.md says "Tailwind CSS for styling." This spec uses inline React styles for the
dashboard. **Rationale:** The reference is 790 lines of inline styles. Porting to Tailwind
would be a rewrite, not a port — doubling implementation time with no visual benefit. The
dashboard is a self-contained presentation component. Code will include a `// WHY:` comment
explaining the deviation. Tailwind remains installed for all future non-dashboard pages.

### Risk 4: Next.js at root changes repo structure (Low risk)
Adding Next.js files (package.json, app/, node_modules/) alongside existing governance/,
specs/, sdd-metrics/ directories. **Mitigation:** Solo operator on a feature branch.
Rollback = don't merge. The `.gitignore` already excludes node_modules. Existing directories
(governance/, specs/, learning/, metrics/) are untouched.

### Risk 5: No rollback procedure (Mitigated)
All work on `spec/SPEC-002-sdd-dashboard` branch. Rollback = abandon branch. No destructive
changes to existing files or data.

## Technical Notes

- Dashboard is a client component (`"use client"`) due to useState for tab switching and tooltip hover state
- The Next.js page wrapper is a server component that passes static data as props
- sdd-metrics referenced via `file:./sdd-metrics` in root package.json for TypeScript types
- Inline styles used exclusively in dashboard — `// WHY:` comment documents the Tailwind deviation
- Tailwind installed for future non-dashboard pages
- No changes to sdd-metrics parser, types, or tests
