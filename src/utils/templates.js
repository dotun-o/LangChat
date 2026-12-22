import { PromptTemplate, ChatPromptTemplate, MessagesPlaceholder } from "@langchain/core/prompts";

// Basic string prompt
export const basicPrompt = PromptTemplate.fromTemplate(
  `You are a helpful technical assistant.
  Answer the following question clearly:
  Question: {question}

  Answer:`
);

// Chat prompt
export const chatPrompt = ChatPromptTemplate.fromMessages([
  [
    "system",
    `You are a helpful AI assistant.
     Provide accurate, concise, and useful answers.
     If you don't know something, say so.`,
  ],
  ["user", "{question}"],
]);

// Conversational prompt
export const conversationPrompt = ChatPromptTemplate.fromMessages([
  [
    "system",
    "You are a helpful assistant. Maintain conversational context.",
  ],
  new MessagesPlaceholder("history"),
  ["user", "{input}"],
]);

