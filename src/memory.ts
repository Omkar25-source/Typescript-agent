// src/memory.ts
import { BufferMemory } from "@langchain/memory";

/**
 * Simple in‑memory buffer that stores the last N interactions.
 * Adjust `memoryK` to control how many turns are retained.
 */
export function getMemory(memoryK: number = 5) {
  return new BufferMemory({
    returnMessages: true,
    inputKey: "input",
    outputKey: "output",
    memoryKey: "history",
    k: memoryK,
  });
}
