# Study Buddy AI

An AI-powered study assistant built on Cloudflare's platform as part of my internship application.

## What is this?

A chatbot that helps students study for exams. It uses Llama 3.1 70B for natural conversation and gives each user their own private session with memory.

## Features

- **Smart AI**: Powered by Llama 3.1 70B running on Cloudflare Workers AI
- **Remembers you**: Each user gets their own agent that remembers the conversation
- **Fast**: Runs on Cloudflare's edge network, so responses are quick
- **Free to use**: No API keys needed, uses Cloudflare's free AI tier

## Live Demo

Try it here: https://studybuddy.lucky9989520111.workers.dev

Each browser session is private - your conversations are isolated from other users.

## Tech Stack

- **Backend**: Cloudflare Workers + Durable Objects
- **AI Model**: Llama 3.1 70B Instruct (Workers AI)
- **Frontend**: React + TypeScript
- **Framework**: Cloudflare Agents SDK
- **Build**: Vite

## How to run locally

Clone the repo:
```bash
git clone https://github.com/Laahir/cf_ai_studybuddy.git
cd cf_ai_studybuddy
```

Install dependencies:
```bash
npm install
```

Start dev server:
```bash
npm run dev
```

Deploy to Cloudflare:
```bash
npm run deploy
```

## Architecture

The app uses Durable Objects to create stateful agent instances. Each user gets a unique agent ID (stored in browser localStorage) that maps to their own Durable Object. This object maintains the conversation history and state.

The agent extends AIChatAgent from the Agents SDK and uses the workers-ai-provider to connect to Llama. Messages stream in real-time over WebSockets.

## Project Structure

- **src/server.ts** - Main agent logic and AI integration
- **src/app.tsx** - React chat interface  
- **src/components/** - UI components (buttons, cards, etc)
- **wrangler.jsonc** - Cloudflare Workers configuration

## Notes

Built this to learn more about edge computing and AI agents. The Cloudflare platform makes it surprisingly easy to deploy AI apps globally.

The trickiest part was getting the message streaming right - had to figure out the difference between text streams and UI message streams for proper chat bubbles.
