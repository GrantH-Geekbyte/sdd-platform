# @geekbyte/sdd-metrics

A standalone parser and metrics tool for [Spec-Driven Development (SDD)](https://github.com/GrantH-Geekbyte/sdd-platform) repositories. Point it at any SDD-structured repo — spec files, learning events, gate logs — and it produces a normalized `MetricsReport` JSON blob with velocity baselines, speedup ratios, gate effectiveness, escape rates, and tier breakdowns.

**Status:** Early development — data contract is stabilizing.

## Quick Start

```bash
npx @geekbyte/sdd-metrics ./path/to/repo
```

Or use programmatically:

```typescript
import { parse } from "@geekbyte/sdd-metrics";

const report = parse("my-project", [
  { filename: "SPEC-001-feature.md", content: specFileContent },
  { filename: "SPEC-002-bugfix.md", content: specFileContent2 },
], learningEventsYaml);

console.log(JSON.stringify(report, null, 2));
```

## Data Contract

### Spec Files

Each spec is a markdown file named `SPEC-NNN-*.md` with YAML frontmatter:

```yaml
---
spec_id: SPEC-001
title: My feature
status: deployed          # draft | review | approved | in-progress | deployed | cancelled
complexity_tier: standard # trivial | standard | complex | critical
first_pass_gate: yes      # yes | no | n/a
---
```

Each spec contains a markdown metrics table:

```markdown
| Phase | AI Time | Human Estimate | Speedup |
|-------|---------|----------------|---------|
| Spec Writing | ~5 min | 30 min | ~6x |
| Implementation | ~80 min | 8-12 hours | ~6-9x |
| Total | ~85 min | 8.5-12.5 hours | ~6-9x |
```

The parser handles:
- `~` prefix (approximate marker)
- Ranges: `13-18 hours`, `2-3h`
- Units: `min`, `m`, `hours`, `h`, `hrs`
- Compound: `1h 30m`
- Speedup calculated from times if not explicitly provided

### Learning Events

A YAML file with this structure:

```yaml
events:
  - id: ESC-001
    type: escape       # escape | catch | gap
    spec: SPEC-005
    severity: high     # critical | high | medium | low | cosmetic
    gate: qa           # spec | arch | qa | deploy | ci | staging | dev
    description: Form submission failed in production
    impact: Users could not submit form for 2 hours
```

## Output Format

The parser produces a `MetricsReport`:

```typescript
interface MetricsReport {
  generated_at: string;     // ISO timestamp
  project: string;
  summary: {
    total_specs: number;
    deployed_specs: number;
    total_ai_minutes: number;
    total_human_low_minutes: number;
    total_human_high_minutes: number;
    aggregate_speedup_low: number;
    aggregate_speedup_high: number;
    escape_rate_high_plus: number;
    first_pass_rate: number;
  };
  specs: ParsedSpec[];
  learning_events: LearningEvent[];
  gate_effectiveness: GateEffectiveness[];
  by_tier: TierBreakdown[];
}
```

See [parser/src/types.ts](parser/src/types.ts) for the complete type definitions.

## Development

```bash
cd sdd-metrics
npm install
npm test          # run tests
npm run build     # build CJS + ESM output
npm run typecheck # type-check without emitting
```

## License

This project is dual-licensed:

- **Open source:** [AGPL-3.0-or-later](LICENSE) — free to use, modify, and distribute under AGPL terms
- **Commercial:** [Commercial license](LICENSE-COMMERCIAL.md) available for organizations that need to use sdd-metrics without AGPL obligations

Contact grant@geekbyte.biz for commercial licensing inquiries.
