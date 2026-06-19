// src/tools.ts
import { Tool } from "@langchain/core/tools";

/** Simple calculator tool */
export class CalculatorTool implements Tool {
  name = "calculator";
  description = "useful for when you need to perform arithmetic operations. Input should be a mathematical expression like `2 + 2 * 3`";

  async _call(input: string): Promise<string> {
    try {
      // Evaluate safely using Function constructor (no external libs). This is for demo only.
      // eslint-disable-next-line no-new-func
      const result = Function(`"use strict";return (${input})`)();
      return result.toString();
    } catch (e) {
      return `Error evaluating expression: ${(e as Error).message}`;
    }
  }
}
