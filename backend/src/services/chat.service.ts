import { db } from "../db";
import { conversations, messages } from "../db/schema";
import { eq } from "drizzle-orm";
import crypto from "crypto";

export async function getOrCreateConversation(sessionId?: string) {
  if (sessionId) {
    const existing = db
      .select()
      .from(conversations)
      .where(eq(conversations.id, sessionId))
      .get();

    if (existing) return existing;
  }

  const id = crypto.randomUUID();
  const now = new Date().toISOString();

  db.insert(conversations).values({
    id,
    createdAt: now,
  }).run();

  return { id };
}

export async function saveMessage(
  conversationId: string,
  sender: "user" | "ai",
  text: string
) {
  db.insert(messages).values({
    id: crypto.randomUUID(),
    conversationId,
    sender,
    text,
    createdAt: new Date().toISOString(),
  }).run();
}
