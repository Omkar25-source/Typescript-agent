// src/agent.ts
import { initializeAgentExecutorWithOptions } from "@langchain/agents";
import { ChatOpenAI } from "@langchain/openai";
import { CalculatorTool } from "./tools";
import { getModel } from "./config";

/**
 * Initialise a Zero‑Shot Agent that can use the Calculator tool.
 * The agent decides whether to call the tool or answer directly.
 */
export async function runAgent(query: string) {
  const model = getModel();
  const tools = [new CalculatorTool()];

  const executor = await initializeAgentExecutorWithOptions(tools, model, {
    agentType: "zero-shot-react-description",
    verbose: true,
  });

  const result = await executor.invoke({ input: query });
  return result?.output ?? "No output";
}
