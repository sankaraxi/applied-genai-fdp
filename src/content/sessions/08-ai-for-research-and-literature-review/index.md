---
title: "AI for Research and Literature Review"
order: 8
summary: "Use AI to find, read, compare and organise research papers faster, with a clear plan to check every claim."
objectives:
  - "By the end you can describe a research workflow where AI helps with searching, reading and organising, and you do the judging."
  - "By the end you can write prompts that summarise a paper and extract its method, data and limits."
  - "By the end you can spot and check fabricated citations and over-confident summaries."
topics:
  - "Research assistance"
  - "Literature review"
  - "Research workflows"
hands_on: false
speaker: resource-person-2
prerequisites: ["2", "4"]
---

## Where AI helps, and where it must not

**Helps:** finding a starting list of papers, explaining jargon, summarising a paper you have actually opened, comparing methods in a table, drafting a reading plan, rewording your own text.

**Must not replace:** reading the key papers yourself, choosing what is important, writing claims you cannot source, or inventing references.

> [!WARNING] Language models can produce citations that look real but do not exist. Never copy a reference you have not opened and confirmed in a library, Google Scholar or the publisher's site.

## A five-step workflow

1. **Frame the question.** One sentence. *"What methods are used to detect plagiarism in student code?"*
2. **Find papers with search tools.** Use a scholarly search such as Semantic Scholar or Google Scholar, or a research assistant tool such as Elicit. Tools differ in coverage; check each tool's own description. [VERIFY features and free limits]
3. **Read with help.** Upload or paste the paper text yourself; ask for a structured summary.
4. **Compare in a table.** Ask for a table across papers, then check each row against the paper.
5. **Organise and cite.** Store papers in a reference manager such as Zotero; write the synthesis yourself.

## Prompts that work

Summary of a paper you pasted:

```text
Using ONLY the text below, summarise in this format:
1. Research question
2. Method (data, sample size, model)
3. Main findings (quote the sentence that supports each)
4. Limitations stated by the authors
5. What I should verify myself
If something is not in the text, write "not stated".
<paper>[paste text]</paper>
```

Comparison table:

```text
Make a table with one row per paper and columns: Authors/Year, Method, Data, Key result, Limitation. Use only the summaries below. Leave a cell as "not stated" if unclear.
```

Search-term brainstorm:

```text
I am reviewing [topic]. Suggest 10 search queries and 10 keywords, including synonyms and related terms used in different subfields. I will run them in Google Scholar myself.
```

## Checking AI output

- **Open every cited paper.** Confirm title, authors, year.
- **Spot-check numbers** against the paper's tables.
- **Use "quote the sentence"** so you can find the source line.
- **Ask for counter-evidence:** "What would a critic say?"
- **Watch the middle of long papers** (Session 4).

## Ethics and integrity

- Follow your institution's and the publisher's policy on AI use and disclosure.
- Do not upload unpublished or confidential manuscripts to tools you do not control. A local model (Session 5) may be a better choice.
- Record which tools you used and how.

## Demo and discussion (10 minutes)

The trainer runs one question end to end: search, shortlist three papers, summarise one, build a comparison table, and checks one citation live. Think about where you would trust and where you would double-check.
