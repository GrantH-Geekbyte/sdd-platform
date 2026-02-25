// WHY: Annotations and DashboardConfig are separate from MetricsReport because
// editorial data (gate notes, flags) is subjective and project-specific — it
// shouldn't pollute the parser's normalized output.

/** Editorial annotation for a single spec */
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

/** Editorial annotation for a single gate */
export interface GateAnnotation {
  /** Descriptive note shown under the gate effectiveness bar */
  note?: string;
}

/** Editorial annotations overlay — keyed by spec_id and gate type */
export interface Annotations {
  /** Keyed by spec_id (e.g., "SPEC-015") */
  specs?: Record<string, SpecAnnotation>;
  /** Keyed by GateType (e.g., "spec", "qa") */
  gates?: Record<string, GateAnnotation>;
}

/** Branding/customization config for composed dashboard views */
export interface DashboardConfig {
  /** Project name shown in section headers (default: report.project) */
  projectName?: string;
  /** Subtitle shown under project name */
  subtitle?: string;
}

/** Tab identifiers for the composed SddDashboard */
export type TabId = "pipeline" | "metrics";
