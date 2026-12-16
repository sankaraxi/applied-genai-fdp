---
title: "AI-Assisted Programming"
order: 7
summary: "Use AI-powered IDEs and coding agents such as Claude Code and OpenCode to write, explain and fix code, while staying in charge."
objectives:
  - "By the end you can explain how a chat assistant, an AI-powered editor and a coding agent differ."
  - "By the end you can ask an AI tool to explain, write, test and fix a small program, and review its changes."
  - "By the end you can list three habits that keep AI-written code safe and honest in a classroom."
topics:
  - "AI-powered IDEs"
  - "AI-assisted development with Claude and OpenCode"
hands_on: true
speaker: resource-person-2
prerequisites: ["2", "3"]
---

## Three levels of help

1. **Chat assistant.** You paste code into a chat and paste the answer back. Simple, but you do all the copying.
2. **AI-powered editor (IDE).** The assistant lives inside your code editor: suggests the next line, answers questions about your open files, and can edit them. [VERIFY the features of the editor you use]
3. **Coding agent.** A tool that can read your project folder, edit files and run commands (for example tests) on your behalf, step by step, asking permission as it goes.

Analogy: a dictionary, a co-author, and a junior assistant who actually types in your lab. The more power they have, the more carefully you supervise.

## The two tools we try

- **Claude Code** is Anthropic's agentic coding tool that runs in your terminal (also available in editors and on the web). It needs a Claude account or other supported access, so it may not be free. [VERIFY current plans and access options on the Claude Code docs]
- **OpenCode** is an open-source coding agent with a terminal interface that can connect to many model providers, including local models. [VERIFY install method and provider list on opencode.ai/docs]

Both are fast-moving; use the official quickstart, not a blog from last year.

## A safe working loop

1. **Describe the goal** in plain words, with an example input and output.
2. **Ask for a plan first.** "Explain your approach in 3 steps before changing anything."
3. **Make small changes.** One feature at a time.
4. **Run the code and the tests yourself.**
5. **Read the diff** (the list of changed lines). If you cannot explain a line, ask the tool to explain it or remove it.
6. **Commit** working states so you can undo.

## Habits for teaching

- Never accept code you cannot explain. Ask "explain this line by line".
- Keep secrets (passwords, API keys) out of prompts and out of files the tool can read.
- Run agents inside a practice folder, not your home directory.
- State your AI policy for assignments. Ask students to include their prompts.

## Hands-on activity (about 30 minutes)

Pick one path based on what you installed. All paths use the same tiny task: **a grade calculator for Unit 3**.

### Path A: Chat assistant (works for everyone)

Send:

```text
Write a small Python program that reads a list of marks (numbers 0 to 100) from the user, separated by commas, and prints: the average, the highest, the lowest, and how many are below 40. Add input checks. Explain each part in simple words for a beginner.
```

Then ask: `Now write 5 test cases for it, including a bad input. Show expected output.`

Run the code. Did the tests pass? Find one thing to improve and ask for it.

### Path B: Claude Code (if you have access)

1. Create a practice folder and open a terminal in it.
2. Install and start the tool by following the official quickstart. [VERIFY]
3. Ask: `Create grades.py that does the task above, with a few tests. First tell me your plan.`
4. Approve edits one at a time. Read each change before approving.
5. Ask: `Run the tests and fix any failure. Explain what was wrong.`

### Path C: OpenCode (if installed)

Follow the OpenCode docs to start it in your practice folder, connect a model (a local one from Session 5 works if supported [VERIFY]), and send the same prompt as Path B.

### Reflect (5 minutes)

- What did the AI get right the first time? What did it get wrong?
- How would you grade a student submission that used this workflow?

## Take-away

AI speeds up typing. It does not remove the need to understand the code.
