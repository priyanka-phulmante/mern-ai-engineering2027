# Day 1 — Interview Questions and Model Answers

## 1. What is Artificial Intelligence?

**Answer:** Artificial Intelligence is a broad field of computer science focused on building systems that perform tasks requiring capabilities such as learning, reasoning, perception, language understanding or decision-making.

## 2. What is the difference between AI and Machine Learning?

**Answer:** AI is the broader field of building intelligent systems. Machine Learning is a subset of AI in which systems learn patterns from data and use those patterns to make predictions or decisions.

## 3. What is Deep Learning?

**Answer:** Deep Learning is a subset of Machine Learning that uses neural networks with multiple layers to learn complex patterns from data.

## 4. What is an LLM?

**Answer:** A Large Language Model is a model trained on large amounts of data to understand and generate language. Modern LLMs commonly use transformer-based deep-learning architectures.

## 5. How does an LLM generate a response?

**Answer:** At a high level, the input is tokenized and processed by the model. The model estimates the next-token distribution, selects a token according to its decoding strategy, and repeats this process until a stopping condition is reached.

## 6. What is the difference between training and inference?

**Answer:** Training is the process of learning model parameters from data. Inference is using the trained model to generate a prediction or response. A normal chat API request performs inference; it does not retrain the model.

## 7. How would you integrate an LLM into a MERN application?

**Answer:** React sends the user's prompt to a Node/Express endpoint. The backend validates and authenticates the request, calls the LLM provider using a server-side API key, handles errors and usage limits, and returns the response to React. MongoDB can optionally store conversation history.

## 8. Why should an API key not be stored in React?

**Answer:** Frontend code is delivered to the browser and can be inspected. A private API key exposed there can be copied and abused. I would store the key in a backend environment variable or secrets manager and proxy requests through an authenticated backend endpoint.

## 9. Is streaming specific to AI applications?

**Answer:** No. Streaming is a general technique for delivering data incrementally. LLM applications commonly use it to display generated text as it arrives, but traditional applications can also stream data.

## 10. Does every LLM response need to be stored in MongoDB?

**Answer:** No. Persistence is a product requirement. MongoDB can store conversation history or metadata when needed, but the model request and response can also be handled without saving them.

## 11. What is RAG?

**Answer:** Retrieval-Augmented Generation is an architecture that retrieves relevant external information and supplies it as context to an LLM so the model can generate an answer informed by that information.

## 12. Does RAG train the LLM?

**Answer:** No. In a typical RAG pipeline, the model's parameters are not updated. The application retrieves relevant context at query time and includes it in the model input.

## 13. What production concerns would you consider for an LLM integration?

**Answer:** I would consider authentication, authorization, input validation, rate limits, timeouts, retries, provider errors, token usage, cost monitoring, logging, privacy, prompt-injection risks and safe output rendering.

## Interview communication tip

Use this answer pattern:
1. Give a direct definition.
2. Explain how it works.
3. Give one practical example.
4. Mention one production consideration when relevant.
