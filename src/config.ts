// src/config.ts
import * as dotenv from "dotenv";
import { OpenAI } from "@langchain/openai";
import { ChatOpenAI } from "@langchain/openai"; // alias for clarity
import { CallbackManager } from "@langchain/core/callbacks";
import { setupTracing } from "./tracing";

dotenv.config();

/**
 * Initialise and return an LLM instance based on environment variables.
 * Expected env vars:
 *   OPENAI_API_KEY – your OpenAI API key
 *   MODEL_NAME    – model identifier (e.g., gpt-3.5-turbo)
 */
export function getModel() {
  const apiKey = process.env.OPENAI_API_KEY;
  const modelName = process.env.MODEL_NAME ?? "gpt-3.5-turbo";
  if (!apiKey) {
    throw new Error("OPENAI_API_KEY not set in environment");
  }
  const callbacks = setupTracing();
  const callbackManager = new CallbackManager();
  if (callbacks) {
    callbackManager.addHandler(callbacks);
  }
  // Using ChatOpenAI because many LangChain examples use chat models.
  return new ChatOpenAI({
    openAIApiKey: apiKey,
    modelName,
    temperature: 0.7,
    callbackManager,
  });
}
