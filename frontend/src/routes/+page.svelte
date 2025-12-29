<script lang="ts">
  let message = "";
  let loading = false;
  let sessionId: string | null = null;

  type ChatMessage = {
    sender: "user" | "ai";
    text: string;
  };

  let messages: ChatMessage[] = [];
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

  async function sendMessage() {
    if (!message.trim() || loading) return;

    const userText = message;
    message = "";
    loading = true;

    messages = [...messages, { sender: "user", text: userText }];

    try {
      const res = await fetch(`${API_BASE_URL}/chat/message`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userText,
          sessionId
        })
      });

      const data = await res.json();

      sessionId = data.sessionId;

      messages = [
        ...messages,
        { sender: "ai", text: data.reply }
      ];
    } catch (err) {
      messages = [
        ...messages,
        { sender: "ai", text: "Something went wrong. Please try again." }
      ];
    } finally {
      loading = false;
    }
  }
</script>

<main>
  <h1>AssistFlow Support Chat</h1>

  <div class="chat-box">
    {#each messages as msg}
      <div class="message {msg.sender}">
        {msg.text}
      </div>
    {/each}

    {#if loading}
      <div class="message ai typing">Agent is typing…</div>
    {/if}
  </div>

  <div class="input-box">
    <input
      bind:value={message}
      placeholder="Type your message…"
      on:keydown={(e) => e.key === "Enter" && sendMessage()}
    />
    <button on:click={sendMessage} disabled={loading}>
      Send
    </button>
  </div>
</main>

<style>
  main {
    max-width: 600px;
    margin: 40px auto;
    font-family: system-ui, sans-serif;
  }

  h1 {
    text-align: center;
    margin-bottom: 20px;
  }

  .chat-box {
    border: 1px solid #ddd;
    padding: 12px;
    height: 400px;
    overflow-y: auto;
    background: #fafafa;
    margin-bottom: 10px;
  }

  .message {
    padding: 8px 12px;
    margin-bottom: 8px;
    border-radius: 8px;
    max-width: 80%;
  }

  .user {
    background: #2563eb;
    color: white;
    margin-left: auto;
  }

  .ai {
    background: #e5e7eb;
    color: #111;
  }

  .typing {
    font-style: italic;
    opacity: 0.7;
  }

  .input-box {
    display: flex;
    gap: 8px;
  }

  input {
    flex: 1;
    padding: 10px;
    font-size: 14px;
  }

  button {
    padding: 10px 16px;
    cursor: pointer;
  }
</style>
