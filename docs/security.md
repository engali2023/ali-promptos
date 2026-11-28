# Security checklist

- [ ] Server-side secret handling only
- [ ] Encrypt persisted secrets at rest
- [ ] Secret redaction in logs, telemetry, errors and client responses
- [ ] Key deletion and rotation
- [ ] Validate provider/model identifiers
- [ ] Verify free eligibility before every execution/fallback
- [ ] Block paid, unknown pricing, billing-required models
- [ ] Request limits, timeouts and bounded retries
- [ ] Security and provider adapter tests

Do not place real API keys in source code or repository files.