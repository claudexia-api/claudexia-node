import Claudexia from "claudexia"

const client = new Claudexia({
  apiKey: process.env.CLAUDEXIA_API_KEY,
})

const resp = await client.messages.create({
  model: "claude-sonnet-4.6",
  max_tokens: 1024,
  messages: [{ role: "user", content: "Hello, Claude. Say hi back." }],
})

console.log(resp.content)
