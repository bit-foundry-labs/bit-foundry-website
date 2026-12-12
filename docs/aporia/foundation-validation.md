# Foundation validation

The OpenAlex adapter is **not ready for production activation**. Do not set the production key until a shared, deployment-wide rate limit and budget controls protect the account from concurrent requests, multiple serverless instances, cache misses, and abuse. Its three-entry, one-hour in-memory cache is per instance and is neither a rate limiter nor a durable cache. CDN caching reduces repeated requests but does not guarantee a spending limit. Decide a trusted client identity and edge-level or shared-store limiter before enabling the endpoint; verify cache behavior on the actual deployment.

The adapter makes only three fixed searches, sends its credential in a server-side Authorization header, sets a nine-second timeout, escapes provider titles through `textContent` in the client, and only links to validated OpenAlex IDs. It stores successful responses for one hour and marks errors `no-store`. API metadata and titles are not evidence for claims or cross-domain equivalence. Duplicate IDs are removed; duplicate DOIs under different IDs are not yet consolidated. Results are a bounded first page, not a comprehensive review.

OpenAlex documents bearer authentication and warns that record text is untrusted: https://help.openalex.org/api/authentication/ and https://help.openalex.org/api/. Provider calls in the automated tests use explicitly synthetic records and mocks. The tests do not demonstrate live authentication, provider performance, deployed cache behavior, or rate limiting.

Existing research tools each have their own local formats. The Studio JSON export is a snapshot, not a validated, lossless import/export format. Bookmarks use array indexes rather than stable identifiers. Treat a shared, versioned knowledge model and migration path as future work; do not silently reinterpret prior user data.

Browser validation of navigation, accessibility, persistence and exports remains required on a real browser and on iOS. A successful Vercel preview build is not evidence of those behaviors.
