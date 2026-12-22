import { createAgent } from "langchain";
import  { StringOutputParser } from "@langchain/core/output_parsers";

import { conversationPrompt } from "../utils/templates.js";

export class ConversationManager {
  chain = null;
  agent = null;
  messages = [{ role: "system", content: "You are a helpful AI assistant." }];
  errorMessage = ""

  constructor(model, tools = []) {
    this.agent = createAgent({
      model,
      tools,
      systemPrompt: this.messages[0].content
    });
  }

  async ask(query) {
    this.errorMessage = "";
    this.messages.push({ role: "user", content: query });

    try {
      const result = await this.agent.invoke({ messages: this.messages });
      const latestMessage = result.messages.at(-1);

      this.messages.push({ role: "assistant", content: latestMessage.content });
    }
    catch(e) {
      this.errorMessage = "An error occured while asking the model. Please try again.";
    }
  }
}
