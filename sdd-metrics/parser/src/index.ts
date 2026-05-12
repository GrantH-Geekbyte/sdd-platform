export { parseSpec, parseTime, parseSpeedup, extractFrontmatter } from "./spec-parser.js";
export { parseLearningEvents } from "./learning-parser.js";
export { deriveGateEffectiveness } from "./gate-parser.js";
export { aggregate } from "./aggregator.js";

export type {
  MetricsReport,
  ParsedSpec,
  LearningEvent,
  GateEffectiveness,
  TierBreakdown,
  TimeValue,
  PhaseMetrics,
  SpecFrontmatter,
  SpecFileInput,
  SpecStatus,
  ComplexityTier,
  FirstPassGate,
  LearningEventType,
  Severity,
  GateType,
  ParseWarning,
} from "./types.js";

import { parseSpec } from "./spec-parser.js";
import { parseLearningEvents } from "./learning-parser.js";
import { aggregate } from "./aggregator.js";
import type { MetricsReport, SpecFileInput } from "./types.js";

/**
 * Parse an SDD repository's spec files and learning events into a MetricsReport.
 *
 * This is the main entry point. All inputs are content strings — no file I/O
 * happens inside this function.
 *
 * @param project - Project/repo name for the report
 * @param specFiles - Array of spec file inputs (filename + content)
 * @param learningEventsContent - YAML content of learning events file(s), concatenated
 * @returns A complete MetricsReport
 */
export function parse(
  project: string,
  specFiles: SpecFileInput[],
  learningEventsContent: string = ""
): MetricsReport {
  const specs = specFiles.map((input) => parseSpec(input));

  const { events } = learningEventsContent
    ? parseLearningEvents(learningEventsContent)
    : { events: [] };

  return aggregate(project, specs, events);
}
