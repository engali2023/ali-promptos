# Security checklist — ephemeral BYOK

- [x] Keys are not persisted in a database, file, or repository.
- [ ] Keep keys out of prompts, logs, telemetry, errors, and client-visible server traces.
- [ ] Validate provider and model identifiers server-side.
- [ ] Verify free eligibility before execution/fallback; fail closed when unknown.
- [ ] Block paid, unknown-pricing, billing-required models.
- [ ] Timeouts, request limits and bounded retries.
- [ ] Security and provider adapter tests.

## Key handling model
Users paste their own API key for a session. The application sends it only as a request credential to the selected provider via server-side proxy routes. It is never stored or intentionally logged. UI clear/reload drops the client-held key.

Do not place real API keys in source code or repository files. Keys should not be passed into model prompts or tool output.