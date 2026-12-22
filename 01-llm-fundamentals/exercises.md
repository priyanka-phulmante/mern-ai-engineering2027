# Day 1 — Practical Exercises

Attempt each task before checking your notes or asking for a solution.

## Exercise 1 — Explain the hierarchy

Write a short explanation of the relationship between:
- AI
- Machine Learning
- Deep Learning
- LLMs

**Expected:** Explain the subset relationship accurately. Mention that many modern LLMs are built using deep-learning architectures.

## Exercise 2 — Training vs inference

A user submits "Explain React hooks" to an AI chatbot.

Answer:
1. Is the model being trained?
2. What is happening?
3. What does the backend do?

## Exercise 3 — Build a dynamic request

Complete this function:

```javascript
function createAIRequest(question, systemRole, model) {
  // Return an object with model and messages.
}
```

Expected structure:

```javascript
{
  model: "example-model",
  messages: [
    { role: "system", content: "You are a GenAI developer" },
    { role: "user", content: "What is RAG?" }
  ]
}
```

All three values must come from function parameters. Do not hardcode them inside the returned object.

## Exercise 4 — Improve the request builder

Add validation:
- `question` must be a non-empty string.
- `systemRole` must be a non-empty string.
- `model` must be a non-empty string.

Throw a `TypeError` for invalid inputs.

## Exercise 5 — Design a MERN flow

Draw the request flow for an AI chatbot using:
- React
- Express
- LLM provider API
- MongoDB (optional)

Mark where the API key is stored and explain why.

## Exercise 6 — Production debugging scenario

Your React chatbot shows a loading spinner forever.

List the order in which you would investigate:
- Browser console
- Network request and response
- Backend logs
- Provider API error/timeout
- Loading-state cleanup
- Database operation, if persistence is enabled

Explain why you would check each item.

## Exercise 7 — Interview practice

Answer questions 1–13 from `interview-questions.md` aloud in English. Keep most answers to 30–60 seconds.
