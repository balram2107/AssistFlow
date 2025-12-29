import { db } from "../db";
import { conversations, messages } from "../db/schema";
import { eq, asc } from "drizzle-orm";
import crypto from "crypto";

export function getOrCreateConversation(sessionId?: string) {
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

export function saveMessage(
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

export function getConversationHistory(conversationId: string) {
  const rows = db
    .select()
    .from(messages)
    .where(eq(messages.conversationId, conversationId))
    .orderBy(asc(messages.createdAt))
    .all();

  return rows
    .filter((m) => m.sender === "user") 
    .map((m) => ({
      role: "user" as const,
      content: m.text,
    }));
}

