import { OpenAI } from "claudexia/openai"

const client = new OpenAI({
  apiKey: process.env.CLAUDEXIA_API_KEY,
})

const resp = await client.chat.completions.create({
  model: "claude-sonnet-4.6",
  messages: [{ role: "user", content: "Hello, Claude. Say hi back." }],
})

console.log(resp.choices[0]?.message?.content)
