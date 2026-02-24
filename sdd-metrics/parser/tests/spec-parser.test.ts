import { describe, it, expect } from "vitest";
import {
  parseTime,
  parseSpeedup,
  extractFrontmatter,
  parseSpec,
} from "../src/spec-parser.js";

// ---------------------------------------------------------------------------
// parseTime
// ---------------------------------------------------------------------------
describe("parseTime", () => {
  it("parses minutes with ~ prefix", () => {
    const result = parseTime("~80 min");
    expect(result).toEqual({
      low_minutes: 80,
      high_minutes: 80,
      raw: "~80 min",
    });
  });

  it("parses minutes shorthand", () => {
    const result = parseTime("90m");
    expect(result).toEqual({
      low_minutes: 90,
      high_minutes: 90,
      raw: "90m",
    });
  });

  it("parses hours with decimal", () => {
    const result = parseTime("2.5h");
    expect(result).toEqual({
      low_minutes: 150,
      high_minutes: 150,
      raw: "2.5h",
    });
  });

  it("parses hours long form", () => {
    const result = parseTime("3 hours");
    expect(result).toEqual({
      low_minutes: 180,
      high_minutes: 180,
      raw: "3 hours",
    });
  });

  it("parses hour range", () => {
    const result = parseTime("13-18 hours");
    expect(result).toEqual({
      low_minutes: 780,
      high_minutes: 1080,
      raw: "13-18 hours",
    });
  });

  it("parses hour range with ~", () => {
    const result = parseTime("~2-3h");
    expect(result).toEqual({
      low_minutes: 120,
      high_minutes: 180,
      raw: "~2-3h",
    });
  });

  it("parses minute range", () => {
    const result = parseTime("30-45 min");
    expect(result).toEqual({
      low_minutes: 30,
      high_minutes: 45,
      raw: "30-45 min",
    });
  });

  it("parses compound format: 1h 30m", () => {
    const result = parseTime("1h 30m");
    expect(result).toEqual({
      low_minutes: 90,
      high_minutes: 90,
      raw: "1h 30m",
    });
  });

  it("parses compound format with ~ prefix", () => {
    const result = parseTime("~2h 15min");
    expect(result).toEqual({
      low_minutes: 135,
      high_minutes: 135,
      raw: "~2h 15min",
    });
  });

  it("parses bare number as minutes", () => {
    const result = parseTime("45");
    expect(result).toEqual({
      low_minutes: 45,
      high_minutes: 45,
      raw: "45",
    });
  });

  it("returns null for TBD", () => {
    expect(parseTime("TBD")).toBeNull();
  });

  it("returns null for n/a", () => {
    expect(parseTime("n/a")).toBeNull();
  });

  it("returns null for dash", () => {
    expect(parseTime("-")).toBeNull();
    expect(parseTime("—")).toBeNull();
  });

  it("returns null for empty string", () => {
    expect(parseTime("")).toBeNull();
  });

  it("handles 'hrs' unit", () => {
    const result = parseTime("2 hrs");
    expect(result).toEqual({
      low_minutes: 120,
      high_minutes: 120,
      raw: "2 hrs",
    });
  });

  it("handles decimal range", () => {
    const result = parseTime("1.5-2.5 hours");
    expect(result).toEqual({
      low_minutes: 90,
      high_minutes: 150,
      raw: "1.5-2.5 hours",
    });
  });
});

// ---------------------------------------------------------------------------
// parseSpeedup
// ---------------------------------------------------------------------------
describe("parseSpeedup", () => {
  it("parses range speedup", () => {
    expect(parseSpeedup("~10-14x")).toEqual([10, 14]);
  });

  it("parses single speedup", () => {
    expect(parseSpeedup("2x")).toEqual([2, 2]);
  });

  it("parses decimal speedup", () => {
    expect(parseSpeedup("~3.5x")).toEqual([3.5, 3.5]);
  });

  it("returns null for unparseable", () => {
    expect(parseSpeedup("fast")).toBeNull();
  });

  it("returns null for empty", () => {
    expect(parseSpeedup("")).toBeNull();
  });
});

// ---------------------------------------------------------------------------
// extractFrontmatter
// ---------------------------------------------------------------------------
describe("extractFrontmatter", () => {
  it("extracts YAML frontmatter and body", () => {
    const content = `---
spec_id: SPEC-001
title: Test Spec
status: deployed
---

# Body content here
`;
    const result = extractFrontmatter(content);
    expect(result).not.toBeNull();
    expect(result!.frontmatter["spec_id"]).toBe("SPEC-001");
    expect(result!.frontmatter["title"]).toBe("Test Spec");
    expect(result!.frontmatter["status"]).toBe("deployed");
    expect(result!.body).toContain("# Body content here");
  });

  it("returns null when no frontmatter", () => {
    expect(extractFrontmatter("# Just a heading\n\nSome text")).toBeNull();
  });

  it("handles extra fields gracefully", () => {
    const content = `---
spec_id: SPEC-005
title: Extra fields
custom_field: some value
---

Body.
`;
    const result = extractFrontmatter(content);
    expect(result!.frontmatter["custom_field"]).toBe("some value");
  });
});

// ---------------------------------------------------------------------------
// parseSpec
// ---------------------------------------------------------------------------
describe("parseSpec", () => {
  it("parses a complete spec file", () => {
    const content = `---
spec_id: SPEC-001
title: Config change
status: deployed
complexity_tier: trivial
first_pass_gate: yes
---

# SPEC-001: Config change

## Effort Comparison

| Phase | AI Time | Human Estimate | Speedup |
|-------|---------|----------------|---------|
| Spec Writing | ~5 min | 30 min | ~6x |
| Implementation | ~10 min | 1.5-2 hours | ~9-12x |
| Total | ~15 min | 2-3 hours | ~8-12x |
`;

    const result = parseSpec({ filename: "SPEC-001-config.md", content });

    expect(result.spec_id).toBe("SPEC-001");
    expect(result.title).toBe("Config change");
    expect(result.status).toBe("deployed");
    expect(result.complexity_tier).toBe("trivial");
    expect(result.first_pass_gate).toBe("yes");
    expect(result.phases).toHaveLength(2);
    expect(result.totals).not.toBeNull();
    expect(result.totals!.phase).toBe("Total");
    expect(result.totals!.ai_time.low_minutes).toBe(15);
    expect(result.totals!.human_estimate.low_minutes).toBe(120);
    expect(result.totals!.human_estimate.high_minutes).toBe(180);
    expect(result.warnings).toHaveLength(0);
  });

  it("handles missing frontmatter gracefully", () => {
    const content = `# No frontmatter here

Just a body.
`;
    const result = parseSpec({ filename: "SPEC-099-broken.md", content });
    expect(result.spec_id).toBe("SPEC-099");
    expect(result.warnings.length).toBeGreaterThan(0);
  });

  it("handles unknown status gracefully", () => {
    const content = `---
spec_id: SPEC-010
title: Unknown status
status: archived
complexity_tier: standard
first_pass_gate: n/a
---

Body.
`;
    const result = parseSpec({ filename: "SPEC-010.md", content });
    expect(result.status).toBe("draft");
    expect(result.warnings).toContain(
      'Unknown status "archived", defaulting to "draft"'
    );
  });

  it("calculates speedup from times when not provided", () => {
    const content = `---
spec_id: SPEC-020
title: No speedup column
status: deployed
complexity_tier: standard
first_pass_gate: yes
---

| Phase | AI Time | Human Estimate |
|-------|---------|----------------|
| Total | 60 min | 6 hours |
`;
    const result = parseSpec({ filename: "SPEC-020.md", content });
    expect(result.totals).not.toBeNull();
    // 360 min / 60 min = 6x
    expect(result.totals!.speedup_low).toBe(6);
    expect(result.totals!.speedup_high).toBe(6);
  });

  it("handles metrics table with Stage header instead of Phase", () => {
    const content = `---
spec_id: SPEC-030
title: Stage header variant
status: deployed
complexity_tier: trivial
first_pass_gate: yes
---

| Stage | AI Time | Human Estimate | Speedup |
|-------|---------|----------------|---------|
| Total | ~20 min | 2h | ~6x |
`;
    const result = parseSpec({ filename: "SPEC-030.md", content });
    expect(result.totals).not.toBeNull();
    expect(result.totals!.ai_time.low_minutes).toBe(20);
  });
});
