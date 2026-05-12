import type {
  GateEffectiveness,
  GateType,
  LearningEvent,
  ParsedSpec,
} from "./types.js";

// WHY: Gate effectiveness is derived from two sources rather than a separate log file:
// 1. first_pass_gate from spec frontmatter → first-pass rates
// 2. learning events with gate field → catch/escape rates
// This avoids introducing another data format while the contract stabilizes.

const ALL_GATES: GateType[] = [
  "spec",
  "arch",
  "qa",
  "deploy",
  "ci",
  "staging",
  "dev",
];

/**
 * Derive gate effectiveness metrics from parsed specs and learning events.
 * Pure function — no file I/O.
 */
export function deriveGateEffectiveness(
  specs: ParsedSpec[],
  events: LearningEvent[]
): GateEffectiveness[] {
  const results: GateEffectiveness[] = [];

  for (const gate of ALL_GATES) {
    // Count catches and escapes at this gate
    const catches = events.filter(
      (e) => e.gate === gate && e.type === "catch"
    ).length;
    const escapes = events.filter(
      (e) => e.gate === gate && e.type === "escape"
    ).length;
    const totalEvents = catches + escapes;
    const catchRate = totalEvents > 0 ? catches / totalEvents : null;

    // Count first-pass stats
    // WHY: first_pass_gate is a spec-level field, not per-gate.
    // We count it globally here — in the future, if specs track per-gate
    // first-pass, this can be refined.
    const firstPassCount =
      gate === "spec"
        ? specs.filter((s) => s.first_pass_gate === "yes").length
        : 0;
    const reworkCount =
      gate === "spec"
        ? specs.filter((s) => s.first_pass_gate === "no").length
        : 0;
    const totalFirstPass = firstPassCount + reworkCount;
    const firstPassRate =
      totalFirstPass > 0 ? firstPassCount / totalFirstPass : null;

    // Only include gates that have data
    if (totalEvents > 0 || totalFirstPass > 0) {
      results.push({
        gate,
        catches,
        escapes,
        catch_rate: catchRate !== null ? Math.round(catchRate * 1000) / 1000 : null,
        first_pass_count: firstPassCount,
        rework_count: reworkCount,
        first_pass_rate:
          firstPassRate !== null
            ? Math.round(firstPassRate * 1000) / 1000
            : null,
      });
    }
  }

  return results;
}
