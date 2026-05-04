# Contributing to claudexia-node

Thanks for considering a contribution! This SDK is intentionally a thin
wrapper — most behavior lives in `@anthropic-ai/sdk` and `openai`
upstream packages.

## Setup

```bash
git clone https://github.com/claudexia-api/claudexia-node.git
cd claudexia-node
npm install
npm run typecheck
```

## What we accept

- Bug fixes
- Documentation improvements
- New runnable examples in `examples/`
- New model ID constants when Claudexia adds models
- Improvements to type safety

## What we do not accept (here)

- Changes that diverge from the upstream Anthropic / OpenAI SDK API
  surfaces — those should be issues on the upstream repos
- Breaking renames of public exports without a deprecation cycle

## Pull request flow

1. Fork
2. Branch off `main`: `git checkout -b fix/short-description`
3. Make changes, add a test or example if relevant
4. `npm run typecheck` must pass
5. Open a PR with a clear description and link to any related issue

## Reporting bugs

Use [GitHub Issues](https://github.com/claudexia-api/claudexia-node/issues).
Include: SDK version, Node version, OS, minimal repro, expected vs actual
behavior.

For account / billing / API issues unrelated to the SDK, contact
support@claudexia.tech.
