import "dotenv/config";

import { openRouterModel as model } from "./utils/models.js";
import { ConversationManager } from "./classes/ConversationManager.js";
import { checkWikipedia } from "./utils/tools.js";

const conversationManager = new ConversationManager(model, [ checkWikipedia ]);
const response = await conversationManager.ask("What is LangChain?");

console.log(conversationManager.messages);
