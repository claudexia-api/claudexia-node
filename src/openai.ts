import OpenAIBase, { type ClientOptions as OpenAIOptions } from "openai"

import { CLAUDEXIA_BASE_URL } from "./index.js"

export interface ClaudexiaOpenAIOptions extends Omit<OpenAIOptions, "baseURL"> {
  baseURL?: string
}

/**
 * OpenAI-compatible client pointed at Claudexia.
 *
 * Use this when your existing code talks to the OpenAI Chat Completions
 * API and you want to call Claude/GPT through Claudexia without changing
 * the call sites.
 *
 * @example
 *   import { OpenAI } from "claudexia/openai"
 *
 *   const client = new OpenAI({ apiKey: process.env.CLAUDEXIA_API_KEY })
 *
 *   const resp = await client.chat.completions.create({
 *     model: "claude-sonnet-4.6",
 *     messages: [{ role: "user", content: "Hello" }],
 *   })
 */
export class OpenAI extends OpenAIBase {
  constructor(options: ClaudexiaOpenAIOptions = {}) {
    const apiKey =
      options.apiKey ??
      process.env.CLAUDEXIA_API_KEY ??
      process.env.OPENAI_API_KEY

    if (!apiKey) {
      throw new Error(
        "Claudexia OpenAI: missing API key. Pass `apiKey` or set the CLAUDEXIA_API_KEY environment variable.",
      )
    }

    super({
      ...options,
      apiKey,
      baseURL: options.baseURL ?? CLAUDEXIA_BASE_URL,
    })
  }
}

export default OpenAI
