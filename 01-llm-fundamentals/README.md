# Day 1 — LLM Fundamentals

**Phase:** LLM Fundamentals  
**Outcome:** Explain what an LLM is, how it generates a response at a high level, and where it fits in a MERN application.

## Files

- [`notes.md`](notes.md) — concepts and technical explanations
- [`examples/create-ai-request.js`](examples/create-ai-request.js) — reusable JavaScript request builder
- [`examples/mern-llm-architecture.md`](examples/mern-llm-architecture.md) — real-world architecture
- [`interview-questions.md`](interview-questions.md) — interview-ready Q&A
- [`exercises.md`](exercises.md) — practice tasks
- [`assessment.md`](assessment.md) — learning review and score

## Day 1 checklist

- [x] Understand AI, ML, Deep Learning and LLM hierarchy
- [x] Explain LLM at a high level
- [x] Understand tokenization and next-token prediction conceptually
- [x] Distinguish training from inference
- [x] Understand traditional API vs AI-powered feature
- [x] Understand LLM integration in MERN
- [x] Understand why API keys must stay on the backend
- [x] Practise building a dynamic request object

## Key takeaway

An LLM-powered MERN feature normally sends a user's request from React to a Node/Express backend. The backend securely calls the model provider and returns the result to React. MongoDB can optionally store conversation history.
