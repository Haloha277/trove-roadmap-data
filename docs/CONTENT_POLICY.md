# Content curation and link verification policy

## Editorial principles

1. Roadmaps describe a sensible prerequisite order, not a guaranteed career path.
2. A topic is a short navigation label and description, not copied lesson content.
3. Prefer official documentation, standards bodies, universities, public educational institutions, and established non-profit learning resources.
4. Add third-party resources only when they are relevant to the exact topic.
5. Do not imply endorsement by a linked organization.
6. Do not make claims about certification, employment, or mastery unless the linked provider explicitly supports them.

## Link status

The structural validator checks that resource URLs are HTTPS and syntactically valid. This is not equivalent to a live HTTP availability check. A separate periodic link checker should record:
- checkedAt
- HTTP status or failure class
- final URL after redirects
- manual relevance review status

Do not mark a link "verified" merely because it is syntactically valid or appeared in a search result.

## Prerequisites

- Prerequisites must point to existing topic IDs within the same roadmap.
- Avoid circular dependencies.
- Topic order should remain useful even if a UI displays the phases as a simple list.
- A prerequisite is guidance, not a hard gate.

## Display rules

- Keep the first screen focused on categories and a small number of roadmap cards.
- Reveal phase/topic detail only after the user opens a roadmap.
- Reveal outbound links only after a topic is selected.
- Preserve the host product's design system.
- Do not add course-like functionality or progress tracking.
