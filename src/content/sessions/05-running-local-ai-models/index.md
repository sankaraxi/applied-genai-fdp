---
title: "Running Local AI Models"
order: 5
summary: "Run a language model on your own laptop with Ollama and LM Studio, and understand when that is useful."
objectives:
  - "By the end you can explain what it means to run a model locally and name two benefits and two limits."
  - "By the end you can download and chat with a small model using Ollama in a terminal."
  - "By the end you can download and chat with a model using the LM Studio app."
topics:
  - "Running models locally"
  - "Ollama"
  - "LM Studio"
hands_on: true
speaker: resource-person-2
prerequisites: ["1"]
---

## What does "local" mean?

Normally you type into a website and a model on someone else's computers answers. With a **local model**, the model file sits on your laptop and your laptop does the work. Analogy: streaming a film versus having the DVD at home.

**Benefits:** your text stays on your machine; works without internet after download; no per-message fee; good for experiments and private material.

**Limits:** the model is usually smaller and less capable than the best cloud models; needs RAM and disk space; slower on old laptops; you manage updates.

## Two tools

- **Ollama.** A free tool that downloads and runs models. You use it from a terminal, and it also runs a local server so other programs can talk to it. [VERIFY details on ollama.com]
- **LM Studio.** A free desktop app with a chat window and a model browser, so no terminal is needed. [VERIFY details on lmstudio.ai]

> [!NOTE] Model files are large (often several GB). Download before the day. Check the hardware notes on the Prerequisites page: LM Studio's page recommends 16 GB or more of RAM, and says 8 GB machines may cope with small models and modest context.

## Words to know

- **Parameters:** the "size" of a model (for example, "3B" means about 3 billion). More parameters usually means more capable but heavier.
- **Quantisation:** compressing a model so it needs less memory, with a small quality loss.
- **Context size:** how much text it can read at once. Bigger context needs more memory.

## Hands-on activity (about 25 minutes)

Use your own Unit 3 topic throughout.

### Part A: Ollama (terminal)

1. Open a terminal. Check the install:

   ```bash
   ollama --version
   ```

2. Download a small model. The name `llama3.2` is an example that appears in the Ollama library; any small model works. Check the size on the model page first. [VERIFY]

   ```bash
   ollama pull llama3.2
   ```

3. Chat with it. Type `/bye` to leave.

   ```bash
   ollama run llama3.2
   ```

4. Paste this prompt (replace the topic with yours):

   ```text
   You are a teaching assistant. Explain "[your Unit 3 topic]" to a second-year student in 5 bullet points. Then list two common misconceptions.
   ```

5. See what is installed, and remove what you do not need:

   ```bash
   ollama list
   ```

### Part B: LM Studio (app)

1. Open LM Studio and go to its model search.
2. Search for a small model, download it and wait for it to finish.
3. Open a chat, load the model and send the same prompt as above.
4. Compare: which answer is clearer, Ollama's or LM Studio's? Is it the same model? What differs (speed, wording)?

### Part C: Compare with a cloud assistant

Send the same prompt to your cloud chat assistant. Write two lines: what is better, what is worse.

## Troubleshooting

- **Slow or freezing:** choose a smaller model; close other apps.
- **Out of disk:** `ollama list`, then remove a model you do not need.
- **Command not found:** reopen the terminal after installing.

## Take-away

Local models are a good private sandbox. For hard tasks you may still prefer a frontier model (Session 6).
