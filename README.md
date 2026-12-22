
# LLM, RAG & GenAI Developer Journey

A practical, interview-focused 60-day learning repository covering LLM fundamentals, prompt engineering, embeddings, vector databases, RAG, agents, production engineering, and a MERN + GenAI capstone.

## Learning approach

- **Daily time:** 3 hours
- **Explanation style:** Marathi explanations with English technical terminology
- **Target level:** Practical 4-year MERN developer
- **Method:** Learn → implement → explain → answer interview questions → review mistakes
- **Rule:** Attempt exercises before checking the solutions.

## Repository structure

```text
llm-rag-genai-career-notes/
├── README.md
├── 00-roadmap/
│   └── 60-day-roadmap.md
├── 01-llm-fundamentals/
│   ├── README.md
│   ├── notes.md
│   ├── interview-questions.md
│   ├── exercises.md
│   ├── assessment.md
│   └── examples/
│       ├── create-ai-request.js
│       └── mern-llm-architecture.md
├── 02-tokens-and-prompt-engineering/
├── 03-python-embeddings-vector-db/
├── 04-rag/
├── 05-advanced-genai/
├── 06-capstone-project/
└── 07-interview-preparation/
```

Folders for later days are intentionally planned but will be filled as the learning journey progresses.

## Progress tracker

- [X] Day 1 — LLM fundamentals
- [ ] Day 2 — Tokens and context window
- [ ] Day 3 — Prompt engineering fundamentals
- [ ] Day 4 — Prompt roles and message structure
- [ ] Day 5 — Model parameters and structured output
- [ ] Day 6 — Streaming
- [ ] Day 7 — Node.js LLM API integration
- [ ] Day 8 — Error handling, retries and rate limits
- [ ] Day 9 — Mini AI chatbot
- [ ] Day 10 — Revision and interview assessment

See [`00-roadmap/60-day-roadmap.md`](00-roadmap/60-day-roadmap.md) for the complete plan.

## How to study each day

1. Read the concept notes.
2. Explain each concept aloud in your own words.
3. Run the practical code.
4. Attempt the exercises without looking at solutions.
5. Answer interview questions in English.
6. Record mistakes and corrections in the day's assessment file.
7. Commit your work with a meaningful Git commit message.

## Suggested Git workflow

```bash
git checkout -b day-01-llm-fundamentals
git add .
git commit -m "docs: add day 1 LLM fundamentals notes and examples"
git push -u origin day-01-llm-fundamentals
```

Then open a pull request on GitHub and merge it after reviewing the changes.

## Security

- Never commit API keys, passwords, access tokens, or real `.env` files.
- Keep provider API keys on the backend.
- Use `.env.example` with placeholder values only.
- Treat model output and user input as untrusted data.
