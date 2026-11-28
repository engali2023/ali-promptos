# Provider Control Center — implementation notes

Provider test and discovery routes have been added. The test endpoint checks credentials against a provider models endpoint. It does not persist keys. Discovery intentionally fails closed: only entries with explicit free markers or zero-priced metadata are surfaced, and this is not yet sufficient for runtime authorization.

**Important:** Do not enter real keys in the current UI until secure storage is implemented. Current browser UI is demonstrative; this backend phase is a prototype. Next work: encrypted server-side persistence, per-user isolation/authentication, audit-safe logging, and verified model policy.