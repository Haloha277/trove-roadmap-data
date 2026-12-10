# Trove Roadmap Data

Curated roadmap catalog for the **Roadmap** tool inside Trove.

## Scope

This repository stores structured learning-roadmap metadata and outbound learning references. It is a **directory**, not an LMS or course platform. It intentionally does not implement lessons, quizzes, user progress, accounts, or tracking.

## Contents

- `data/roadmaps.json` — categories, roadmaps, phases, topics, prerequisites, and resource links.
- `scripts/validate.mjs` — local structural validator.
- `.github/workflows/validate.yml` — validation on pushes and pull requests.
- `docs/CONTENT_POLICY.md` — curation and verification rules.
- `docs/QA_REPORT.md` — current quality-assurance status and limitations.

## Current catalog

- 7 categories
- 14 roadmaps
- 168 topic entries
- 173 outbound resource links

## Data model

`categories[]` defines the seven top-level areas. `roadmaps[]` references a category by `categoryId`. Each roadmap contains ordered `phases[]`; each phase contains ordered `topics[]`. Topic prerequisites reference other topic IDs in the same roadmap. Resources are outbound links with a title and type.

## Local validation

Requires Node.js 18 or newer.

```bash
npm run validate
```

The validator checks JSON parsing, required fields, unique IDs, category references, prerequisite references, cycles in prerequisites, HTTPS resource URLs, and basic roadmap integrity. It does **not** prove that every remote page is online or that a source's content is unchanged.

## Integration notes

- Load `data/roadmaps.json` as a static asset or import it at build time.
- Keep the existing Trove design system, navigation, typography, colors, spacing, and interaction patterns.
- Keep the UI compact: category → roadmap list → selected roadmap → selected topic resources.
- Do not turn this into a learning dashboard. No progress bars, quizzes, course player, or invented completion statistics.
- Open resource URLs directly; label the source type and avoid embedding or copying third-party course content.

## Versioning

Catalog schema: `1.0.0`  
Catalog data: `0.1.0`

The preparation date in the dataset is not a claim that every external URL was live-tested on that date.
