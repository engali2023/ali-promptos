# Ali PROMPTOS

**Built around free models. Powered by intelligent switching.**

BYOK-first AI workspace with a strict free-model policy, intelligent routing, failover, prompt optimization, and agent workflows.

- Never commit API keys.
- Unknown or paid pricing is blocked by default.
- Secrets must be server-side, encrypted at rest if persisted, and redacted from logs.
- Provider eligibility is checked before execution and fallback.

Initial providers: Groq, OpenRouter, NVIDIA NIM, Cohere.

## Development
`npm install` then `npm run dev`.

See docs/architecture.md and docs/security.md.