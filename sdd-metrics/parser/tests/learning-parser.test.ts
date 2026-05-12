import { describe, it, expect } from "vitest";
import { parseLearningEvents } from "../src/learning-parser.js";

describe("parseLearningEvents", () => {
  it("parses a valid learning events file", () => {
    const content = `
events:
  - id: ESC-001
    type: escape
    spec: SPEC-005
    severity: high
    gate: qa
    description: Form submission failed in production
    impact: Users could not submit contact form for 2 hours
  - id: CATCH-001
    type: catch
    spec: SPEC-003
    gate: arch
    description: Caught missing error handling in API route
    impact: Prevented 500 errors in production
`;

    const { events, warnings } = parseLearningEvents(content);
    expect(warnings).toHaveLength(0);
    expect(events).toHaveLength(2);

    expect(events[0]!.id).toBe("ESC-001");
    expect(events[0]!.type).toBe("escape");
    expect(events[0]!.severity).toBe("high");
    expect(events[0]!.gate).toBe("qa");

    expect(events[1]!.id).toBe("CATCH-001");
    expect(events[1]!.type).toBe("catch");
    expect(events[1]!.severity).toBeNull();
    expect(events[1]!.gate).toBe("arch");
  });

  it("warns on escape without severity", () => {
    const content = `
events:
  - id: ESC-002
    type: escape
    spec: SPEC-010
    gate: deploy
    description: Missing severity
    impact: Unknown
`;
    const { events, warnings: _topWarnings } = parseLearningEvents(content);
    expect(events[0]!.warnings).toContain(
      'Event "ESC-002": escape event missing required severity'
    );
  });

  it("handles unknown type gracefully", () => {
    const content = `
events:
  - id: UNK-001
    type: incident
    spec: SPEC-010
    gate: qa
    description: Unknown event type
    impact: Test
`;
    const { events } = parseLearningEvents(content);
    expect(events[0]!.type).toBe("gap");
    expect(events[0]!.warnings).toContain(
      'Event "UNK-001": unknown type "incident", defaulting to "gap"'
    );
  });

  it("handles missing events array", () => {
    const { events, warnings } = parseLearningEvents("not_events: true\n");
    expect(events).toHaveLength(0);
    expect(warnings).toContain(
      'No "events" array found in learning events file'
    );
  });

  it("handles invalid YAML", () => {
    // The yaml library is lenient with many malformed inputs.
    // Use a truly broken YAML structure that triggers a parse error.
    const { events, warnings } = parseLearningEvents(":\n  :\n    - :\n  bad:\n- ][");
    expect(events).toHaveLength(0);
    expect(warnings.length).toBeGreaterThan(0);
  });

  it("handles missing fields with warnings", () => {
    const content = `
events:
  - type: gap
    gate: spec
`;
    const { events } = parseLearningEvents(content);
    expect(events[0]!.id).toBe("event-0");
    expect(events[0]!.warnings).toContain("Event at index 0: missing id");
    expect(events[0]!.warnings).toContain(
      'Event "event-0": missing spec reference'
    );
    expect(events[0]!.warnings).toContain(
      'Event "event-0": missing description'
    );
  });
});
