# Free-only routing policy

## Current experimental gate
The prototype only permits OpenRouter model IDs that end in the literal `:free` suffix. It does not use provider catalog metadata as a price guarantee.

## Important limitations
- A suffix is a restrictive identifier rule, not a contractual guarantee of zero cost. Provider catalogs and terms can change.
- Do not expose privileged keys. The current chat and router interfaces accept temporary BYOK values and do not persist them.
- Automatic failover is bounded to the supplied list; it never discovers paid models and adds them automatically.
- Authentication, encrypted key vault, account isolation, abuse controls, and audit logging are not implemented yet.

## Next implementation gates
1. CI/build validation.
2. Authentication and server-side key vault.
3. Authoritative free eligibility verification and refresh.
4. Provider-specific adapters and unified model catalog.
5. Agent execution with permission-scoped tools.
6. Conversation persistence and monitoring.
