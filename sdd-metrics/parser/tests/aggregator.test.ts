import { describe, it, expect } from "vitest";
import { aggregate } from "../src/aggregator.js";
import type { LearningEvent, ParsedSpec } from "../src/types.js";

function makeSpec(overrides: Partial<ParsedSpec> = {}): ParsedSpec {
  return {
    spec_id: "SPEC-001",
    title: "Test",
    status: "deployed",
    complexity_tier: "standard",
    first_pass_gate: "yes",
    phases: [],
    totals: {
      phase: "Total",
      ai_time: { low_minutes: 60, high_minutes: 60, raw: "60 min" },
      human_estimate: { low_minutes: 360, high_minutes: 480, raw: "6-8 hours" },
      speedup_low: 6,
      speedup_high: 8,
    },
    warnings: [],
    ...overrides,
  };
}

function makeEvent(overrides: Partial<LearningEvent> = {}): LearningEvent {
  return {
    id: "EVT-001",
    type: "catch",
    spec: "SPEC-001",
    severity: null,
    gate: "qa",
    description: "Test event",
    impact: "Test impact",
    warnings: [],
    ...overrides,
  };
}

describe("aggregate", () => {
  it("computes correct summary for multiple specs", () => {
    const specs = [
      makeSpec({
        spec_id: "SPEC-001",
        complexity_tier: "trivial",
        first_pass_gate: "yes",
        totals: {
          phase: "Total",
          ai_time: { low_minutes: 15, high_minutes: 15, raw: "15 min" },
          human_estimate: { low_minutes: 120, high_minutes: 180, raw: "2-3h" },
          speedup_low: 8,
          speedup_high: 12,
        },
      }),
      makeSpec({
        spec_id: "SPEC-002",
        complexity_tier: "standard",
        first_pass_gate: "no",
        totals: {
          phase: "Total",
          ai_time: { low_minutes: 120, high_minutes: 120, raw: "120 min" },
          human_estimate: {
            low_minutes: 480,
            high_minutes: 720,
            raw: "8-12h",
          },
          speedup_low: 4,
          speedup_high: 6,
        },
      }),
    ];

    const report = aggregate("test-project", specs, []);

    expect(report.project).toBe("test-project");
    expect(report.summary.total_specs).toBe(2);
    expect(report.summary.deployed_specs).toBe(2);
    expect(report.summary.total_ai_minutes).toBe(135);
    expect(report.summary.total_human_low_minutes).toBe(600);
    expect(report.summary.total_human_high_minutes).toBe(900);
    // 600/135 ≈ 4.44, 900/135 ≈ 6.67
    expect(report.summary.aggregate_speedup_low).toBeCloseTo(4.44, 1);
    expect(report.summary.aggregate_speedup_high).toBeCloseTo(6.67, 1);
    expect(report.summary.first_pass_rate).toBe(0.5);
  });

  it("computes escape rate from high+ severity events", () => {
    const specs = [
      makeSpec({ spec_id: "SPEC-001" }),
      makeSpec({ spec_id: "SPEC-002" }),
      makeSpec({ spec_id: "SPEC-003", status: "draft" }),
    ];
    const events = [
      makeEvent({
        id: "ESC-001",
        type: "escape",
        severity: "high",
        gate: "qa",
      }),
      makeEvent({
        id: "ESC-002",
        type: "escape",
        severity: "low",
        gate: "qa",
      }),
      makeEvent({
        id: "ESC-003",
        type: "escape",
        severity: "critical",
        gate: "deploy",
      }),
    ];

    const report = aggregate("test", specs, events);
    // 2 high+ escapes / 2 deployed specs = 1.0
    expect(report.summary.escape_rate_high_plus).toBe(1);
  });

  it("computes tier breakdowns", () => {
    const specs = [
      makeSpec({ spec_id: "SPEC-001", complexity_tier: "trivial" }),
      makeSpec({ spec_id: "SPEC-002", complexity_tier: "standard" }),
      makeSpec({
        spec_id: "SPEC-003",
        complexity_tier: "standard",
        status: "draft",
      }),
    ];

    const report = aggregate("test", specs, []);
    expect(report.by_tier).toHaveLength(2);

    const trivial = report.by_tier.find((t) => t.tier === "trivial");
    expect(trivial).toBeDefined();
    expect(trivial!.spec_count).toBe(1);
    expect(trivial!.deployed_count).toBe(1);

    const standard = report.by_tier.find((t) => t.tier === "standard");
    expect(standard).toBeDefined();
    expect(standard!.spec_count).toBe(2);
    expect(standard!.deployed_count).toBe(1);
  });

  it("computes gate effectiveness from events", () => {
    const specs = [
      makeSpec({ first_pass_gate: "yes" }),
      makeSpec({ spec_id: "SPEC-002", first_pass_gate: "no" }),
    ];
    const events = [
      makeEvent({ id: "C-1", type: "catch", gate: "qa" }),
      makeEvent({ id: "C-2", type: "catch", gate: "qa" }),
      makeEvent({ id: "E-1", type: "escape", gate: "qa", severity: "medium" }),
      makeEvent({ id: "C-3", type: "catch", gate: "arch" }),
    ];

    const report = aggregate("test", specs, events);

    const qaGate = report.gate_effectiveness.find((g) => g.gate === "qa");
    expect(qaGate).toBeDefined();
    expect(qaGate!.catches).toBe(2);
    expect(qaGate!.escapes).toBe(1);
    // 2 / (2+1) = 0.667
    expect(qaGate!.catch_rate).toBeCloseTo(0.667, 2);

    const archGate = report.gate_effectiveness.find((g) => g.gate === "arch");
    expect(archGate).toBeDefined();
    expect(archGate!.catches).toBe(1);
    expect(archGate!.escapes).toBe(0);

    // first_pass is tracked on spec gate only
    const specGate = report.gate_effectiveness.find((g) => g.gate === "spec");
    expect(specGate).toBeDefined();
    expect(specGate!.first_pass_count).toBe(1);
    expect(specGate!.rework_count).toBe(1);
    expect(specGate!.first_pass_rate).toBe(0.5);
  });

  it("handles empty inputs", () => {
    const report = aggregate("empty-project", [], []);
    expect(report.summary.total_specs).toBe(0);
    expect(report.summary.deployed_specs).toBe(0);
    expect(report.summary.aggregate_speedup_low).toBe(0);
    expect(report.summary.first_pass_rate).toBe(0);
    expect(report.gate_effectiveness).toHaveLength(0);
    expect(report.by_tier).toHaveLength(0);
  });

  it("includes generated_at timestamp", () => {
    const report = aggregate("test", [], []);
    expect(report.generated_at).toBeTruthy();
    // Should be a valid ISO string
    expect(new Date(report.generated_at).toISOString()).toBe(
      report.generated_at
    );
  });
});
