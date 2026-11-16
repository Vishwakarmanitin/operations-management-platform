
import OpenAI from "openai";
import { AppError } from "../utils/AppError";

const apiKey = process.env.OPENAI_API_KEY;

const openai = apiKey
  ? new OpenAI({ apiKey })
  : null;

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

export const generateChatResponse = async (
  message: string,
  history: ChatMessage[]
) => {
  if (!openai) {
    throw new AppError(
      "AI service is not configured. Please add OPENAI_API_KEY.",
      503
    );
  }

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You are the RBHU Operations Assistant. Help users with customer management, shipment tracking, logistics operations, and general operational questions. Keep responses clear and concise.",
        },
        ...history,
        {
          role: "user",
          content: message,
        },
      ],
    });

    return (
      completion.choices[0]?.message?.content ||
      "I couldn't generate a response. Please try again."
    );
  } catch (error) {
    console.error("OpenAI API error:", error);

    throw new AppError(
      "Unable to generate an AI response right now. Please try again later.",
      502
    );
  }
};
