// src/index.ts
import { createSupportChain } from "./chain";
import { runAgent } from "./agent";
import * as dotenv from "dotenv";

dotenv.config();

async function main() {
  const args = process.argv.slice(2);
  if (args.length === 0) {
    console.error("Please provide a user query as an argument.");
    process.exit(1);
  }
  const query = args.join(" ");
  console.log("\n=== LangChain Typescript Demo ===\n");
  console.log(`User Query: ${query}\n`);

  // 1️⃣ Run the simple LLMChain (support assistant)
  const chain = createSupportChain();
  const chainResult = await chain.run({ input: query });
  console.log("--- Chain Output ---");
  console.log(chainResult);

  // 2️⃣ Run the Zero‑Shot Agent (may invoke tool)
  const agentResult = await runAgent(query);
  console.log("\n--- Agent Output ---");
  console.log(agentResult);
}

main().catch((err) => {
  console.error("Error executing demo:", err);
  process.exit(1);
});
