// src/tracing.ts
import { CallbackManager } from "@langchain/core/callbacks";
import { LangSmithTracer } from "@langchain/core/tracers";
import * as dotenv from "dotenv";

dotenv.config();

/**
 * Initialise LangSmith tracing if the relevant env vars are present.
 * Expected env vars:
 *   LANGSMITH_ENDPOINT – URL of your LangSmith instance (default: https://api.smith.langchain.com)
 *   LANGSMITH_API_KEY – your API key for LangSmith
 *   LANGSMITH_PROJECT – optional project name
 */
export function setupTracing(): CallbackManager | undefined {
  const apiKey = process.env.LANGSMITH_API_KEY;
  if (!apiKey) {
    // Tracing not configured – return undefined so caller can skip.
    return undefined;
  }
  const endpoint = process.env.LANGSMITH_ENDPOINT ?? "https://api.smith.langchain.com";
  const project = process.env.LANGSMITH_PROJECT ?? "LangChain-TS-Demo";

  const tracer = new LangSmithTracer({
    apiKey,
    endpoint,
    projectName: project,
  });

  const manager = new CallbackManager();
  manager.addHandler(tracer);
  return manager;
}
