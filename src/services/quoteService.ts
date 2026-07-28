import { Quote } from "../types/habit";

interface QuoteApiResponse {
  id: number;
  quote: string;
  author: string;
}

const QUOTE_API_URL =
  "https://dummyjson.com/quotes/random";

const fallbackQuote: Quote = {
  id: 0,
  quote: "Small progress every day creates big results.",
  author: "Smart Habit Manager",
};

export async function fetchRandomQuote(): Promise<Quote> {
  try {
    const response = await fetch(QUOTE_API_URL);

    if (!response.ok) {
      throw new Error(
        `Quote request failed with status ${response.status}`
      );
    }

    const data: QuoteApiResponse =
      await response.json();

    return {
      id: data.id,
      quote: data.quote,
      author: data.author,
    };
  } catch (error) {
    console.error("Could not load quote:", error);

    return fallbackQuote;
  }
}