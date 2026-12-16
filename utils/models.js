import { ChatAnthropic } from "@langchain/anthropic";

export const claudeModel = new ChatAnthropic({
  model: "claude-sonnet-5-5",
  // temperature: 0.2,
  maxTokens: 1024
});
