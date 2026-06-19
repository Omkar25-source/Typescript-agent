// src/chain.ts
import { LLMChain } from "@langchain/core/chains";
import { PromptTemplate } from "@langchain/core/prompts";
import { getModel } from "./config";
import { getMemory } from "./memory";

/**
 * Build a simple LLMChain that answers a user question.
 * The prompt injects the conversation history from memory.
 */
export function createSupportChain() {
  const model = getModel();
  const memory = getMemory();

  const prompt = new PromptTemplate({
    template: `You are a helpful support assistant. Use the conversation history to answer the user's request.

History:
{history}

User: {input}
Assistant:`,
    inputVariables: ["history", "input"],
  });

  const chain = new LLMChain({
    llm: model,
    prompt,
    memory,
    verbose: true,
  });

  return chain;
}
