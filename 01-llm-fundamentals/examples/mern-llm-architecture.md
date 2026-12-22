# Practical Architecture — Add an LLM Feature to a MERN App

## Use case

Add an AI assistant to an existing MERN application. A signed-in user asks a question and sees the model's response.

## API contract

**Endpoint:** `POST /api/ai/chat`

Request:

```json
{
  "question": "Explain the Node.js event loop"
}
```

Illustrative response:

```json
{
  "answer": "The Node.js event loop coordinates asynchronous operations..."
}
```

## Backend responsibilities

1. Authenticate the user.
2. Validate that `question` is a non-empty string and enforce a length limit.
3. Apply rate limiting and usage controls.
4. Build the provider request using server-side configuration.
5. Call the LLM provider.
6. Handle provider errors and timeouts.
7. Optionally store the conversation in MongoDB.
8. Return a safe response to React.

## Illustrative Express route (provider call intentionally abstract)

```javascript
const express = require("express");

const router = express.Router();

// Inject a provider adapter from your application layer.
// The adapter is responsible for calling your selected LLM provider.
function createAiRouter({ llmClient, requireAuth }) {
  router.post("/chat", requireAuth, async (req, res, next) => {
    try {
      const { question } = req.body;

      if (typeof question !== "string" || question.trim().length === 0) {
        return res.status(400).json({
          message: "question is required",
        });
      }

      if (question.length > 4000) {
        return res.status(400).json({
          message: "question is too long",
        });
      }

      const answer = await llmClient.generateAnswer({
        question: question.trim(),
        systemInstruction:
          "You are a helpful assistant. Be accurate and explain uncertainty.",
      });

      return res.status(200).json({ answer });
    } catch (error) {
      return next(error);
    }
  });

  return router;
}

module.exports = { createAiRouter };
```

The `llmClient` is an application adapter, not a built-in Express feature. Implement it with the current SDK and API contract of your chosen provider.

## Frontend responsibilities

- Submit the question to your backend, not directly to the model provider.
- Show loading, success and error states.
- Prevent accidental duplicate submissions.
- Render model output safely. Do not treat untrusted model output as trusted HTML.
- Support streaming later if the product needs incremental output.

## Security checklist

- [ ] Provider API key is stored server-side.
- [ ] `.env` is ignored by Git.
- [ ] `.env.example` contains placeholders only.
- [ ] User is authenticated and authorized.
- [ ] Request size and input length are limited.
- [ ] Rate limiting and usage monitoring are enabled.
- [ ] Errors do not expose secrets or internal stack traces.
- [ ] Conversation data is stored only when needed and under an appropriate retention policy.

## Interview explanation

"I would keep the LLM integration behind a Node/Express service. React would call my backend endpoint, and the backend would authenticate the user, validate the prompt, enforce usage limits, and call the provider using a server-side secret. I would return the generated answer to React and persist chat history in MongoDB only if the product requires it."
