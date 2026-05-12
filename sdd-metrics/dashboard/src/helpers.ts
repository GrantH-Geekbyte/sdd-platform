// WHY: These helpers bridge parser types (lowercase enums, nested objects) to
// display values (capitalized, flat) without polluting component logic.

import type {
  ComplexityTier,
  SpecStatus,
  FirstPassGate,
  GateType,
  GateEffectiveness,
} from "../../parser/src/types.js";

/** "trivial" → "Trivial" */
export function displayTier(tier: ComplexityTier): string {
  return tier.charAt(0).toUpperCase() + tier.slice(1);
}

/** "deployed" → "Deployed", "in-progress" → "In-Progress" */
export function displayStatus(status: SpecStatus): string {
  return status
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join("-");
}

/** "spec" → "Spec Gate", "qa" → "QA Gate", "ci" → "CI/CD" */
export function displayGateName(gate: GateType): string {
  const map: Record<string, string> = {
    spec: "Spec Gate",
    arch: "Arch Gate",
    qa: "QA Gate",
    deploy: "Deploy Gate",
    ci: "CI/CD",
    staging: "Staging",
    dev: "Dev",
  };
  return map[gate] || gate;
}

/** "yes" → true, "no" → false, "n/a" → null */
export function fpToBoolean(fp: FirstPassGate): boolean | null {
  if (fp === "yes") return true;
  if (fp === "no") return false;
  return null;
}

/**
 * Select the appropriate display rate for a gate.
 * QA gates use catch_rate (their primary function is catching defects).
 * All other gates use first_pass_rate (their primary function is first-pass quality).
 */
export function getGateDisplayRate(ge: GateEffectiveness): number | null {
  if (ge.gate === "qa") return ge.catch_rate;
  return ge.first_pass_rate;
}

/**
 * Compute the "X/Y" pass string for display.
 * QA gates: "catches / (catches + escapes)"
 * Other gates: "first_pass_count / (first_pass_count + rework_count)"
 */
export function getGatePassString(ge: GateEffectiveness): string {
  if (ge.gate === "qa") {
    const total = ge.catches + ge.escapes;
    return total > 0 ? `${ge.catches}/${total}` : "—";
  }
  const total = ge.first_pass_count + ge.rework_count;
  return total > 0 ? `${ge.first_pass_count}/${total}` : "—";
}
