import { deriveGateEffectiveness } from "./gate-parser.js";
import type {
  ComplexityTier,
  LearningEvent,
  MetricsReport,
  ParsedSpec,
  TierBreakdown,
} from "./types.js";

const ALL_TIERS: ComplexityTier[] = [
  "trivial",
  "standard",
  "complex",
  "critical",
];

/**
 * Compute tier-level breakdowns from parsed specs.
 */
function computeTierBreakdowns(specs: ParsedSpec[]): TierBreakdown[] {
  const breakdowns: TierBreakdown[] = [];

  for (const tier of ALL_TIERS) {
    const tierSpecs = specs.filter((s) => s.complexity_tier === tier);
    if (tierSpecs.length === 0) continue;

    const deployed = tierSpecs.filter((s) => s.status === "deployed");

    let totalAi = 0;
    let totalHumanLow = 0;
    let totalHumanHigh = 0;
    let specsWithTotals = 0;

    for (const spec of tierSpecs) {
      if (spec.totals) {
        totalAi += spec.totals.ai_time.low_minutes;
        totalHumanLow += spec.totals.human_estimate.low_minutes;
        totalHumanHigh += spec.totals.human_estimate.high_minutes;
        specsWithTotals++;
      }
    }

    const avgSpeedupLow =
      totalAi > 0 ? totalHumanLow / totalAi : 0;
    const avgSpeedupHigh =
      totalAi > 0 ? totalHumanHigh / totalAi : 0;

    const withFirstPass = tierSpecs.filter(
      (s) => s.first_pass_gate === "yes" || s.first_pass_gate === "no"
    );
    const firstPassYes = tierSpecs.filter(
      (s) => s.first_pass_gate === "yes"
    ).length;
    const firstPassRate =
      withFirstPass.length > 0 ? firstPassYes / withFirstPass.length : null;

    breakdowns.push({
      tier,
      spec_count: tierSpecs.length,
      deployed_count: deployed.length,
      total_ai_minutes: Math.round(totalAi * 100) / 100,
      total_human_low_minutes: Math.round(totalHumanLow * 100) / 100,
      total_human_high_minutes: Math.round(totalHumanHigh * 100) / 100,
      avg_speedup_low: Math.round(avgSpeedupLow * 100) / 100,
      avg_speedup_high: Math.round(avgSpeedupHigh * 100) / 100,
      first_pass_rate:
        firstPassRate !== null
          ? Math.round(firstPassRate * 1000) / 1000
          : null,
    });
  }

  return breakdowns;
}

/**
 * Aggregate parsed specs and learning events into a full MetricsReport.
 * Pure function — no file I/O, no side effects.
 */
export function aggregate(
  project: string,
  specs: ParsedSpec[],
  events: LearningEvent[]
): MetricsReport {
  // Summary totals
  const deployed = specs.filter((s) => s.status === "deployed");

  let totalAi = 0;
  let totalHumanLow = 0;
  let totalHumanHigh = 0;

  for (const spec of specs) {
    if (spec.totals) {
      totalAi += spec.totals.ai_time.low_minutes;
      totalHumanLow += spec.totals.human_estimate.low_minutes;
      totalHumanHigh += spec.totals.human_estimate.high_minutes;
    }
  }

  const aggregateSpeedupLow = totalAi > 0 ? totalHumanLow / totalAi : 0;
  const aggregateSpeedupHigh = totalAi > 0 ? totalHumanHigh / totalAi : 0;

  // Escape rate: high+ severity escapes / total deployed specs
  const highPlusEscapes = events.filter(
    (e) =>
      e.type === "escape" &&
      e.severity !== null &&
      (e.severity === "critical" || e.severity === "high")
  ).length;
  const escapeRateHighPlus =
    deployed.length > 0 ? highPlusEscapes / deployed.length : 0;

  // First pass rate
  const withFirstPass = specs.filter(
    (s) => s.first_pass_gate === "yes" || s.first_pass_gate === "no"
  );
  const firstPassYes = specs.filter(
    (s) => s.first_pass_gate === "yes"
  ).length;
  const firstPassRate =
    withFirstPass.length > 0 ? firstPassYes / withFirstPass.length : 0;

  return {
    generated_at: new Date().toISOString(),
    project,
    summary: {
      total_specs: specs.length,
      deployed_specs: deployed.length,
      total_ai_minutes: Math.round(totalAi * 100) / 100,
      total_human_low_minutes: Math.round(totalHumanLow * 100) / 100,
      total_human_high_minutes: Math.round(totalHumanHigh * 100) / 100,
      aggregate_speedup_low:
        Math.round(aggregateSpeedupLow * 100) / 100,
      aggregate_speedup_high:
        Math.round(aggregateSpeedupHigh * 100) / 100,
      escape_rate_high_plus:
        Math.round(escapeRateHighPlus * 1000) / 1000,
      first_pass_rate: Math.round(firstPassRate * 1000) / 1000,
    },
    specs,
    learning_events: events,
    gate_effectiveness: deriveGateEffectiveness(specs, events),
    by_tier: computeTierBreakdowns(specs),
  };
}
