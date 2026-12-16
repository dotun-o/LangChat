import { tool } from "langchain";
import * as z from "zod";

export const getWeather = tool(
  async ({ city }) => {
    // Example placeholder for an external API call
    const weatherData = {
      Atlanta: {
        temperature: 72,
        conditions: "Sunny",
      },
      London: {
        temperature: 58,
        conditions: "Cloudy",
      },
    };

    return weatherData[city] ?? { error: "City not found" };
  },
  {
    name: "get_weather",
    description: "Get the current weather for a specified city.",
    schema: z.object({
      city: z.string().describe("City name"),
    })
  }
);
