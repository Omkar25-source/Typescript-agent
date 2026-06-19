# File Overview and n8n Mapping

## Project Files
| File | Purpose |
|------|----------|
| `src/config.ts` | Loads environment variables and creates a `ChatOpenAI` model instance. Sets up optional LangSmith tracing via `setupTracing()`.
| `src/memory.ts` | Provides a `BufferMemory` wrapper that stores the last *k* dialogue turns. Used by chains and agents to maintain conversation context.
| `src/chain.ts` | Implements a simple `LLMChain` named **support chain**. It injects the memory history into a prompt template and returns the LLM response.
| `src/agent.ts` | Creates a **Zero‑Shot React** agent (`initializeAgentExecutorWithOptions`) with a calculator tool. The agent decides whether to answer directly or invoke the tool.
| `src/tools.ts` | Contains a demo `CalculatorTool` that safely evaluates arithmetic expressions.
| `src/tracing.ts` | Sets up LangSmith tracing (`LangSmithTracer`) when `LANGSMITH_API_KEY` is present, returning a `CallbackManager` for the model.
| `src/index.ts` | CLI entry point. Parses the user query, runs the chain then the agent, and prints both results.
| `README.md` | Project description, setup instructions, usage examples, and LangSmith tracing explanation.
| `IMPLEMENTATION_PLAN.md` | Detailed implementation plan drafted during the design phase.
| `package.json`, `tsconfig.json`, `.gitignore` | Standard project configuration files.

---

## Mapping to n8n Workflow
If you want to integrate this demo into an **n8n** workflow, the typical node configuration would be:

1. **Start/Trigger Node** – e.g., *Webhook* or *Cron* node that receives a user query string.
2. **Set Node (Variable)** – Store the incoming query into a variable `query`.
3. **Execute Command Node** – Run the TypeScript demo using the installed npm scripts.
   - **Command**: `npm run start -- "{{ $json.query }}"`
   - **Working Directory**: `c:/AgenticAI/Mod task/Typescript Agent`
   - **Environment**: Ensure `.env` variables are loaded (you can reference the file directly or set the env vars in the node).
4. **Function/Code Node (Optional)** – Parse the command output if you need to split the chain and agent results.
   - Example JavaScript to extract sections:
   ```js
   const output = $node["Execute Command"].json["stdout"];
   const [chainPart, agentPart] = output.split("--- Agent Output ---");
   return [{ chain: chainPart.trim(), agent: agentPart.trim() }];
   ```
5. **If LangSmith Tracing Enabled** – No extra n8n node is required; the demo sends traces to LangSmith automatically. You may add a *HTTP Request* node to fetch the trace URL from the console output if desired.
6. **Response Node** – Return a JSON payload containing both `chain` and `agent` responses to the caller (e.g., via *Respond to Webhook*).

### Example n8n Workflow JSON (simplified)
```json
{
  "nodes": [
    { "type": "n8n-nodes-base.webhook", "name": "Webhook" },
    { "type": "n8n-nodes-base.set", "name": "Set Query", "parameters": { "values": [{ "name": "query", "value": "={{$json.body.query}}" }] } },
    { "type": "n8n-nodes-base.executeCommand", "name": "Run Demo", "parameters": { "command": "npm run start -- \"{{ $json.query }}\"", "workingDirectory": "c:/AgenticAI/Mod task/Typescript Agent" } },
    { "type": "n8n-nodes-base.function", "name": "Parse Output", "parameters": { "functionCode": "const out = $node[\"Run Demo\"].json.stdout; const parts = out.split(\"--- Agent Output ---\"); return [{ chain: parts[0].trim(), agent: parts[1]?.trim() || \"\" }];" } },
    { "type": "n8n-nodes-base.respondToWebhook", "name": "Respond", "parameters": { "responseCode": 200, "responseBody": "={{JSON.stringify($json, null, 2)}}" } }
  ]
}
```

This workflow demonstrates how to **trigger the TypeScript demo**, capture its output, and return structured results. The same pattern can be extended with additional n8n nodes (e.g., *If* node to branch based on agent decisions).

---

## How to Use These Docs
- Open `FILE_OVERVIEW.md` (this file) to understand each source file’s role.
- Follow the **n8n Mapping** section to recreate the workflow in your n8n instance.
- Adjust environment variables, the working directory, or the command as needed for your deployment.

Feel free to ask for any further clarifications or additional documentation!
