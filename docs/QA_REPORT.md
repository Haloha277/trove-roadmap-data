# QA Report — 2026-12-10

## Scope checked

- Repository and default branch inspected.
- JSON dataset fetched back from GitHub after commit.
- JSON parsing: PASS.
- Category count: 7.
- Roadmap count: 14.
- Topic count: 168.
- Resource link count: 173.
- Category references: PASS.
- Unique category, roadmap, and topic IDs: PASS.
- Prerequisite references: PASS after correcting the finance-insurance dependency.
- Prerequisite cycle check: PASS.
- Resource URL scheme check: PASS (all links use HTTPS after upgrading the Modern Robotics link).

## Automated link audit added

A separate GitHub Actions workflow now checks unique external resource URLs on pushes, supports manual runs, and runs monthly. It uploads a timestamped JSON/Markdown report as a workflow artifact. The workflow is deliberately separate from structural validation because some providers may block automated probes.

## Not yet verified

- Live HTTP availability and redirect destinations for all 173 links have not been checked.
- Editorial relevance of every individual linked page has not yet received a separate human review.
- The dataset has not yet been integrated into the Trove frontend; frontend integration is intentionally deferred until the complete Trove tool set is ready.
- GitHub Actions execution must be confirmed from the repository's Actions tab after the workflow trigger.

## Important interpretation

Structural validation is not a live-link audit. A syntactically valid HTTPS URL may still redirect, require sign-in, move, or become unavailable. Do not display a "verified" badge for individual links until a timestamped availability check and relevance review exist.
