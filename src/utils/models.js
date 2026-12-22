import { ChatOpenRouter } from "@langchain/openrouter";

export const openRouterModel = new ChatOpenRouter({
  model: process.env.OPENROUTER_MODEL || "openrouter/free",
  temperature: 0.2,
  maxTokens: 2048,
  apiKey: process.env.OPENROUTER_API_KEY,
});
