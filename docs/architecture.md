# Architecture

- UI: Next.js App Router and TypeScript.
- Provider requests must run server-side.
- Provider adapters share a normalized interface, timeout handling and error classification.
- Free-model gate uses verified access metadata; unknown is blocked.
- Router factors task capabilities, health, cooldowns, latency and rate-limit state.
- Failover is bounded and preserves context where possible.
- Credentials must be encrypted at rest and redacted.

This is an initial scaffold; safeguards must be implemented and tested before live API execution.