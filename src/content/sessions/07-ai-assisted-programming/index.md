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


## AI assisted programming tools

An overview of the tools available for AI assisted programming. Each tool name opens its detailed guide (setup, home, login and workspace screenshots, description, demo, try it, plans and limits).

> Tools, names and plans change fast. This set was checked in Dec 2026. Confirm on each official site before paying.

### Available Tools

#### Detailed guides (see below)

| Tool | Type | Best for | Free option | Guide |
|---|---|---|---|---|
| [**VS Code**](vscode/) | Editor (with GitHub Copilot) | Adding AI to a familiar editor | Editor free, Copilot Free plan | [Open guide](vscode/) |
| [**Antigravity**](antigravity/) | Agent-first IDE, CLI and web app (Google) | Delegating tasks to agents | Yes, weekly limits | [Open guide](antigravity/) |
| [**Cursor**](cursor/) (now Grok Build) | AI code editor and agent | All-in-one AI editor with model choice | Hobby plan | [Open guide](cursor/) |
| [**Claude Code**](claude-code/) | Terminal, IDE, desktop and web agent (Anthropic) | Larger tasks driven from the terminal | No free plan listed | [Open guide](claude-code/) |
| [**Google AI Studio**](google-ai-studio/) | Browser workspace for Gemini | Prototypes, prompts, API keys | Yes | [Open guide](google-ai-studio/) |
| [**OpenCode**](opencode/) | Open-source terminal, desktop and mobile agent | Model freedom, no lock-in | Free software and free models | [Open guide](opencode/) |
| [**Codex**](codex/) | Agent in app, web, CLI and IDE (OpenAI) | People who already use ChatGPT | Included in Free plan | [Open guide](codex/) |

#### How they differ

| Kind | Tools | What it means |
|---|---|---|
| **Editors you work inside** | VS Code, Cursor, Antigravity | You see your files and the AI next to each other |
| **Terminal-first agents** | Claude Code, OpenCode, Codex CLI | You describe a task in a terminal and review the diff |
| **Browser workspace** | Google AI Studio | Prototype and get API keys without installing anything |

Many tools overlap. For example, Claude Code and Codex also run inside VS Code, and Antigravity has a CLI and a web app.

### Plans at a glance

Every tool has a free way in, with limits. Details and current limits are in each guide.

| Tool | Free option | First paid step (approx., USD per month) |
|---|---|---|
| [VS Code](vscode/) | Editor free, Copilot Free (2,000 completions plus a small credit allowance) | Copilot Pro, about $10 |
| [Antigravity](antigravity/) | Individual plan with weekly rate limits | Google AI Pro, about $20 |
| [Cursor](cursor/) | Hobby, limited agent and Tab | Pro, about $20 |
| [Claude Code](claude-code/) | None listed; pay-as-you-go API possible | Pro, about $20 |
| [Google AI Studio](google-ai-studio/) | Free tier with lower rate limits | Pay per token on a paid tier |
| [OpenCode](opencode/) | Free software and included free models | Zen pay-as-you-go, add balance |
| [Codex](codex/) | Included in ChatGPT Free | Go $8, Plus $20 |

Prices were checked in Dec 2026 and change often.

### Common demo: Student Marks Management System

All seven guides use the **same demo** so the tools can be compared fairly. Open any tool guide and go to **Section 3 (Demo)** for the full step-by-step process, with the prompts, test cases, expected results and a scoring table.

**The task:** build a simple Student Marks Management System in Python that stores name, register number and marks for three subjects; calculates total, average and grade; searches by register number; displays all records; and exports to CSV.

**The rules:** the tool must plan first and wait for approval, then build **one module at a time with test cases**, and must **not add features** beyond the requirements.

| Step | What happens |
|---|---|
| 0 | Prepare a folder, `git init`, install `pytest` |
| 1 | Start the tool and open the folder |
| 2 | Plan only: file structure, steps and test cases, no code |
| 3 | `models.py` with tests |
| 4 | `repository.py` with tests |
| 5 | `exporter.py` with tests |
| 6 | `main.py` text menu, with a manual test |
| 7 | Final review against the requirements |
| 8 | Score the tool |

Antigravity runs the demo in the **standalone desktop app**.

### Which one should I try first?

| If you... | Start with |
|---|---|
| Already use VS Code and want a gentle start | [VS Code](vscode/) with Copilot Free |
| Want to hand whole tasks to agents for free | [Antigravity](antigravity/) |
| Want an AI-first editor and don't mind paying $20 | [Cursor](cursor/) |
| Like the terminal and want strong autonomous work | [Claude Code](claude-code/) or [Codex](codex/) |
| Want to prototype an idea or get a Gemini API key | [Google AI Studio](google-ai-studio/) |
| Want open source and the choice of any model | [OpenCode](opencode/) |

### Suggested learning path

1. Learn the basics in **VS Code** with Copilot Free.
2. Prototype an idea in **Google AI Studio**.
3. Try an agent on a small project: **Antigravity**, **Codex** or **OpenCode** on a free plan.
4. Compare with **Claude Code** or **Cursor** when you want to go deeper.
5. Keep using git and tests no matter which tool you pick.

### Other tools worth knowing

- **Gemini CLI:** Google's terminal tool. Per a 2026 report it stopped serving free and individual Google AI accounts on June 18, 2026, and the Antigravity CLI replaced it.
- **GitHub Copilot in other editors:** works in JetBrains IDEs and others, not only VS Code.
- **Other AI editors and agents** (for example Windsurf, Cline, Aider, Zed AI): not covered here. Search their sites for current plans.

### Good practice

- Use **git** and work on a branch. Review every diff before you commit.
- Run tests yourself. Do not trust "it works" without a check.
- Never paste passwords, API keys or private customer data into prompts.
- Free tiers may use your prompts to improve products. Read the data policy before using private code.
- Watch usage. Agents can use a lot of quota on large or vague tasks.
- Check your school or employer's rules on AI tools.

### Coding session log template

| # | Date | Tool | Task | Prompt that worked | Result | Time saved or lost | Notes |
|---|---|---|---|---|---|---|---|
| 1 | | | | | | | |
| 2 | | | | | | | |
