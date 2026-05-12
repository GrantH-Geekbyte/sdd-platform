---
spec_id: SPEC-003
title: Extract Open-Source SDD Dashboard Component
version: 1.0
status: draft
complexity_tier: complex
first_pass_gate: n/a
last_updated: 2026-02-24
---

# SPEC-003: Extract Open-Source SDD Dashboard Component

## Summary

Extract the reusable data-driven visualization and methodology education
components from the SPEC-002 dashboard into `@geekbyte/sdd-metrics/dashboard`
as an open-source, publishable React component library. The components accept
`MetricsReport` (the parser's output) plus an optional annotations map for
editorial overrides. This repo provides the open-source package and a demo page
with sample data. GeekByte-specific branding and narrative live in the GeekByte
website project (separate repo), which consumes this package.

## Decision Rationale

<!-- WHY: The dashboard built in SPEC-002 mixes two concerns:
1. Reusable SDD metrics visualizations that any team could use
2. GeekByte-specific narrative, branding, and sales positioning

Extracting the reusable parts into the npm package enables:
- Any SDD adopter to `npm install @geekbyte/sdd-metrics` and get both parser + dashboard
- GeekByte website to consume the component with its own branding wrapper
- The package to be a complete SDD toolchain (parse → visualize) rather than parser-only
- Community adoption of SDD methodology with immediate visual tooling -->

## Scope

### In Scope
- **Move visualization components** from `app/sdd/dashboard/_components/` to
  `sdd-metrics/dashboard/src/components/`
- **Refactor components to accept MetricsReport** instead of flat `SpecData` types
- **Define Annotations interface** for editorial data (gated, gateNote, flag, note)
- **Define DashboardConfig interface** for branding customization (projectName, subtitle)
- **Export composed views**: `SddDashboard`, `SddMetricsView`, `SddPipelineView`
- **Export individual chart components** for custom composition
- **Export shared primitives**: `TierBadge`, `Tooltip`, `Card`, theme, formatting helpers
- **Update tsup** to build dashboard as a second entry point
- **Update package.json** with `./dashboard` sub-export
- **Create demo page** at `/sdd/dashboard` with sample MetricsReport data showing the
  composed `SddDashboard` component (replaces the current SPEC-002 GeekByte page)
- **Create example data** — a sample MetricsReport + annotations in
  `sdd-metrics/examples/` that demonstrates the component with realistic data

### Out of Scope
- Changes to the parser (`sdd-metrics/parser/`) — no modifications
- New chart types or visualizations beyond what SPEC-002 built
- Tailwind migration (inline styles remain per SPEC-002 Risk 3)
- Tests for dashboard components (per SPEC-002 Risk 1, visual verification)
- npm publishing (separate concern — package is consumable via `file:` or git)
- Mobile responsive layout
- **GeekByte-specific branding and narrative** — lives in the GeekByte website repo,
  not this repo. GeekByte website will import individual chart components from this
  package and compose them with its own Header, narrative sections, Footer, and data.

## Detailed Requirements

### Component Architecture

#### Composition Model: Individual Components + Composed Defaults

**Design decision:** The open-source package exports **individual chart components** as the
primary API. Consumers compose their own layout by arranging charts + their own content.
The composed views (`SddDashboard`, `SddMetricsView`, `SddPipelineView`) provide a
sensible default layout for consumers who don't need custom narrative sections.

**Usage pattern for consumers with custom layouts (e.g., GeekByte website):**
Import individual charts and arrange them with custom branding and narrative sections.
This allows interleaving narrative *between* charts — something a simple slot/footer
prop cannot express.

#### Composed Exports (convenience defaults)

**`SddDashboard`** — Full dashboard with tab switching, default chart layout
```typescript
interface SddDashboardProps {
  report: MetricsReport;
  annotations?: Annotations;
  config?: DashboardConfig;
}
```
Renders a header (project name from config/report), tab switcher, `SddPipelineView` or
`SddMetricsView` based on active tab, and a footer. No narrative injection — consumers
who need custom layouts should compose individual chart components directly.

**`SddMetricsView`** — All data-driven metric sections in default layout (no tabs, no header)
```typescript
interface SddMetricsViewProps {
  report: MetricsReport;
  annotations?: Annotations;
  config?: DashboardConfig;
}
```
Layout: SummaryCards → GateCorrelation → StandardTierBreakout → SpeedupChart →
[TimeComparison + GateEffectivenessChart side-by-side] → [LearningEvents] → MetricsTable.

**`SddPipelineView`** — All methodology sections in default layout
```typescript
// No props — static methodology content
```
Layout: PipelineDiagram → TierScale → CorePrinciples → AdoptionTimeline.

#### Individual Chart Exports

Each chart component accepts the minimum data it needs:

- `SummaryCards` — `{ report: MetricsReport }`
- `GateCorrelation` — `{ report: MetricsReport; annotations?: Annotations }`
- `StandardTierBreakout` — `{ report: MetricsReport }`
- `SpeedupChart` — `{ report: MetricsReport; annotations?: Annotations }`
- `TimeComparison` — `{ report: MetricsReport }`
- `GateEffectivenessChart` — `{ report: MetricsReport; annotations?: Annotations }`
- `LearningEvents` — `{ report: MetricsReport }`
- `MetricsTable` — `{ report: MetricsReport; annotations?: Annotations }`

#### Methodology Exports

- `PipelineDiagram` — Animated 9-stage pipeline
- `LoopAndEscape` — Learning loop + escape path indicators
- `TierScale` — 4-tier complexity cards
- `CorePrinciples` — 3 principle cards
- `AdoptionTimeline` — 4-phase adoption path

#### Shared Primitives

- `TierBadge` — `{ tier: string; small?: boolean }`
- `Tooltip` — `{ text: string; children: ReactNode }`
- `Card` — `{ label, value, sub?, color?, icon? }`
- `theme` — color constants (`C`), `FONT_STACK`, `tierColor()`, `fmt()`, `fmtRange()`

### Type Definitions

**Annotations** (new, in `sdd-metrics/dashboard/src/types.ts`):
```typescript
export interface SpecAnnotation {
  /** Whether gates were properly enforced for this spec (default: true) */
  gated?: boolean;
  /** Tooltip text explaining gate-discipline issues */
  gateNote?: string;
  /** General editorial note */
  note?: string;
  /** Flag label, e.g., "Investigation-heavy" */
  flag?: string;
}

export interface GateAnnotation {
  /** Descriptive note shown under the gate effectiveness bar */
  note?: string;
}

export interface Annotations {
  /** Keyed by spec_id (e.g., "SPEC-015") */
  specs?: Record<string, SpecAnnotation>;
  /** Keyed by GateType (e.g., "spec", "qa") */
  gates?: Record<string, GateAnnotation>;
}
```

**DashboardConfig** (new):
```typescript
export interface DashboardConfig {
  /** Project name shown in section headers (default: report.project) */
  projectName?: string;
  /** Subtitle shown under project name */
  subtitle?: string;
}
```

### MetricsReport → Display Value Mapping

Components derive display values from MetricsReport fields:

| Display Need | MetricsReport Source |
|-------------|---------------------|
| AI time (minutes) | `spec.totals.ai_time.low_minutes` |
| Human estimate low | `spec.totals.human_estimate.low_minutes` |
| Human estimate high | `spec.totals.human_estimate.high_minutes` |
| Speedup low | `spec.totals.speedup_low` |
| Speedup high | `spec.totals.speedup_high` |
| Tier | `spec.complexity_tier` (capitalize for display) |
| First pass | `spec.first_pass_gate` ("yes"→true, "no"→false, "n/a"→null) |
| Status | `spec.status` (capitalize for display) |
| Gated/gateNote | `annotations[spec.spec_id].gated` / `.gateNote` |
| Gate effectiveness rate | `ge.first_pass_rate` (spec/arch/deploy gates) or `ge.catch_rate` (qa gate) — see Gate Metric Selection below |
| Gate effectiveness pass | Computed: `"${first_pass_count}/${first_pass_count + rework_count}"` or catch equivalent |
| Gate effectiveness note | From `Annotations` gate-level notes (new: `GateAnnotation`) |
| Learning events | `report.learning_events[]` |
| Tier breakdown | `report.by_tier[]` |
| Summary stats | `report.summary.*` |

A `helpers.ts` file provides mapping utilities:
- `displayTier(tier: ComplexityTier): string` — "trivial" → "Trivial"
- `displayStatus(status: SpecStatus): string` — "deployed" → "Deployed"
- `displayGateName(gate: GateType): string` — "spec" → "Spec Gate"
- `fpToBoolean(fp: FirstPassGate): boolean | null`
- `getGateDisplayRate(ge: GateEffectiveness): number | null` — see below
- `getGatePassString(ge: GateEffectiveness): string` — see below

### Gate Metric Selection

The parser's `GateEffectiveness` provides two distinct metrics per gate:
- `first_pass_rate` — fraction of specs that passed the gate without rework
- `catch_rate` — fraction of issues caught before escaping (catches / catches+escapes)

The reference dashboard displays a single "rate" per gate. Analysis of the reference data
shows these are different metrics depending on the gate's primary function:

| Gate | Primary Function | Display Metric | Reference Value |
|------|-----------------|----------------|-----------------|
| Spec Gate | First-pass quality | `first_pass_rate` | 93% (13/14) |
| Arch Gate | First-pass quality | `first_pass_rate` | 100% (14/14) |
| QA Gate | Catching defects | `catch_rate` | 79% (11/14) |
| Deploy Gate | First-pass quality | `first_pass_rate` | 86% (12/14) |

**Resolution:** `getGateDisplayRate()` uses `catch_rate` for gates with type `"qa"`, and
`first_pass_rate` for all other gates. `getGatePassString()` computes the "X/Y" string
from the corresponding count fields. The `GateEffectivenessChart` component also accepts
an optional `GateAnnotation` map for per-gate `note` strings (e.g., "Missed platform
assumption (SPEC-019)").

The gate-level annotations are defined in the `Annotations` interface (see Type Definitions
above). The `gates` field is keyed by `GateType` string.

### Default Annotation Values

When `annotations` is not provided or a spec has no entry in `annotations.specs`:
- `gated` defaults to **`true`** — assume gates were enforced unless annotated otherwise
- `gateNote` defaults to `undefined` — no warning tooltip shown
- `note` defaults to `undefined` — no note displayed
- `flag` defaults to `undefined` — no flag badge

This means consumers only need to provide annotations for exceptional cases (gate
failures, editorial notes), not for every spec.

### Handling Specs with Missing Totals

When `spec.totals` is `null` (spec has no metrics table):
- **SpeedupChart**: Exclude the spec entirely (bar chart requires numeric values)
- **TimeComparison**: Exclude the spec entirely
- **MetricsTable**: Show the spec row with "—" in AI Time, Human Est., and Speedup columns
- **SummaryCards**: Compute aggregates from specs that have totals only; show count of
  specs with data vs total (e.g., "12 of 14 specs with metrics")
- **GateCorrelation**: Exclude specs without totals from speedup averages
- **StandardTierBreakout**: Exclude specs without totals from tier averages

### Package Build Changes

**tsup.config.ts**:
```typescript
entry: ["parser/src/index.ts", "dashboard/src/index.ts"],
format: ["esm", "cjs"],
dts: true,
external: ["react", "react-dom"],
```

**package.json exports**:
```json
{
  ".": {
    "types": "./dist/parser/src/index.d.ts",
    "import": "./dist/parser/src/index.js",
    "require": "./dist/parser/src/index.cjs"
  },
  "./dashboard": {
    "types": "./dist/dashboard/src/index.d.ts",
    "import": "./dist/dashboard/src/index.js",
    "require": "./dist/dashboard/src/index.cjs"
  }
}
```

### SDD-Platform App Changes

The current SPEC-002 dashboard page (`app/sdd/dashboard/`) with GeekByte-specific
branding and narrative is **replaced** by a demo page that showcases the open-source
`SddDashboard` component with sample data.

**`app/sdd/dashboard/page.tsx`** — Simplified demo page:
- Imports `SddDashboard` from `@geekbyte/sdd-metrics/dashboard`
- Passes sample MetricsReport data (from `sdd-metrics/examples/`)
- Shows the default composed dashboard with no custom narrative

**`app/sdd/dashboard/_components/`** — Removed entirely (GeekByte-specific code moves
to the GeekByte website repo as a separate concern).

**`app/sdd/dashboard/data.ts`** — Removed (replaced by sample data import from package
examples).

### Example Data

**`sdd-metrics/examples/sample-report.ts`** — A realistic `MetricsReport` object with
~5 sample specs across Trivial and Standard tiers, a few learning events, and gate
effectiveness data. Demonstrates the component without exposing real GeekByte metrics.
Accompanied by a sample `Annotations` object showing gated/gateNote usage.

## Acceptance Criteria

1. `cd sdd-metrics && npm run build` builds both parser and dashboard entry points
2. `cd sdd-metrics && npm test` — 41 parser tests still pass
3. `import { SddDashboard } from "@geekbyte/sdd-metrics/dashboard"` resolves with correct types
4. `import { SpeedupChart, TierBadge } from "@geekbyte/sdd-metrics/dashboard"` — individual exports work
5. `import { parse, MetricsReport } from "@geekbyte/sdd-metrics"` — parser exports unchanged
6. `npm run build` (root) — Next.js production build succeeds
7. `localhost:3000/sdd/dashboard` — demo page renders the `SddDashboard` component with
   sample data showing both tabs (Pipeline Architecture + Validation Metrics)
8. No changes to `sdd-metrics/parser/` directory

## Effort Comparison

| Stage | AI Time (Actual) | Human Estimate | Human Breakdown |
|-------|------------------|----------------|-----------------|
| **Spec Writing** | 40 min | 1-1.5 hours | Analyze component structure (30m), design API (30m), write spec (20m) |
| **Architecture Review** | 15 min | 1 hour | Review component extraction plan, validate tsup multi-entry (30m), review type bridge (30m) |
| **Implementation** | 35 min | 8-12 hours | Move + refactor components (4h), type bridge + helpers (2h), tsup/package config (1h), sample data + demo page (1h), integration debug (2h) |
| **Deployment** | 10 min | 30 min | Verify build (15m), verify demo page (15m) |
| **Total** | 100 min | 11-15 hours | **AI Speedup: 6.6-9x** |

## Risk Register

### Risk 1: tsup multi-entry point with React externals (Medium)
Building two entry points (parser + dashboard) where one has React externals and one doesn't.
**Mitigation:** tsup supports multiple entry points natively. React is marked `external` —
consumers must provide their own React. If tsup struggles with mixed targets, fall back
to separate tsup configs for parser vs dashboard.

### Risk 2: MetricsReport data may lack fields dashboard needs (Medium)
Specs without metrics tables will have `totals: null`. Charts that need speedup/time values
must handle missing data gracefully. **Mitigation:** Helper functions return defaults (0)
for missing values. Components skip specs with no totals from charts where those values
are required. Display a note like "N/A" in the metrics table.

### Risk 3: "use client" directive stripped by tsup bundling (Medium)
React's `"use client"` directive must be the first line of the output file for Next.js
App Router to recognize client components. tsup may strip or reposition this directive
during bundling. **Mitigation:** Use tsup's `banner` config option to inject
`"use client";` at the top of the dashboard output files:
```typescript
esbuildOptions(options) {
  if (options.entryPoints?.toString().includes("dashboard")) {
    options.banner = { js: '"use client";' };
  }
}
```
If this causes issues with the parser entry point (which should NOT have `"use client"`),
fall back to separate tsup configs for parser vs dashboard.

### Risk 4: Visual regression during refactoring (Medium)
Structural changes (new imports, prop mapping) could introduce subtle visual differences.
**Mitigation:** Side-by-side comparison at Deploy Gate. The inline styles don't change —
only the data access patterns change. Build verification catches type errors.

## Technical Notes

- Dashboard components use `"use client"` directive — preserved via tsup `banner` config (Risk 3)
- Theme constants, color palette, and formatting helpers move to the package unchanged
- The `Annotations` pattern keeps editorial data out of MetricsReport — parser stays clean
- Consumers who need custom layouts (e.g., GeekByte website) import individual chart
  components and compose them with their own branding and narrative sections
- `file:./sdd-metrics` dependency mechanism unchanged — same local dev experience
- `GateEffectivenessChart` uses `getGateDisplayRate()` helper to select the correct metric
  per gate type (catch_rate for QA, first_pass_rate for others)
- Specs with `totals: null` are excluded from charts requiring numeric values but shown
  with "—" placeholders in the metrics table
- The SPEC-002 GeekByte-specific dashboard page is replaced by a demo page; GeekByte
  customizations belong in the GeekByte website project, not this repo
