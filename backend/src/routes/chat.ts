import { Router } from "express";
import {
  getOrCreateConversation,
  saveMessage,
  getConversationHistory,
} from "../services/chat.service";

import { generateReply } from "../services/llm.service";

const router = Router();

router.post("/message", async (req, res) => {
  try {
    const { message, sessionId } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({ error: "Message cannot be empty" });
    }
    if (message.length > 1000) {
      return res.status(400).json({ error: "Message too long" });
    }

    const convo = await getOrCreateConversation(sessionId);

    await saveMessage(convo.id, "user", message);

    const history = getConversationHistory(convo.id).slice(-6); // last N msgs

    const reply = await generateReply(message);

    await saveMessage(convo.id, "ai", reply);

    res.json({ reply, sessionId: convo.id });
  } catch (e) {
    console.error(e);
    res
      .status(500)
      .json({ error: "Something went wrong. Please try again." });
  }
});

export default router;
