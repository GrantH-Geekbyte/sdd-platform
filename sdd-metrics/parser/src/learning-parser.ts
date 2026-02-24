import YAML from "yaml";
import type {
  GateType,
  LearningEvent,
  LearningEventType,
  Severity,
} from "./types.js";

const VALID_TYPES: LearningEventType[] = ["escape", "catch", "gap"];
const VALID_SEVERITIES: Severity[] = [
  "critical",
  "high",
  "medium",
  "low",
  "cosmetic",
];
const VALID_GATES: GateType[] = [
  "spec",
  "arch",
  "qa",
  "deploy",
  "ci",
  "staging",
  "dev",
];

interface RawEvent {
  id?: unknown;
  type?: unknown;
  spec?: unknown;
  severity?: unknown;
  gate?: unknown;
  description?: unknown;
  impact?: unknown;
}

interface RawEventsFile {
  events?: unknown[];
}

/**
 * Parse a YAML learning events file into LearningEvent[].
 * Accepts the file content as a string — no file I/O.
 * Gracefully handles missing or invalid fields with warnings.
 */
export function parseLearningEvents(content: string): {
  events: LearningEvent[];
  warnings: string[];
} {
  const warnings: string[] = [];
  const events: LearningEvent[] = [];
  // WHY: Normalize \r\n → \n for consistent cross-platform parsing
  const normalized = content.replace(/\r\n/g, "\n");

  let parsed: RawEventsFile;
  try {
    parsed = YAML.parse(normalized) as RawEventsFile;
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return {
      events: [],
      warnings: [`Failed to parse YAML: ${message}`],
    };
  }

  if (!parsed || !Array.isArray(parsed.events)) {
    warnings.push(
      'No "events" array found in learning events file'
    );
    return { events, warnings };
  }

  for (let i = 0; i < parsed.events.length; i++) {
    const raw = parsed.events[i] as RawEvent | undefined;
    if (!raw || typeof raw !== "object") {
      warnings.push(`Event at index ${i} is not an object, skipping`);
      continue;
    }

    const eventWarnings: string[] = [];

    // id — resolve display ID early so all warnings use the same identifier
    const rawId = String(raw.id ?? "");
    const id = rawId || `event-${i}`;
    if (!rawId) {
      eventWarnings.push(`Event at index ${i}: missing id`);
    }

    // type
    const rawType = String(raw.type ?? "").toLowerCase();
    let type: LearningEventType;
    if (VALID_TYPES.includes(rawType as LearningEventType)) {
      type = rawType as LearningEventType;
    } else {
      eventWarnings.push(
        `Event "${id}": unknown type "${rawType}", defaulting to "gap"`
      );
      type = "gap";
    }

    // spec
    const spec = String(raw.spec ?? "");
    if (!spec) {
      eventWarnings.push(`Event "${id}": missing spec reference`);
    }

    // severity (required for escapes, optional for others)
    const rawSeverity = raw.severity
      ? String(raw.severity).toLowerCase()
      : null;
    let severity: Severity | null = null;
    if (rawSeverity) {
      if (VALID_SEVERITIES.includes(rawSeverity as Severity)) {
        severity = rawSeverity as Severity;
      } else {
        eventWarnings.push(
          `Event "${id}": unknown severity "${rawSeverity}"`
        );
      }
    } else if (type === "escape") {
      eventWarnings.push(
        `Event "${id}": escape event missing required severity`
      );
    }

    // gate
    const rawGate = String(raw.gate ?? "").toLowerCase();
    let gate: GateType;
    if (VALID_GATES.includes(rawGate as GateType)) {
      gate = rawGate as GateType;
    } else {
      eventWarnings.push(
        `Event "${id}": unknown gate "${rawGate}", defaulting to "qa"`
      );
      gate = "qa";
    }

    // description and impact
    const description = String(raw.description ?? "");
    const impact = String(raw.impact ?? "");

    if (!description) {
      eventWarnings.push(`Event "${id}": missing description`);
    }

    events.push({
      id,
      type,
      spec,
      severity,
      gate,
      description,
      impact,
      warnings: eventWarnings,
    });
  }

  return { events, warnings };
}
