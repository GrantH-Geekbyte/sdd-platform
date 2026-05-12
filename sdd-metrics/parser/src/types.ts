// WHY: All interfaces live here so consumers can import types without pulling in parser logic.
// The data contract is the most stable part of this package — parsers may change, types should not.

/** Status of a spec in the SDD pipeline */
export type SpecStatus =
  | "draft"
  | "review"
  | "approved"
  | "in-progress"
  | "deployed"
  | "cancelled";

/** SDD complexity tiers — determines gate depth and review rigor */
export type ComplexityTier = "trivial" | "standard" | "complex" | "critical";

/** Whether a spec passed its first gate review without rework */
export type FirstPassGate = "yes" | "no" | "n/a";

/** Learning event types tracked across the SDD pipeline */
export type LearningEventType = "escape" | "catch" | "gap";

/** Severity levels for learning events (required for escapes) */
export type Severity = "critical" | "high" | "medium" | "low" | "cosmetic";

/** SDD pipeline gates where events are detected or caught */
export type GateType =
  | "spec"
  | "arch"
  | "qa"
  | "deploy"
  | "ci"
  | "staging"
  | "dev";

// ---------------------------------------------------------------------------
// Parsed time representation
// ---------------------------------------------------------------------------

/** A time value that may be a single number or a range (e.g., "2-3 hours") */
export interface TimeValue {
  /** Lower bound in minutes (or exact value when no range) */
  low_minutes: number;
  /** Upper bound in minutes (equals low_minutes when no range) */
  high_minutes: number;
  /** The original string before parsing, for display/debugging */
  raw: string;
}

// ---------------------------------------------------------------------------
// Parsed phase row from a spec's metrics table
// ---------------------------------------------------------------------------

export interface PhaseMetrics {
  phase: string;
  ai_time: TimeValue;
  human_estimate: TimeValue;
  /** Speedup ratio — calculated from times if not explicitly in the table */
  speedup_low: number;
  speedup_high: number;
}

// ---------------------------------------------------------------------------
// Parsed spec
// ---------------------------------------------------------------------------

/** YAML frontmatter extracted from a SPEC-NNN-*.md file */
export interface SpecFrontmatter {
  spec_id: string;
  title: string;
  status: SpecStatus;
  complexity_tier: ComplexityTier;
  first_pass_gate: FirstPassGate;
  /** Additional frontmatter fields we don't explicitly model */
  [key: string]: unknown;
}

/** A fully parsed spec file */
export interface ParsedSpec {
  /** e.g., "SPEC-001" */
  spec_id: string;
  title: string;
  status: SpecStatus;
  complexity_tier: ComplexityTier;
  first_pass_gate: FirstPassGate;
  /** Per-phase metrics rows, if a metrics table was found */
  phases: PhaseMetrics[];
  /** The "Total" row from the metrics table, if present */
  totals: PhaseMetrics | null;
  /** Warnings encountered during parsing (missing fields, unparseable values) */
  warnings: string[];
}

// ---------------------------------------------------------------------------
// Learning events
// ---------------------------------------------------------------------------

/** A single learning event from a YAML learning events file */
export interface LearningEvent {
  id: string;
  type: LearningEventType;
  spec: string;
  severity: Severity | null;
  gate: GateType;
  description: string;
  impact: string;
  /** Warnings encountered during parsing */
  warnings: string[];
}

// ---------------------------------------------------------------------------
// Gate effectiveness (derived from specs + learning events)
// ---------------------------------------------------------------------------

/** Gate effectiveness metrics for a single gate type */
export interface GateEffectiveness {
  gate: GateType;
  /** Number of learning events caught at this gate */
  catches: number;
  /** Number of escapes that passed through this gate undetected */
  escapes: number;
  /** catches / (catches + escapes), or null if no events */
  catch_rate: number | null;
  /** Number of specs with first_pass_gate: "yes" at this gate */
  first_pass_count: number;
  /** Number of specs with first_pass_gate: "no" at this gate */
  rework_count: number;
  /** first_pass_count / (first_pass_count + rework_count), or null */
  first_pass_rate: number | null;
}

// ---------------------------------------------------------------------------
// Tier breakdown
// ---------------------------------------------------------------------------

/** Aggregated metrics for a single complexity tier */
export interface TierBreakdown {
  tier: ComplexityTier;
  spec_count: number;
  deployed_count: number;
  total_ai_minutes: number;
  total_human_low_minutes: number;
  total_human_high_minutes: number;
  avg_speedup_low: number;
  avg_speedup_high: number;
  first_pass_rate: number | null;
}

// ---------------------------------------------------------------------------
// MetricsReport — the top-level output of parse()
// ---------------------------------------------------------------------------

/** The normalized JSON blob produced by the parser */
export interface MetricsReport {
  /** ISO 8601 timestamp of when this report was generated */
  generated_at: string;
  /** Repository or project name */
  project: string;
  summary: {
    total_specs: number;
    deployed_specs: number;
    total_ai_minutes: number;
    total_human_low_minutes: number;
    total_human_high_minutes: number;
    aggregate_speedup_low: number;
    aggregate_speedup_high: number;
    /** Escape rate for high+ severity: escapes / total deployed specs */
    escape_rate_high_plus: number;
    /** Fraction of specs with first_pass_gate: "yes" */
    first_pass_rate: number;
  };
  specs: ParsedSpec[];
  learning_events: LearningEvent[];
  gate_effectiveness: GateEffectiveness[];
  by_tier: TierBreakdown[];
}

// ---------------------------------------------------------------------------
// Parser input types
// ---------------------------------------------------------------------------

/** A spec file's content paired with its filename (for spec_id extraction) */
export interface SpecFileInput {
  filename: string;
  content: string;
}

/** Parser warnings collected during a run */
export interface ParseWarning {
  source: string;
  message: string;
}
