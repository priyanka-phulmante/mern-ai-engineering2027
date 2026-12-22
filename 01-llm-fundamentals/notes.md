# Day 1 — LLM Fundamentals

## 1. Artificial Intelligence (AI)

**Definition:** Artificial Intelligence is a broad field of computer science focused on building systems that perform tasks that normally require human-like intelligence, such as understanding language, recognizing patterns, reasoning, and making predictions.

Examples:

- A recommendation system suggesting products.
- A navigation system estimating a route.
- A chatbot answering questions.
- An image recognition system identifying objects.

**मराठीत:** AI हे मोठे क्षेत्र आहे. मशीनला काही intelligent tasks करण्यास सक्षम बनवणे हा त्याचा उद्देश आहे.

## 2. Machine Learning (ML)

**Definition:** Machine Learning is a subset of AI in which systems learn patterns from data and use those patterns to make predictions or decisions without being explicitly programmed with every rule.

Examples:

- Email spam classification.
- Fraud detection.
- Product recommendations.
- House-price prediction.

**Relationship:** ML is a subset of AI.

## 3. Deep Learning (DL)

**Definition:** Deep Learning is a subset of Machine Learning that uses neural networks with multiple layers to learn complex patterns from large amounts of data.

Examples:

- Speech recognition.
- Image classification.
- Language understanding.
- Generative AI models.

**Relationship:** Deep Learning is a subset of ML, and ML is a subset of AI.

```text
Artificial Intelligence
└── Machine Learning
    └── Deep Learning
        └── Many modern LLMs use deep-learning architectures
```

## 4. Large Language Model (LLM)

**Definition:** A Large Language Model is a model trained on large amounts of text data to understand and generate language. Modern LLMs commonly use transformer-based neural network architectures.

Common capabilities:

- Answering questions.
- Summarizing content.
- Rewriting and translating text.
- Generating code.
- Extracting structured information.

Examples of LLM providers/models change over time; select a model based on capability, cost, latency, context size, privacy and availability.

**Interview point:** An LLM does not search the internet automatically for every question. Its answer may be generated from learned parameters and the context supplied in the request. External retrieval requires an additional system such as search or RAG.

## 5. How does an LLM generate a response?

A simplified high-level flow:

1. The application sends a prompt to the model.
2. The text is tokenized into model-readable token IDs.
3. The model processes the input context.
4. The model estimates a probability distribution for the next token.
5. A decoding strategy selects the next token.
6. The process repeats until a stopping condition is reached.
7. The generated tokens are decoded into output text.

```text
Prompt
  ↓
Tokenization
  ↓
Model processes context
  ↓
Predict next token
  ↓
Select token and append it
  ↓
Repeat until stop condition
  ↓
Generated response
```

This is a simplified explanation. Actual model inference involves neural-network computations and implementation-specific decoding details.

## 6. Training vs Inference

| Training                                          | Inference                                   |
| ------------------------------------------------- | ------------------------------------------- |
| Model learns from training data                   | Trained model generates a response          |
| Model parameters are updated                      | Parameters are normally fixed               |
| Computationally expensive                         | Runs when an application requests an output |
| Performed during model development or fine-tuning | Happens when users interact with the model  |

**Important:** A normal API request does not retrain the model. It performs inference.

## 7. Traditional application vs AI-powered feature

| Traditional feature                                        | AI-powered feature                                         |
| ---------------------------------------------------------- | ---------------------------------------------------------- |
| Often follows predefined rules and logic                   | Uses a model to generate or classify output                |
| Output is usually predictable for the same input and state | Output can vary depending on model and generation settings |
| Example: calculate cart total                              | Example: summarize customer feedback                       |
| Usually uses application/database logic                    | Often combines application logic with a model API          |

Do not say that every traditional application is deterministic or that every AI application is unpredictable. These are useful general distinctions, not absolute rules.

### Is streaming exclusive to AI?

No. Streaming is a way to deliver data incrementally. Traditional applications can stream too. LLM applications often use streaming so users can see generated text as it arrives instead of waiting for the complete response.

## 8. LLM integration in a MERN application

Typical request flow:

```text
React UI
   |
   | POST /api/ai/chat
   v
Node.js + Express backend
   |
   | Validate input, authenticate user,
   | apply limits and build model request
   v
LLM provider API
   |
   | Generated response
   v
Node.js backend
   |
   | Return response / optionally save history
   v
React UI
```

Responsibilities:

**React**

- Collects the user's prompt.
- Displays loading and error states.
- Renders the response.
- May display streamed output.

**Node.js / Express**

- Authenticates and validates requests.
- Keeps provider API credentials private.
- Calls the model provider.
- Handles timeouts, errors, rate limits and usage.
- Applies authorization and business rules.

**MongoDB (optional)**

- Stores conversation history, user preferences or application metadata.
- Is not required for every LLM request.
- Should not be assumed to receive every model response automatically.

## 9. API key security

Never expose a private LLM API key in React/browser code.

Why?

- Browser code is visible to users.
- Bundled frontend environment variables can be exposed.
- An attacker could copy the key and consume your account quota.

Safer approach:

- Store the key in a backend environment variable or secrets manager.
- Never commit `.env`.
- Commit only `.env.example` with placeholder values.
- Make the frontend call your own backend endpoint.
- Add authentication, rate limiting, input validation and usage monitoring.

## 10. What is RAG? (Preview)

**RAG** stands for Retrieval-Augmented Generation.

It is an architecture in which an application retrieves relevant information from an external knowledge source and supplies that information as context to an LLM before generating an answer.

High-level flow:

```text
User question
   ↓
Retrieve relevant information
   ↓
Build prompt with retrieved context
   ↓
LLM generates grounded answer
```

RAG is not the same as model training or fine-tuning. We will study ingestion, chunking, embeddings, vector search and retrieval in the later RAG phase.

## 11. Day 1 practical vocabulary

| Term             | Meaning                                                       |
| ---------------- | ------------------------------------------------------------- |
| Prompt           | Instructions or input sent to a model                         |
| Tokenization     | Converting text into tokens/token IDs                         |
| Token            | A unit used by the model's tokenizer                          |
| Context          | Information available to the model for the current request    |
| Inference        | Generating output using a trained model                       |
| Model parameters | Learned values inside the model                               |
| Provider API     | An interface used by an application to access a model         |
| Streaming        | Sending output incrementally                                  |
| RAG              | Retrieving external information and using it as model context |

## 12. Interview-ready summary =>

An LLM is a deep-learning model trained on large datasets to understand and generate language. During inference, it processes tokenized input and generates output through next-token prediction. In a MERN application, React sends a request to a Node/Express backend, which securely calls the LLM provider. The backend returns the result to the frontend and may optionally store conversation history in MongoDB. API keys must remain on the server and should never be exposed in browser code.
