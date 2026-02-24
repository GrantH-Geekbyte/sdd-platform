import type {
  ComplexityTier,
  FirstPassGate,
  ParsedSpec,
  PhaseMetrics,
  SpecStatus,
  TimeValue,
  SpecFileInput,
} from "./types.js";

// ---------------------------------------------------------------------------
// Time parsing
// ---------------------------------------------------------------------------

const VALID_STATUSES: SpecStatus[] = [
  "draft",
  "review",
  "approved",
  "in-progress",
  "deployed",
  "cancelled",
];

const VALID_TIERS: ComplexityTier[] = [
  "trivial",
  "standard",
  "complex",
  "critical",
];

const VALID_FIRST_PASS: FirstPassGate[] = ["yes", "no", "n/a"];

/**
 * Parse a human-written time string into minutes.
 *
 * Handles formats like:
 *   "~80 min", "80m", "2.5h", "2.5 hours", "2-3 hours",
 *   "13-18 hours", "1h 30m", "~1h 30m", "90 min", "TBD"
 *
 * Returns a TimeValue with low/high bounds (equal when no range).
 * Returns null for unparseable strings.
 */
export function parseTime(raw: string): TimeValue | null {
  const trimmed = raw.trim();
  if (!trimmed || /^(tbd|n\/a|-|—)$/i.test(trimmed)) {
    return null;
  }

  // Strip leading ~ (approximate marker)
  const cleaned = trimmed.replace(/^~\s*/, "");

  // Try range format first: "13-18 hours", "2-3h", "1.5-2 hours"
  const rangeMatch = cleaned.match(
    /^([\d.]+)\s*-\s*([\d.]+)\s*(hours?|hrs?|h|minutes?|mins?|m)$/i
  );
  if (rangeMatch) {
    const low = parseFloat(rangeMatch[1]!);
    const high = parseFloat(rangeMatch[2]!);
    const unit = rangeMatch[3]!;
    const multiplier = isHourUnit(unit) ? 60 : 1;
    return {
      low_minutes: low * multiplier,
      high_minutes: high * multiplier,
      raw: trimmed,
    };
  }

  // Try compound format: "1h 30m", "2h 15min"
  const compoundMatch = cleaned.match(
    /^([\d.]+)\s*(hours?|hrs?|h)\s*([\d.]+)\s*(minutes?|mins?|m)$/i
  );
  if (compoundMatch) {
    const hours = parseFloat(compoundMatch[1]!);
    const minutes = parseFloat(compoundMatch[3]!);
    const total = hours * 60 + minutes;
    return { low_minutes: total, high_minutes: total, raw: trimmed };
  }

  // Try single value: "80 min", "2.5h", "90m", "3 hours"
  const singleMatch = cleaned.match(
    /^([\d.]+)\s*(hours?|hrs?|h|minutes?|mins?|m)$/i
  );
  if (singleMatch) {
    const value = parseFloat(singleMatch[1]!);
    const unit = singleMatch[2]!;
    const minutes = isHourUnit(unit) ? value * 60 : value;
    return { low_minutes: minutes, high_minutes: minutes, raw: trimmed };
  }

  // Try bare number (assume minutes)
  const bareMatch = cleaned.match(/^([\d.]+)$/);
  if (bareMatch) {
    const value = parseFloat(bareMatch[1]!);
    return { low_minutes: value, high_minutes: value, raw: trimmed };
  }

  return null;
}

function isHourUnit(unit: string): boolean {
  return /^(hours?|hrs?|h)$/i.test(unit);
}

// ---------------------------------------------------------------------------
// Speedup parsing
// ---------------------------------------------------------------------------

/**
 * Parse a speedup string like "~10-14x", "2x", "~3.5x".
 * Returns [low, high] or null.
 */
export function parseSpeedup(raw: string): [number, number] | null {
  const cleaned = raw.trim().replace(/^~\s*/, "");

  const rangeMatch = cleaned.match(/^([\d.]+)\s*-\s*([\d.]+)\s*x$/i);
  if (rangeMatch) {
    return [parseFloat(rangeMatch[1]!), parseFloat(rangeMatch[2]!)];
  }

  const singleMatch = cleaned.match(/^([\d.]+)\s*x$/i);
  if (singleMatch) {
    const val = parseFloat(singleMatch[1]!);
    return [val, val];
  }

  return null;
}

// ---------------------------------------------------------------------------
// YAML frontmatter extraction
// ---------------------------------------------------------------------------

/**
 * Extract YAML frontmatter from a markdown string.
 * Expects `---` delimiters at the start of the file.
 * Returns the parsed key-value pairs and the remaining body.
 */
export function extractFrontmatter(
  content: string
): { frontmatter: Record<string, string>; body: string } | null {
  const match = content.match(/^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/);
  if (!match) return null;

  const yamlBlock = match[1]!;
  const body = match[2]!;
  const frontmatter: Record<string, string> = {};

  for (const line of yamlBlock.split("\n")) {
    const kvMatch = line.match(/^(\w[\w_]*)\s*:\s*(.+)$/);
    if (kvMatch) {
      frontmatter[kvMatch[1]!] = kvMatch[2]!.trim();
    }
  }

  return { frontmatter, body };
}

// ---------------------------------------------------------------------------
// Metrics table parsing
// ---------------------------------------------------------------------------

/**
 * Parse a markdown metrics table from the spec body.
 * Looks for a table with columns: Phase, AI Time, Human Estimate, Speedup.
 * Returns parsed phase rows.
 */
export function parseMetricsTable(body: string): {
  phases: PhaseMetrics[];
  warnings: string[];
} {
  const warnings: string[] = [];
  const phases: PhaseMetrics[] = [];

  // Find table rows — look for lines starting with |
  const lines = body.split("\n");
  let inTable = false;
  let headerFound = false;

  for (const line of lines) {
    const trimmed = line.trim();

    // Skip non-table lines
    if (!trimmed.startsWith("|")) {
      if (inTable) break; // end of table
      continue;
    }

    const cells = trimmed
      .split("|")
      .map((c) => c.trim())
      .filter((c) => c.length > 0);

    // Detect header row
    if (!headerFound && cells.length >= 2) {
      const headerLower = cells.map((c) => c.toLowerCase());
      if (
        headerLower.some((h) => h.includes("phase") || h.includes("stage")) &&
        headerLower.some((h) => h.includes("ai") || h.includes("time"))
      ) {
        headerFound = true;
        inTable = true;
        continue;
      }
    }

    // Skip separator row (---|---|---)
    if (inTable && /^[-:|]+$/.test(cells.join(""))) {
      continue;
    }

    // Parse data row
    if (inTable && cells.length >= 3) {
      const phase = cells[0]!.replace(/\*\*/g, "").trim();
      const aiTimeRaw = cells[1]!;
      const humanRaw = cells[2]!;
      const speedupRaw = cells[3] ?? "";

      const aiTime = parseTime(aiTimeRaw);
      const humanEstimate = parseTime(humanRaw);

      if (!aiTime) {
        if (!/^(tbd|n\/a|-|—)$/i.test(aiTimeRaw.trim())) {
          warnings.push(
            `Could not parse AI time "${aiTimeRaw}" for phase "${phase}"`
          );
        }
        continue;
      }

      if (!humanEstimate) {
        if (!/^(tbd|n\/a|-|—)$/i.test(humanRaw.trim())) {
          warnings.push(
            `Could not parse human estimate "${humanRaw}" for phase "${phase}"`
          );
        }
        continue;
      }

      // Parse or calculate speedup
      let speedupLow: number;
      let speedupHigh: number;

      const parsedSpeedup = parseSpeedup(speedupRaw);
      if (parsedSpeedup) {
        [speedupLow, speedupHigh] = parsedSpeedup;
      } else {
        // Calculate from times: human / AI
        speedupLow =
          aiTime.high_minutes > 0
            ? humanEstimate.low_minutes / aiTime.high_minutes
            : 0;
        speedupHigh =
          aiTime.low_minutes > 0
            ? humanEstimate.high_minutes / aiTime.low_minutes
            : 0;
      }

      phases.push({
        phase,
        ai_time: aiTime,
        human_estimate: humanEstimate,
        speedup_low: Math.round(speedupLow * 100) / 100,
        speedup_high: Math.round(speedupHigh * 100) / 100,
      });
    }
  }

  if (!headerFound) {
    warnings.push("No metrics table found in spec body");
  }

  return { phases, warnings };
}

// ---------------------------------------------------------------------------
// Main spec parser
// ---------------------------------------------------------------------------

/**
 * Parse a single SDD spec file into a ParsedSpec.
 * Accepts the file content as a string — no file I/O.
 */
export function parseSpec(input: SpecFileInput): ParsedSpec {
  const warnings: string[] = [];
  // WHY: Normalize \r\n → \n so regexes work on Windows (JS `.` doesn't match \r)
  const content = input.content.replace(/\r\n/g, "\n");

  // Extract frontmatter
  const extracted = extractFrontmatter(content);
  if (!extracted) {
    warnings.push("No YAML frontmatter found");
    return {
      spec_id: extractSpecIdFromFilename(input.filename),
      title: "",
      status: "draft",
      complexity_tier: "standard",
      first_pass_gate: "n/a",
      phases: [],
      totals: null,
      warnings: [...warnings, "Returning defaults due to missing frontmatter"],
    };
  }

  const { frontmatter, body } = extracted;

  // Parse frontmatter fields with validation
  const specId =
    frontmatter["spec_id"] ?? extractSpecIdFromFilename(input.filename);
  if (!specId) {
    warnings.push("Missing spec_id in frontmatter");
  }

  const title = frontmatter["title"] ?? "";
  if (!title) {
    warnings.push("Missing title in frontmatter");
  }

  const rawStatus = frontmatter["status"]?.toLowerCase() ?? "draft";
  const status: SpecStatus = VALID_STATUSES.includes(rawStatus as SpecStatus)
    ? (rawStatus as SpecStatus)
    : (() => {
        warnings.push(
          `Unknown status "${rawStatus}", defaulting to "draft"`
        );
        return "draft" as SpecStatus;
      })();

  const rawTier =
    frontmatter["complexity_tier"]?.toLowerCase() ?? "standard";
  const complexityTier: ComplexityTier = VALID_TIERS.includes(
    rawTier as ComplexityTier
  )
    ? (rawTier as ComplexityTier)
    : (() => {
        warnings.push(
          `Unknown complexity_tier "${rawTier}", defaulting to "standard"`
        );
        return "standard" as ComplexityTier;
      })();

  const rawFirstPass =
    frontmatter["first_pass_gate"]?.toLowerCase() ?? "n/a";
  const firstPassGate: FirstPassGate = VALID_FIRST_PASS.includes(
    rawFirstPass as FirstPassGate
  )
    ? (rawFirstPass as FirstPassGate)
    : (() => {
        warnings.push(
          `Unknown first_pass_gate "${rawFirstPass}", defaulting to "n/a"`
        );
        return "n/a" as FirstPassGate;
      })();

  // Parse metrics table
  const { phases, warnings: tableWarnings } = parseMetricsTable(body);
  warnings.push(...tableWarnings);

  // Separate totals row from phase rows
  const totalsIndex = phases.findIndex((p) =>
    /^total$/i.test(p.phase)
  );
  let totals: PhaseMetrics | null = null;
  const phaseRows =
    totalsIndex >= 0
      ? (() => {
          totals = phases[totalsIndex]!;
          return [...phases.slice(0, totalsIndex), ...phases.slice(totalsIndex + 1)];
        })()
      : phases;

  return {
    spec_id: specId || "UNKNOWN",
    title,
    status,
    complexity_tier: complexityTier,
    first_pass_gate: firstPassGate,
    phases: phaseRows,
    totals,
    warnings,
  };
}

function extractSpecIdFromFilename(filename: string): string {
  const match = filename.match(/SPEC-(\d+)/i);
  return match ? `SPEC-${match[1]}` : "";
}
