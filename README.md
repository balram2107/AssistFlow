# AssistFlow – AI Live Chat Agent

AssistFlow is a minimal AI-powered customer support chat application built as a take-home assignment for Spur.  
It simulates a realistic customer support experience where users interact with an AI agent via a live chat interface.

The focus of this project is correctness, clean architecture, robustness, and production-minded trade-offs rather than UI polish or unnecessary features.

---

##  Features

- Live chat interface with clear user / AI message separation
- Session-based conversations (no authentication required)
- Persistent message storage
- Real LLM integration using a free-tier provider
- Graceful error handling and input validation
- Clean separation of frontend, backend, and business logic

---

##  Tech Stack

### Frontend
- SvelteKit
- TypeScript
- Fetch API

### Backend
- Node.js
- TypeScript
- Express
- Drizzle ORM
- SQLite (local persistence)

### LLM
- **:contentReference[oaicite:0]{index=0}**
- Model: `sonar`

---

## LLM Notes & Design Decisions

- Perplexity enforces **single-turn prompts** for its chat API.
- Conversation history is persisted in the database for UX purposes but **not sent to the LLM**.
- This avoids API validation errors and reflects a real-world constraint many production systems face.

**Prompt strategy**
- A system prompt defines store knowledge (shipping, returns, support hours).
- Only the current user message is sent per request.
- Token limits are applied to control cost and latency.

---
## Project Structure

```

AssistFlow/
├─ backend/
│  ├─ src/
│  │  ├─ routes/
│  │  ├─ services/
│  │  ├─ db/
│  │  └─ server.ts
│  ├─ package.json
│  └─ .env.example
│
├─ frontend/
│  ├─ src/routes/+page.svelte
│  └─ package.json
│
├─ README.md
└─ .gitignore

````

---

## Getting Started (Local Setup)

### Clone the Repository
```bash
git clone <your-repo-url>
cd AssistFlow
````

---

### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in `backend/`:

```env
PORT=4000
PERPLEXITY_API_KEY=your_api_key_here
```

Run the backend:

```bash
npm run dev
```

Backend will be available at:

```
http://localhost:4000
```

Health check:

```
GET /health
```

---

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend will be available at:

```
http://localhost:5173
```

---

##  API Overview

### `POST /chat/message`

**Request**

```json
{
  "message": "What is your return policy?",
  "sessionId": "optional"
}
```

**Response**

```json
{
  "reply": "We offer a 30-day return policy on unused items.",
  "sessionId": "abc123"
}
```

---

## Robustness & Validation

* Empty messages are rejected
* Message length is capped
* LLM/API failures are handled gracefully
* Backend never crashes on invalid input
* No secrets are committed to the repository

---

## Trade-offs & Future Improvements

### Trade-offs

* SQLite used for simplicity and speed
* No authentication
* Single-turn LLM prompts due to provider constraints

