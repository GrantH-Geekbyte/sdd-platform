---
spec_id: SPEC-001
title: Update deployment region config
status: deployed
complexity_tier: trivial
first_pass_gate: yes
last_updated: 2026-02-10
deployed_date: 2026-02-10
---

# SPEC-001: Update Deployment Region Config

## Summary

Update the Vercel deployment configuration to add the `iad1` (US East) region
as the primary function region, matching where the database is hosted. This
reduces cold start latency by colocating compute and data.

## Decision Rationale

Chose `iad1` over `sfo1` because the Vercel Postgres instance is in US East.
Latency improvement is ~40ms per cold start based on Vercel's region benchmarks.

## Acceptance Criteria

1. `vercel.json` includes `"regions": ["iad1"]`
2. Functions deploy to US East region
3. No changes to application behavior

## Effort Comparison

| Phase | AI Time | Human Estimate | Speedup |
|-------|---------|----------------|---------|
| Spec Writing | ~3 min | 15-20 min | ~5-7x |
| Architecture Review | ~2 min | 10-15 min | ~5-8x |
| Implementation | ~5 min | 45-60 min | ~9-12x |
| Deployment | ~5 min | 30-45 min | ~6-9x |
| Total | ~15 min | 2-3 hours | ~8-12x |
