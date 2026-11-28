# Development roadmap

## Phase 1 — foundation
- [x] GitHub project scaffold and dashboard
- [x] Provider API test and catalog discovery prototypes
- [x] CI workflow scaffold

## Phase 2 — ephemeral BYOK provider controls
- [x] Temporary in-memory key inputs (prototype)
- [ ] Provider-specific adapters and normalized chat requests
- [ ] Strict free eligibility verification (catalog/price checks fail closed)
- [ ] Provider connection and adapter tests

## Phase 3 — free-only runtime
- [x] Initial chat endpoint and UI
- [x] Experimental bounded failover
- [ ] Streaming responses
- [ ] Robust retry/cooldown and routing telemetry (secret redaction)
- [ ] Task planner and bounded agent execution
- [ ] Tool permissions and execution monitoring

## Phase 4 — product features
- [ ] Prompt Lab
- [ ] Model comparison playground
- [ ] Optional user-controlled conversation history (no key storage)
- [ ] Multilingual RTL/LTR UX
- [ ] Deployment configuration

**Credential policy:** keys are session-only, never persisted, and removed when the session is cleared/reloaded. No key vault or account system is planned.