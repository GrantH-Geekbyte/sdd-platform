---
spec_id: SPEC-001
title: Scaffold sdd-metrics parser package
version: 1.0
status: draft
complexity_tier: standard
first_pass_gate: n/a
last_updated: 2026-02-24
---

# SPEC-001: Scaffold sdd-metrics Parser Package

## Summary

Scaffold `@geekbyte/sdd-metrics`, a standalone TypeScript package that parses
SDD-structured repositories (spec files, learning events) and produces a
normalized `MetricsReport` JSON blob. The package lives in `sdd-metrics/` within
the SDD-Platform repo and will be published as an open-source tool (AGPL-3.0
with commercial license option).

## Decision Rationale

<!-- WHY: sdd-metrics is extracted as a standalone, publishable package rather
than embedded in the SDD-Platform Next.js app because:
1. It should work on ANY SDD repo, not just this one
2. Open-source distribution as npx CLI + GitHub Action requires standalone packaging
3. The parser has zero framework dependencies — pure TypeScript logic
4. The dashboard (React) is a separate concern, added later as a peer-dep consumer -->

## Scope

### In Scope
- Project structure: `sdd-metrics/` with `/parser`, `/dashboard`, `/action`, `/examples`
- TypeScript config: strict mode, ESM, Node 18+ target
- Package config: Vitest, tsup, `@geekbyte/sdd-metrics` scoped package
- **Data contract (types.ts):** `MetricsReport`, `ParsedSpec`, `LearningEvent`,
  `GateEffectiveness`, `TierBreakdown` interfaces
- **spec-parser.ts:** Parse YAML frontmatter + metrics tables from `SPEC-NNN-*.md` files,
  including flexible time parsing (`~80 min`, `2-3 hours`, `1h 30m`, etc.)
- **learning-parser.ts:** Parse YAML learning events files
- **gate-parser.ts:** Derive gate effectiveness from spec `first_pass_gate` fields
  and learning event `gate` fields
- **aggregator.ts:** Compute full `MetricsReport` summary from all parsed data
- **index.ts:** Export `parse()` function — pure logic, content strings in, metrics out
- **Tests:** spec-parser (time parsing edge cases, frontmatter, metrics tables),
  learning-parser (YAML parsing, missing fields), aggregator (summary computation)
- **Examples:** Two realistic sample specs, one sample learning-events.yaml
- **Licenses:** AGPL-3.0-or-later full text + commercial license placeholder
- **README:** Real documentation (purpose, data contract, quick start, output, licensing)
- **Placeholders:** Dashboard React component (TODO), GitHub Action (TODO)

### Out of Scope
- Dashboard React component implementation (placeholder only)
- GitHub Action implementation (placeholder only)
- CLI entry point (`npx sdd-metrics` — documented in README, not yet wired)
- npm publishing
- CI/CD pipeline

## Acceptance Criteria

1. `npm install` succeeds with no errors
2. `npm test` passes — all spec-parser, learning-parser, and aggregator tests green
3. `npm run build` produces CJS + ESM output via tsup
4. `types.ts` defines complete `MetricsReport` interface matching the data contract
5. spec-parser correctly handles: `~80 min`, `2.5h`, `2-3 hours`, `90m`, `1h 30m`
6. Parser is forgiving — missing fields produce warnings, not errors
7. All core functions are pure (no file I/O; accept content strings as input)
8. Example spec files parse without errors
9. LICENSE contains full AGPL-3.0-or-later text
10. README documents data contract, quick start, and output format

## Effort Comparison

| Stage | AI Time (Actual) | Human Estimate | Human Breakdown |
|-------|------------------|----------------|-----------------|
| **Spec Writing** | TBD | 30-45 min | Define scope (10m), write data contract (15m), review (10m) |
| **Architecture Review** | TBD | 20-30 min | Validate package structure (10m), review interfaces (10m) |
| **Implementation + Test** | TBD | 6-8 hours | types.ts (30m), spec-parser+time-parsing (2h), learning-parser (45m), gate-parser (30m), aggregator (1h), tests (1.5h), examples (30m), README (30m), config files (30m) |
| **Deployment** | TBD | 15-20 min | Verify build (10m), verify tests (5m) |
| **Total** | TBD | 7-9.5 hours | **AI Speedup: TBD** |

## Technical Notes

- Time parsing is the most complex part — must handle multiple formats gracefully
- Gate effectiveness is derived (not from a separate log file):
  - First-pass rate from spec `first_pass_gate` fields grouped by tier
  - Gate catch/escape counts from learning events grouped by `gate` field
- The `parse()` function accepts an array of file contents (not paths) to stay pure
- Speedup ratios are calculated from AI time / human estimate when not explicit
