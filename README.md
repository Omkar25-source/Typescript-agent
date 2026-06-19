# LangChain TypeScript Demo

> **⚡️ Quick Start**
> ```bash
> npm install
> npm run start -- "How can I reset my password?"
> ```

## Overview
This repository provides a **minimal, self‑contained TypeScript project** that demonstrates the fundamentals of building an AI application with **LangChain**:
- Connecting to an LLM (OpenAI in the example)
- Prompt templates & chain execution
- Memory handling (conversation history)
- Building a Zero‑Shot React agent equipped with a simple **calculator tool**
- **LangSmith** tracing to visualise the execution flow, debug failures and understand token usage.

The demo implements a **support‑assistant** that can answer user questions directly via a chain, or decide to invoke a tool via an agent.

---

## What LangChain Solves
LangChain is a **framework for composable LLM applications**. It abstracts away repetitive boiler‑plate such as:
- Prompt templating and variable injection
- Structured memory for multi‑turn conversations
- Tool integration (search, calculators, APIs)
- Tracing & observability via LangSmith

By using LangChain you can focus on **application logic** while the library handles prompt orchestration, context management and instrumentation.

---

## Why Developers Use LangChain
- **Modular components**: Chains, agents, memory, tools are interchangeable.
- **Unified API** across providers (OpenAI, Anthropic, Cohere, …).
- **Built‑in tracing** with LangSmith – instantly visualise each LLM call, inputs, outputs and token usage.
- **Extensible toolkits** – create custom tools (e.g., calculator, web‑search) that agents can call.

---

## Setup Instructions
1. **Clone the repository** (placeholder URL – replace with your own repo):
   ```bash
   git clone https://github.com/yourusername/langchain-ts-demo.git
   cd langchain-ts-demo
   ```
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Create an `.env` file** (copy from `.env.example`):
   ```bash
   cp .env.example .env
   ```
   Fill in your keys:
   - `OPENAI_API_KEY` – OpenAI secret key.
   - `MODEL_NAME` – e.g. `gpt-3.5-turbo`.
   - `LANGSMITH_API_KEY` – (optional) LangSmith API key for tracing.
   - `LANGSMITH_ENDPOINT` – defaults to `https://api.smith.langchain.com`.
   - `LANGSMITH_PROJECT` – name of the tracing project.
4. **Run the demo**:
   ```bash
   npm run start -- "Your question here"
   ```
   The script will:
   1️⃣ Run a simple `LLMChain` that uses conversation memory.
   2️⃣ Run a **Zero‑Shot React** agent that may call the calculator tool.
   3️⃣ Print both results to the console.

---

## Project Structure
```
langchain-ts-demo/
├─ .gitignore
├─ .env.example          # template for environment variables
├─ package.json
├─ tsconfig.json
├─ README.md
└─ src/
   ├─ index.ts           # CLI entry point
   ├─ config.ts          # LLM model configuration
   ├─ memory.ts          # BufferMemory wrapper
   ├─ chain.ts           # Simple support LLMChain
   ├─ agent.ts           # Zero‑Shot React agent with tools
   ├─ tools.ts           # Example CalculatorTool
   └─ tracing.ts         # LangSmith tracing setup
```

---

## LangSmith Tracing
If `LANGSMITH_API_KEY` is defined, every LLM request is automatically sent to LangSmith. In the console you will see URLs like:
```
✅ Trace saved: https://smith.langchain.com/traces/abc123
```
Open the link to explore:
- Prompt & response payloads
- Token usage breakdown
- Tool call flow for the agent
- Step‑by‑step execution graph

These visualisations are invaluable for **debugging unexpected outputs** or **optimising prompt design**.

---

## Extending the Demo
- Add more tools (web‑search, database lookup) in `src/tools.ts` and include them in `agent.ts`.
- Replace `ChatOpenAI` with another provider (Anthropic, Cohere) – only the import path changes.
- Switch to a **web UI** (React, Vite) and call the same chain/agent logic from a serverless endpoint.

---

## License
MIT © 2026

---

**Repository URL (replace with real one):** https://github.com/yourusername/langchain-ts-demo
