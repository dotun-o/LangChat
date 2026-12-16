import "dotenv/config";

import { claudeModel as model } from "./utils/models.js";
import { ConversationManager } from "./classes/ConversationManager.js";
import { getWeather } from "./utils/tools.js";

const conversationManager = new ConversationManager(model, [ getWeather ]);
const response = await conversationManager.ask("What is LangChain?");

console.log(response.content);
