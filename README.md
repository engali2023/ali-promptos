# ALI PROMPTOS

**Built around free models. Powered by intelligent switching.**

A BYOK AI workspace prototype with a strict free-model policy, routing, failover, prompt optimization and agent workflows.

## Credential policy — ephemeral BYOK
- Paste your own provider key for the current session.
- Keys are not saved to databases or files.
- Never commit API keys.
- Keys must never be included in prompts or logs.
- Unknown or paid pricing is blocked by default (fail closed).

## Current experimental free gate
Router/chat prototypes accept only OpenRouter model IDs ending in `:free`. This is a restrictive naming gate, **not** a guarantee of current zero cost or availability; provider conditions may change.

Initial providers: Groq, OpenRouter, NVIDIA NIM, Cohere.

## Development
`npm install` then `npm run dev`.

See docs/architecture.md, docs/security.md and docs/free-only-routing.md.