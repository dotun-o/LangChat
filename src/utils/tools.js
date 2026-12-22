import { tool } from "langchain";
import * as z from "zod";

export const checkWikipedia = tool(
  {
    name: "check_wikipedia",
    description: "Get latest information about the subject matter",
    schema: z.object({
      subject: z.string().describe("Subject matter"),
    })
  },
  async({ subject }) => {
    const url = new URL(process.env.WIKIPEDIA_QUERY_URL);
    url.search = new URLSearchParams({
      action: "query",
      list: "search",
      srsearch: subject,
      srlimit: "5",
      format: "json",
      origin: window.location.origin
    });

    const headers = { "User-Agent": "LangChainApp/1.0 (contact: email@dotun.me)" }

    try {
      const response = await fetch(url, { headers, signal: AbortSignal.timeout(10000) });

      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
      }

      const data = await response.json();
      return data.query.search;
    }
    catch(e) {
      console.log(e.message);

      return { message: "An error occured while using the Wikipedia search tool"}
    }
  }
)
