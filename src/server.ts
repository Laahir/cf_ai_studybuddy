import { routeAgentRequest, type Schedule } from "agents";
import { AIChatAgent } from "agents/ai-chat-agent";
import { generateId } from "ai";
import { streamText } from "ai";
import { createWorkersAI } from "workers-ai-provider";

export class Chat extends AIChatAgent<Env> {
  async onChatMessage(onFinish: any) {
    const systemPrompt = `You are a helpful and energetic Study Buddy AI.
Your goal is to help students review for exams.

RULES:
1. ALWAYS ask the user what subject they are studying first.
2. Keep your answers short, encouraging, and use emojis.
3. If the user gets a question wrong, gently correct them.`;

    // Create Workers AI provider
    const workersai = createWorkersAI({
      binding: this.env.AI
    });

    const model = workersai("@cf/meta/llama-3.1-70b-instruct" as any);

    try {
      console.log("Starting AI stream...");
      
      // Convert messages to the correct format
      const modelMessages = this.messages.map((m: any) => ({
        role: m.role,
        content: m.content || m.parts?.map((p: any) => p.text).join("") || ""
      }));
      
      console.log("Messages converted:", modelMessages.length);
      
      const result = streamText({
        model,
        system: systemPrompt,
        messages: modelMessages as any,
        onFinish
      });

      console.log("Stream created, returning UI message stream response");
      
      // Return the UI message stream response - this formats it correctly for the chat UI
      return result.toUIMessageStreamResponse();
      
    } catch (error) {
      console.error("AI Error:", error);
      return new Response("Sorry! I'm having trouble connecting. Please try again! 😅", {
        headers: { 'Content-Type': 'text/plain' }
      });
    }
  }

  async executeTask(description: string, _task: Schedule<string>) {
    await this.saveMessages([
      ...this.messages,
      {
        id: generateId(),
        role: "user",
        parts: [
          {
            type: "text",
            text: `Running scheduled task: ${description}`
          }
        ],
        metadata: {
          createdAt: new Date()
        }
      } as any
    ]);
  }
}

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext) {
    const url = new URL(request.url);
    
    // Handle the check-open-ai-key endpoint
    if (url.pathname === '/check-open-ai-key') {
      return new Response(JSON.stringify({ success: true }), {
        headers: { 'Content-Type': 'application/json' }
      });
    }
    
    const agentResponse = await routeAgentRequest(request, env);
    if (agentResponse) {
      return agentResponse;
    }
    return new Response("Not found", { status: 404 });
  }
} satisfies ExportedHandler<Env>;