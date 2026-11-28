# Project status and capability boundaries

## Implemented in the repository
- Workspace dashboard and links
- Session-only key entry in provider UI (no credential persistence)
- Provider test and model-catalog discovery prototype
- Chat UI and API (experimental free-only gate)
- Prompt Lab: task-aware prompt optimization API/UI
- Router Lab: bounded sequential failover across candidate IDs ending in `:free`
- Agent UI/API: goal-driven response, no external tools
- Compare UI/API: up to three model responses in parallel
- CI workflow scaffold

## Not yet production-verified
- Successful TypeScript/build execution (CI status has not been confirmed)
- Provider catalog/pricing verification: `:free` suffix is a restrictive identifier check, not a guarantee of price/availability
- Streaming, cooldown strategy, task/tool planner and actual tool execution
- Persistent chat/history (not currently included)
- Provider-specific support beyond the experimental OpenRouter router path
- Security tests, rate limiting, abuse controls, and deployment

## Temporary credential behavior
Keys are passed in the request body to server routes and are not intentionally persisted. No key storage feature is planned. Avoid logging request bodies. Users should use limited-scope keys and clear/reload sessions after use.
