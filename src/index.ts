import Anthropic, { type ClientOptions as AnthropicOptions } from "@anthropic-ai/sdk"

export const CLAUDEXIA_BASE_URL = "https://api.claudexia.tech/v1"

export interface ClaudexiaOptions extends Omit<AnthropicOptions, "baseURL"> {
  /**
   * Override the Claudexia API base URL. Defaults to https://api.claudexia.tech/v1.
   */
  baseURL?: string
}

/**
 * Claudexia — drop-in replacement for the Anthropic SDK.
 *
 * Same API as `@anthropic-ai/sdk`, only the base URL and your billing
 * change. Reads `CLAUDEXIA_API_KEY` (or `ANTHROPIC_API_KEY`) from the
 * environment by default.
 *
 * @example
 *   import Claudexia from "claudexia"
 *
 *   const client = new Claudexia({ apiKey: process.env.CLAUDEXIA_API_KEY })
 *
 *   const resp = await client.messages.create({
 *     model: "claude-sonnet-4.6",
 *     max_tokens: 1024,
 *     messages: [{ role: "user", content: "Hello, Claude" }],
 *   })
 */
export class Claudexia extends Anthropic {
  constructor(options: ClaudexiaOptions = {}) {
    const apiKey =
      options.apiKey ??
      process.env.CLAUDEXIA_API_KEY ??
      process.env.ANTHROPIC_API_KEY

    if (!apiKey) {
      throw new Error(
        "Claudexia: missing API key. Pass `apiKey` or set the CLAUDEXIA_API_KEY environment variable.",
      )
    }

    super({
      ...options,
      apiKey,
      baseURL: options.baseURL ?? CLAUDEXIA_BASE_URL,
    })
  }
}

export default Claudexia

export * from "./models.js"
