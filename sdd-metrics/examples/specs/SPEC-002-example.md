---
spec_id: SPEC-002
title: Integrate analytics event tracking API
status: deployed
complexity_tier: standard
first_pass_gate: no
last_updated: 2026-02-18
deployed_date: 2026-02-18
---

# SPEC-002: Integrate Analytics Event Tracking API

## Summary

Add server-side event tracking by integrating with an analytics provider's
REST API. Events are sent from Next.js API routes on key user actions
(page views, form submissions, CTA clicks). No client-side SDK — all tracking
is server-side to respect user privacy and avoid ad blockers.

## Decision Rationale

Server-side over client-side because: (1) more reliable data collection,
(2) no impact on page load performance, (3) privacy-friendly — no cookies
or client fingerprinting. Chose the REST API over the SDK to avoid a
runtime dependency in the Node.js bundle.

## Acceptance Criteria

1. API route `POST /api/track` accepts event payloads
2. Events forwarded to analytics provider with retry on failure
3. Input validation rejects malformed payloads with 400 response
4. API key stored in environment variable, never exposed client-side
5. Rate limiting prevents abuse (100 req/min per IP)
6. Integration tests cover success, validation failure, and provider error paths

## Effort Comparison

| Phase | AI Time | Human Estimate | Speedup |
|-------|---------|----------------|---------|
| Spec Writing | ~15 min | 1-1.5 hours | ~4-6x |
| Architecture Review | ~10 min | 45-60 min | ~5-6x |
| Implementation + Test | ~80 min | 5-8 hours | ~4-6x |
| Deployment | ~15 min | 30-45 min | ~2-3x |
| Total | ~120 min | 8-12 hours | ~4-6x |

## Escaped Defects

**First gate rejection:** Architecture review flagged missing rate limiting.
Added rate limiting middleware before re-submitting. Added ~20 min to
implementation time.
