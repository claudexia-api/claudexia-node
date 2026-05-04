<div align="center">

<img src="https://claudexia.tech/favicon-192.png" alt="Claudexia" width="80" height="80" />

# claudexia-node

**Claudexia TypeScript SDK** — drop-in for `@anthropic-ai/sdk` and OpenAI SDK,
pointed at [api.claudexia.tech](https://claudexia.tech).

[![npm version](https://img.shields.io/badge/npm-coming%20soon-blue?logo=npm)](https://www.npmjs.com/package/claudexia)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)
[![GitHub Stars](https://img.shields.io/github/stars/claudexia-api/claudexia-node?style=social)](https://github.com/claudexia-api/claudexia-node)
[![Twitter Follow](https://img.shields.io/twitter/follow/claudexiatech?style=social)](https://x.com/claudexiatech)

[Website](https://claudexia.tech) · [Pricing](https://claudexia.tech/#pricing) · [Blog](https://claudexia.tech/blog) · [Python SDK](https://github.com/claudexia-api/claudexia-python)

</div>

---

## Why Claudexia

[Claudexia](https://claudexia.tech) is a Claude API gateway for developers
who hit walls with Anthropic directly:

- 💸 **Pay per token, no monthly subscription** — top up $5, use $5
- 🌍 **Works from anywhere** — no VPN, SBP/card/USDT/BTC payment
- 🔌 **Drop-in** — same Anthropic SDK API, just change one base URL
- 🎯 **All Claude models** — Opus 4.7, Sonnet 4.6, Haiku 4.5, plus GPT-5.5 / 5.4
- 🛠️ **Tool-compatible** — Cursor, Claude Code, Cline, Roo Code, Continue, OpenCode, LangChain, LlamaIndex

## Install

```bash
npm install claudexia
# or
pnpm add claudexia
# or
yarn add claudexia
```

> **Note**: package is published from this repo and is also installable
> directly from GitHub:
> `npm install github:claudexia-api/claudexia-node`

## Quickstart

```ts
import Claudexia from "claudexia"

const client = new Claudexia({
  apiKey: process.env.CLAUDEXIA_API_KEY,
})

const resp = await client.messages.create({
  model: "claude-sonnet-4.6",
  max_tokens: 1024,
  messages: [{ role: "user", content: "Hello, Claude" }],
})

console.log(resp.content)
```

## Drop-in migration from `@anthropic-ai/sdk`

If you already use the official Anthropic SDK, the diff is two lines:

```diff
- import Anthropic from "@anthropic-ai/sdk"
+ import Claudexia from "claudexia"

- const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })
+ const client = new Claudexia({ apiKey: process.env.CLAUDEXIA_API_KEY })
```

Everything else — `messages.create`, `messages.stream`, tool use, vision,
prompt caching — works identically. We extend the official SDK, we don't
reimplement it.

## OpenAI-compatible mode

If your code already talks to the OpenAI Chat Completions API, swap to
Claudexia without touching call sites:

```ts
import { OpenAI } from "claudexia/openai"

const client = new OpenAI({ apiKey: process.env.CLAUDEXIA_API_KEY })

const resp = await client.chat.completions.create({
  model: "claude-sonnet-4.6",  // any Claudexia model works
  messages: [{ role: "user", content: "Hi" }],
})
```

## Streaming

```ts
import Claudexia from "claudexia"

const client = new Claudexia()

const stream = await client.messages.stream({
  model: "claude-sonnet-4.6",
  max_tokens: 1024,
  messages: [{ role: "user", content: "Write a haiku." }],
})

for await (const event of stream) {
  if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
    process.stdout.write(event.delta.text)
  }
}
```

## Supported models

| Model ID | Family | Notes |
|---|---|---|
| `claude-opus-4.7` | Opus | Top reasoning, most capable |
| `claude-opus-4.6` | Opus | Previous gen flagship |
| `claude-opus-4.5` | Opus | Stable, cost-balanced |
| `claude-sonnet-4.6` | Sonnet | Best price/perf, default for most agents |
| `claude-sonnet-4.5` | Sonnet | Stable |
| `claude-haiku-4.5` | Haiku | Fastest, cheapest |
| `gpt-5.5` | GPT | Frontier OpenAI |
| `gpt-5.4` | GPT | Stable OpenAI |

Type-safe constants are exported from `claudexia/models`:

```ts
import { Models } from "claudexia/models"

await client.messages.create({ model: Models.ClaudeSonnet_4_6, /* ... */ })
```

Live per-million-token pricing: https://claudexia.tech/#pricing

## Claudexia vs alternatives

|                       | **Claudexia** | Anthropic Direct | OpenRouter |
|-----------------------|:-------------:|:----------------:|:----------:|
| Drop-in Anthropic SDK | ✅            | ✅                | ⚠️ partial |
| OpenAI-compatible     | ✅            | ❌                | ✅         |
| Pay-as-you-go         | ✅            | ✅                | ✅         |
| No monthly minimum    | ✅            | ❌                | ✅         |
| SBP / Russian card    | ✅            | ❌                | ❌         |
| USDT / BTC / ETH      | ✅            | ❌                | ✅ (limited)|
| No VPN required       | ✅            | ❌ (some regions) | ✅         |
| No Anthropic account  | ✅            | ❌                | ✅         |

Deeper comparisons:
- [Claudexia vs OpenRouter](https://claudexia.tech/blog/claudexia-vs-openrouter)
- [Claudexia vs LiteLLM](https://claudexia.tech/blog/claudexia-vs-litellm)
- [Claudexia vs Helicone & Portkey](https://claudexia.tech/blog/claudexia-vs-helicone-portkey)

## Tools that work with Claudexia

Anything that supports a custom Anthropic or OpenAI base URL works out of
the box. Battle-tested with:

- [Cursor](https://claudexia.tech/blog/cursor-claude-setup)
- [Claude Code](https://claudexia.tech/blog/claude-code-setup-guide)
- [OpenCode](https://opencode.ai/)
- [Cline](https://cline.bot/)
- [Roo Code](https://roocode.com/)
- [Kilo Code](https://kilocode.ai/)
- [Continue](https://continue.dev/)
- [Aider](https://aider.chat/)
- [LangChain](https://js.langchain.com/) / [LangGraph](https://langchain-ai.github.io/langgraph/)
- [LlamaIndex](https://ts.llamaindex.ai/)
- [Vercel AI SDK](https://sdk.vercel.ai/)

## Examples

Runnable examples in [`examples/`](./examples):

- [`basic.ts`](./examples/basic.ts) — Anthropic-style chat
- [`openai-compat.ts`](./examples/openai-compat.ts) — OpenAI-style chat
- [`streaming.ts`](./examples/streaming.ts) — token streaming via SSE

Run with `tsx`:

```bash
CLAUDEXIA_API_KEY=sk-... npx tsx examples/basic.ts
```

## Resources

- 📖 [Engineering blog](https://claudexia.tech/blog) — 40+ deep guides
- 💸 [Pricing](https://claudexia.tech/#pricing)
- 📥 [Get an API key](https://claudexia.tech/register)
- 🐦 [@claudexiatech](https://x.com/claudexiatech)
- 📧 support@claudexia.tech

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md). Bug reports and PRs welcome.

## License

MIT — see [LICENSE](./LICENSE).
