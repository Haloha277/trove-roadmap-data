# QA Report — 2026-12-10

## Production deployment

- Vercel project: `trove-roadmap`.
- Production domain: https://trove-roadmap.vercel.app
- Latest verified deployment: `dpl_3EhXye8Td8S9k74se9g5dpXmgxps`.
- Source commit: `ad4c09a3e812303f4048e431cad0aaf319dcc475`.
- Vercel deployment state: READY; production alias assigned; alias error: none.
- Live HTTP checks performed through Vercel's authenticated URL fetch:
  - `GET /`: HTTP 200; Roadmap Catalog landing page returned.
  - `GET /api/health`: HTTP 200; JSON reports `ok: true`, service `trove-roadmap`, status `healthy`.
  - `GET /api/roadmaps`: HTTP 200; JSON catalog returned with expected content type and CORS headers.
- The live API response was parsed and counted: 7 categories, 14 roadmaps, 42 phases, 168 topics, 173 resources, and 122 unique resource URLs.
- A GitHub Actions production smoke-test workflow was added to verify root, health, catalog counts, CORS preflight (OPTIONS 204), and unsupported method handling (POST 405) on every push to main and via manual dispatch. Its first run is triggered by the following commit; record the final run URL and conclusion after completion.

## Catalog integrity

- JSON parsing: PASS.
- Categories: 7.
- Roadmaps: 14.
- Phases: 42.
- Topic entries: 168.
- Resource entries: 173.
- Unique external URLs: 122.
- Category references: PASS.
- Unique category, roadmap, and topic IDs: PASS.
- Prerequisite references: PASS.
- Prerequisite cycle check: PASS.
- Resource URL scheme check: PASS (HTTPS only).
- Structural GitHub Actions validation: PASS on the latest catalog commit.

## External URL audit

Latest completed external audit:
- Workflow run: https://github.com/Haloha277/trove-roadmap-data/actions/runs/48468030771
- Artifact: `roadmap-link-audit` (JSON and Markdown report; downloadable from the workflow run).
- Unique URLs probed: 122.
- HTTP 2xx/3xx (including partial-content 206): 110.
- HTTP 403: 6.
- Timeouts: 6.
- HTTP 404: 0.

Six URLs returned 403 (access denied to the automated checker) and six British Council LearnEnglish URLs timed out. These 12 results are **inconclusive**, not confirmed dead links. Users may be able to open them in a normal browser. Earlier confirmed 404 destinations were replaced and the audit rerun.

A successful HTTP response proves only that the URL responded to this probe; it does not guarantee that the linked content remains pedagogically relevant or unchanged. The 403/timeout cases should receive periodic manual spot checks.

## Frontend integration

- The catalog API is deployed and live.
- The dataset has not yet been integrated into the Trove frontend; frontend integration remains intentionally deferred until the complete Trove tool set is ready.
- No individual resource should be labelled editorially verified solely because its URL returned 2xx/3xx.

## Final interpretation

The production root and both API GET endpoints have been verified with HTTP 200, and the live catalog response matches the expected dataset counts. Structural validation passes and the latest completed external link audit contains no confirmed HTTP 404 responses. Twelve external URLs remain inconclusive (six 403 and six timeouts). The additional automated production smoke test will provide repeatable verification of OPTIONS and unsupported-method behavior once its first run completes.
