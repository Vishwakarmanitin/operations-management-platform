
import { Request, Response, NextFunction } from "express";
import { chatSchema } from "../schemas/chatSchema";
import { generateChatResponse } from "../services/chatService";

export const chat = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const validation = chatSchema.safeParse(req.body);

    if (!validation.success) {
      res.status(400).json({
        success: false,
        errors: validation.error.flatten().fieldErrors,
      });
      return;
    }

    const { message, history } = validation.data;

    const reply = await generateChatResponse(message, history);

    res.status(200).json({
      success: true,
      data: {
        reply,
        history: [
          ...history,
          { role: "user", content: message },
          { role: "assistant", content: reply },
        ],
      },
    });
  } catch (error) {
    next(error);
  }
};
