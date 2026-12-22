/**
 * Day 1 practical: build a reusable model request payload.
 *
 * Run:
 *   node create-ai-request.js
 *
 * This example builds a JavaScript object only. It does not call a real
 * model provider and does not require an API key.
 */

function createAIRequest(question, systemRole, model) {
  if (typeof question !== "string" || question.trim() === "") {
    throw new TypeError("question must be a non-empty string");
  }

  if (typeof systemRole !== "string" || systemRole.trim() === "") {
    throw new TypeError("systemRole must be a non-empty string");
  }

  if (typeof model !== "string" || model.trim() === "") {
    throw new TypeError("model must be a non-empty string");
  }

  return {
    model,
    messages: [
      {
        role: "system",
        content: systemRole,
      },
      {
        role: "user",
        content: question,
      },
    ],
  };
}

const request = createAIRequest(
  "What is RAG?",
  "You are a senior MERN and GenAI developer. Explain with practical examples.",
  "example-model"
);

console.log(JSON.stringify(request, null, 2));

module.exports = { createAIRequest };
