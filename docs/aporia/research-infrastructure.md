# Research infrastructure and cross-domain discovery

## Foundations
- Gentner (1983), Structure-Mapping: https://doi.org/10.1207/s15516709cog0702_3
- Falkenhainer, Forbus and Gentner (1989), Structure-Mapping Engine: https://doi.org/10.1016/0004-3702(89)90077-5
- Swanson (1986), literature-based discovery: https://pubmed.ncbi.nlm.nih.gov/3797213/
- Systematic review of LBD workflows: https://pmc.ncbi.nlm.nih.gov/articles/PMC7924697/
- OpenAlex API: https://help.openalex.org/api/

These sources motivate the design, not proof of its effectiveness.

## First vertical slice
Use OpenAlex metadata retrieval for a curated resilience constellation. Start with ecology, distributed computing and control theory. Store stable work IDs, DOI, title, publication year, source URL, retrieval date, query and access status. Deduplicate by stable identifiers. Show actual query coverage, errors and empty results. Do not infer claims from titles alone.

## Architecture
Browser -> bounded server-side scholarly API adapter -> normalized metadata cache -> curated concepts and typed relationships -> explorer. Keep API keys server-side; enforce rate limits, request timeouts, cache budgets and safe text rendering. Verify provider terms, costs and text licenses before implementation. No automatic full-text scraping.

## Relationship schema
Each edge records source and target IDs, relation type, explanation, provenance, evidence scope (metadata/abstract/full text), review status, limitations and creation date. Distinguish citations, documented mechanisms, editorial analogies and generated hypotheses. A missing search result is not a research gap.

## Discovery methods
Start with curated mechanism tags and explicit cross-domain query expansion. Then compare structural relation matching and ABC path discovery against keyword/citation baselines. Rank candidate bridges by evidence coverage, structural relevance, diversity and limitations, not novelty claims. Human review is required before presenting an inferred bridge as established. Preserve contradictory findings.

## Evaluation
Use fixed query sets and manually reviewed reference papers. Measure source accuracy, relevance, cross-domain diversity, explanation quality, unsupported claim rate, latency and cost. Use historical cutoffs for rediscovery benchmarks to avoid future-information leakage. Record failures and compare against conventional search.

## Integration
Export selected sources and candidate bridges as linked Markdown, JSON Canvas and versioned project JSON; add bibliographic exports after validating identifiers. Never upload private vault contents without explicit selection.

## Status
Architecture proposal only. Live retrieval, extraction, cache, graph matching and source verification for existing constellation entries are not yet implemented.
