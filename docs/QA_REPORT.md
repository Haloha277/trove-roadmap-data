# QA Report — 2026-12-10

## Scope checked

- Repository and default branch inspected.
- Dataset fetched back from GitHub after the latest data commit.
- JSON parsing: PASS.
- Categories: 7.
- Roadmaps: 14.
- Topic entries: 168.
- Resource entries: 173.
- Unique external URLs: 122.
- Category references: PASS.
- Unique category, roadmap, and topic IDs: PASS.
- Prerequisite references: PASS.
- Prerequisite cycle check: PASS.
- Resource URL scheme check: PASS (HTTPS only).
- Structural GitHub Actions validation: PASS on latest data commit.
- External link audit workflow: PASS; report artifact generated.

## External URL audit

Latest audit:
- Workflow run: https://github.com/Haloha277/trove-roadmap-data/actions/runs/48464094544
- Artifact: `roadmap-link-audit` (JSON and Markdown report; downloadable from the workflow run).
- Audit timestamp: 2026-12-10T03:24:51Z.
- Unique URLs probed: 122.
- HTTP 2xx/3xx (including partial-content 206): 110.
- HTTP 403: 6.
- Timeouts: 6.
- HTTP 404: 0.

Six URLs returned 403 (access denied to the automated checker) and six British Council LearnEnglish URLs timed out. These 12 results are **inconclusive**, not confirmed dead links. Users may be able to open them in a normal browser. The earlier confirmed 404s were replaced with updated destination URLs, then the audit was rerun.

A successful HTTP response proves only that the URL responded to this probe; it does not guarantee the linked content is still pedagogically relevant or remains unchanged. The 403/timeout cases should receive periodic manual spot checks.

## Not part of this repository phase

- The dataset has not yet been integrated into the Trove frontend; frontend integration is intentionally deferred until the complete Trove tool set is ready.
- No live API or Vercel deployment is required for this static catalog repository.
- No individual resource should be labelled editorially verified solely because its URL returned 2xx/3xx.

## Final interpretation

Structural validation and the external link-audit workflow both completed successfully. The catalog contains no confirmed 404 URLs in the latest audit. Twelve URLs remain inconclusive due to access restrictions or timeouts and are transparently documented above.
