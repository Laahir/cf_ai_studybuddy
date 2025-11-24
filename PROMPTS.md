# Development Notes

This project was built as part of my application for the Cloudflare internship program.

## Initial Setup
Started with the Cloudflare agents-starter template. The template came configured for OpenAI, but the assignment specifically asked for Llama 3.3, so I had to swap out the AI provider.

## Main Challenges

### 1. Getting Llama to work
The template used OpenAI's API, but I needed to use Cloudflare's Workers AI with Llama. Found the workers-ai-provider npm package which acts as a bridge between Vercel's AI SDK and Cloudflare's AI. Took some trial and error to get the imports right.

### 2. Message streaming issues
Initially, the AI responses were appearing as individual words in separate chat bubbles instead of streaming into one message. The problem was I was using the wrong response type. Had to switch to toUIMessageStreamResponse() instead of toTextStreamResponse().

### 3. Message format conversion
The agent stores messages in UIMessage format, but streamText expects ModelMessage format. Had to write a converter that pulls the text content out of the parts array and formats it properly.

### 4. Removing OpenAI dependency
The frontend had a hardcoded check for OpenAI API keys that showed an error banner. Since we're using Workers AI (no API key needed), I removed that entire check and the HasOpenAIKey component.

### 5. Per-user sessions
For the stateful memory requirement, I implemented unique agent instances per user. Each browser gets a random user ID stored in localStorage, which becomes their agent name. This way each person has their own private conversation that persists.

## What I learned
- How Durable Objects work for stateful serverless apps
- The Cloudflare Agents SDK architecture
- How to integrate different AI providers with the AI SDK
- Managing WebSocket connections for real-time chat
- The difference between streaming formats (text vs UI messages)

Overall pretty happy with how it turned out. The hardest part was definitely figuring out the message streaming - the documentation wasn't super clear on which methods to use for the AIChatAgent class.
