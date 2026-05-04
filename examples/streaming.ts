import Claudexia from "claudexia"

const client = new Claudexia({
  apiKey: process.env.CLAUDEXIA_API_KEY,
})

const stream = await client.messages.stream({
  model: "claude-sonnet-4.6",
  max_tokens: 1024,
  messages: [{ role: "user", content: "Write a haiku about token streaming." }],
})

for await (const event of stream) {
  if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
    process.stdout.write(event.delta.text)
  }
}

const final = await stream.finalMessage()
console.log("\n\nFinal stop reason:", final.stop_reason)
