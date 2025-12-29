import { Router } from "express";
import { ChatRequest } from "../types/chat";
import {
  getOrCreateConversation,
  saveMessage,
} from "../services/chat.service";
import { generateReply } from "../services/llm.service";

const router = Router();

router.post("/message", async (req, res) => {
  try {
    const { message, sessionId } = req.body as ChatRequest;

    if (!message || message.trim().length === 0) {
      return res.status(400).json({ error: "Message cannot be empty" });
    }

    if (message.length > 1000) {
      return res
        .status(400)
        .json({ error: "Message too long (max 1000 chars)" });
    }

    const conversation = await getOrCreateConversation(sessionId);

    await saveMessage(conversation.id, "user", message);

    const reply = await generateReply(message);

    await saveMessage(conversation.id, "ai", reply);

    return res.json({
      reply,
      sessionId: conversation.id,
    });
  } catch (error) {
    console.error("Chat API error:", error);
    return res.status(500).json({
      error:
        "Sorry, something went wrong while processing your message.",
    });
  }
});

export default router;
