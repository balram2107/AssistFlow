import "dotenv/config";
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.PERPLEXITY_API_KEY!,
  baseURL: "https://api.perplexity.ai",
});

const SYSTEM_PROMPT = `
You are a helpful support agent for a small e-commerce store.

Store info:
- Shipping: Worldwide, delivery in 5–7 business days
- Returns: 30-day return policy on unused items
- Support hours: Mon–Fri, 9am–6pm IST

Answer clearly and concisely.
`;

export async function generateReply(userMessage: string): Promise<string> {
  try {
    const response = await client.chat.completions.create({
      model: "sonar",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: userMessage },
      ],
      max_tokens: 200,
      temperature: 0.3,
    });

    return (
      response.choices[0]?.message?.content ??
      "Sorry, I couldn’t generate a response."
    );
  } catch (error) {
    console.error("Perplexity error:", error);
    return "Sorry, I'm having trouble responding right now.";
  }
}
