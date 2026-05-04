/**
 * Model identifiers supported by Claudexia.
 *
 * IDs are identical to the official upstream IDs (Anthropic / OpenAI),
 * so existing code keeps working when you swap the base URL.
 *
 * See live pricing: https://claudexia.tech/#pricing
 */

export const Models = {
  // Claude — Anthropic
  ClaudeOpus_4_7: "claude-opus-4.7",
  ClaudeOpus_4_6: "claude-opus-4.6",
  ClaudeOpus_4_5: "claude-opus-4.5",
  ClaudeSonnet_4_6: "claude-sonnet-4.6",
  ClaudeSonnet_4_5: "claude-sonnet-4.5",
  ClaudeHaiku_4_5: "claude-haiku-4.5",

  // GPT — OpenAI
  GPT_5_5: "gpt-5.5",
  GPT_5_4: "gpt-5.4",
} as const

export type ModelId = (typeof Models)[keyof typeof Models]

export const ClaudeModels = [
  Models.ClaudeOpus_4_7,
  Models.ClaudeOpus_4_6,
  Models.ClaudeOpus_4_5,
  Models.ClaudeSonnet_4_6,
  Models.ClaudeSonnet_4_5,
  Models.ClaudeHaiku_4_5,
] as const

export const GPTModels = [Models.GPT_5_5, Models.GPT_5_4] as const

export const AllModels = [...ClaudeModels, ...GPTModels] as const
