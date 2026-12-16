import { createAgent } from "langchain";
import  { StringOutputParser } from "@langchain/core/output_parsers";

import { defaultTemplate as prompt } from "../utils/templates.js";

export class ConversationManager {
  chain = null;
  agent = null;
  messages = [];

  constructor(model, tools = []) {
    this.agent = createAgent({
      model,
      tools,
      systemPrompt: ""

    });
  }

  async ask(query) {
    try {
      this.messages.push({ role: "user", content: query });
      
      const result = await this.agent.invoke({ messages: this.messages });
      const latestMessage = result.messages.at(-1);

      this.messages.push(latestMessage);
  
      return latestMessage.content;
    }
    catch(e) {
      console.log(e.message);

      return { content: "An error occured while asking the model. Please try again." }
    }
  }
}
