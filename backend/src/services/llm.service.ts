export async function generateReply(
  userMessage: string
): Promise<string> {
  // TEMP: deterministic stub
  if (userMessage.toLowerCase().includes("ship")) {
    return "Yes, we ship worldwide. Delivery usually takes 5–7 business days.";
  }

  if (userMessage.toLowerCase().includes("return")) {
    return "We offer a 30-day return policy on unused items.";
  }

  return "Thanks for your message! Our support team will get back to you shortly.";
}
