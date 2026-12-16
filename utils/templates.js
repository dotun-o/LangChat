import { ChatPromptTemplate } from "@langchain/core/prompts";

export const defaultTemplate = ChatPromptTemplate.fromTemplate(`
Explain {topic} in simple terms.

Include:
- Definition
- How it works
- Practical example
`);
