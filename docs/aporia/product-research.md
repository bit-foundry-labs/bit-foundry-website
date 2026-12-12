# Aporia product research

## Positioning
A question-centered research reasoning environment within Bit Foundry Labs. Public knowledge and basic inquiry tools remain free; paid capabilities must deliver validated workflow value.

## Competitor investigation backlog
These are preliminary research targets, not completed hands-on evaluations.

| Product | Capability to investigate | Official starting point |
|---|---|---|
| ResearchRabbit | Iterative literature discovery | https://www.researchrabbit.ai/ |
| Litmaps | Citation maps, alerts, Zotero workflows | https://www.litmaps.com/ |
| Connected Papers | Graph readability and exploration | https://www.connectedpapers.com/ |
| Elicit | Evidence extraction and provenance | https://elicit.com/ |
| Consensus | Evidence synthesis and disagreement | https://consensus.app/ |
| Inciteful | Citation paths across fields | https://inciteful.xyz/ |
| Obsidian | Local-first notes, Canvas, extensibility | https://obsidian.md/ |
| Zotero | Bibliographic management and portability | https://www.zotero.org/ |
| scite | Citation context and supporting/contrasting evidence | https://scite.ai/ |
| Kialo | Argument decomposition | https://www.kialo.com/ |
| OSF | Reproducibility and preregistration | https://osf.io/ |

## Benchmark protocol
Use identical tasks, time budgets and source corpora where possible. Record product version, date, tier, exact queries, outputs, time, errors, missing sources, export fidelity and cost. Mark untested capabilities unknown, not absent. Evaluate against a manually reviewed reference set; record disagreements and uncertainty.

Initial tasks: identify RT-unsafe vendor Linux driver behavior; compare carbon-aware scheduling tradeoffs; distinguish competing theories of consciousness. Use public materials only. Do not upload unpublished research to third parties without authorization.

Weights: source accuracy 20, gap identification 15, critical reasoning 15, organization 10, interdisciplinary discovery 10, portability 10, usability 10, privacy/efficiency 5, cost/accessibility 5. Score each criterion 0–4 with evidence; do not rank incomplete evaluations.

## Differentiation hypotheses
- Typed question-centered evidence graphs with explicit provenance and limitations.
- Traceable changes in hypotheses and reasoning.
- Integrated question decomposition, experiment design and critical review.
- Interoperability rather than replacement of reference managers and note tools.
- Transparent search coverage and uncertainty; avoid equating missing search results with research gaps.

These are hypotheses, not claims of uniqueness or demand.

## Engineering sequence
1. Validate current draft PR and correct defects.
2. Define versioned project schema, stable identifiers, typed edges, provenance and import validation.
3. Implement lossless project round trip and Obsidian Markdown/JSON Canvas export.
4. Implement Zotero-compatible bibliographic import and export; verify identifiers and deduplication.
5. Prototype epistemic graph; evaluate task performance against baseline workflows.
6. Test willingness to pay before introducing accounts, synchronization or billing.

## Success measures
Time to produce a defensible research question; verified source coverage; unsupported claim rate; export/import fidelity; task completion and accessibility; repeat use; willingness to pay. Do not optimize for time spent or AI requests.

## Integration references to verify
- https://jsoncanvas.org/
- https://www.zotero.org/support/dev/web_api/v3/start
- https://docs.openalex.org/
- https://www.w3.org/TR/prov-o/

## Ethical constraints
No sale of unpublished ideas, no mandatory account for core local tools, no fabricated citations, no undisclosed AI inference, no cultural knowledge extraction without community authorization. Prefer deterministic tools and measured computational budgets. Respect source licenses and competitor terms; learn from workflows, not proprietary code or assets.
