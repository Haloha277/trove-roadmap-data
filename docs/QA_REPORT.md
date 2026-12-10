# QA Report — 2026-12-10

## Production deployment

- Vercel project: `trove-roadmap`.
- Production domain: https://trove-roadmap.vercel.app
- Latest production deployment: `dpl_Dh5qPgvgCxSyuYuwwWZhkmMZXF6k`.
- Latest deployment URL: https://trove-roadmap-9y9v0lmtx-bala-s-projects3.vercel.app
- Source commit: `c1bf1288346d88eaf5152431409b8b2c2948d02b`.
- Deployment state: READY; production target; alias assigned without deployment alias error.
- Live HTTP verification on the latest deployment URL:
  - `GET /`: HTTP 200; Roadmap Catalog landing page.
  - `GET /api/health`: HTTP 200; JSON reports `ok: true`, service `trove-roadmap`, status `healthy`.
  - `GET /api/roadmaps`: HTTP 200; catalog JSON returned.
- Live HTTP verification on the production alias:
  - `GET /api/health`: HTTP 200.
  - `GET /api/roadmaps`: HTTP 200 in the preceding alias check.
- Production GitHub Actions smoke test: PASS.
  - Workflow run: https://github.com/Haloha277/trove-roadmap-data/actions/runs/48468568685
  - Checks root route 200, health 200, catalog 200, CORS preflight OPTIONS 204, unsupported POST 405, JSON content type, CORS headers, and exact catalog counts.
  - Verified counts: 7 categories, 14 roadmaps, 42 phases, 168 topics, 173 resources, 122 unique resource URLs.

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
- Structural GitHub Actions validation: PASS on commit `c1bf1288346d88eaf5152431409b8b2c2948d02b`: https://github.com/Haloha277/trove-roadmap-data/actions/runs/48468568641

## External URL audit

Latest completed external audit:
- Workflow run: https://github.com/Haloha277/trove-roadmap-data/actions/runs/48468568725
- Artifact: `roadmap-link-audit` (JSON and Markdown report).
- Artifact ID: `16365571706`.
- The audit workflow completed successfully against the current catalog commit.

The prior detailed audit recorded 110 of 122 URLs returning HTTP 2xx/3xx, 6 returning HTTP 403, 6 timing out, and 0 HTTP 404. The 12 403/timeout results are inconclusive, not confirmed dead links. The latest audit artifact should be used for its exact current per-URL results.

A successful HTTP response proves only that the URL responded to the probe; it does not guarantee that the linked content remains pedagogically relevant or unchanged. The 403/timeout cases should receive periodic manual spot checks.

## Frontend integration

- The catalog API is deployed and live.
- The dataset has not yet been integrated into the Trove frontend; frontend integration remains intentionally deferred until the complete Trove tool set is ready.
- No individual resource should be labelled editorially verified solely because its URL returned 2xx/3xx.

## Final interpretation

The latest production deployment is READY and has been checked over HTTP. Root and API GET routes return HTTP 200. The automated production smoke test passes, including OPTIONS 204 and unsupported POST 405 behavior. The live dataset matches the validated catalog counts. Structural validation and the latest external-link audit workflows completed successfully. Some external destinations may remain inconclusive due to 403 responses or timeouts; those are documented rather than incorrectly labelled as dead.
