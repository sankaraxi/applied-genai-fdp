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


## Research paper reading and analysis tools

An overview of the AI and reference tools available for finding, reading and analyzing research papers. Each tool has a detailed guide below (setup, description, demo, try it, plans and limits).

> Tools and plans change often. Check each tool's official site for the latest features and pricing.

### Available Tools

#### Detailed guides (see below)

| Tool | Best for | Guide |
|---|---|---|
| [**SciSpace**](scispace/) | Chat with one paper, explain highlighted text, literature search | [SciSpace guide](scispace/) |
| [**NotebookLM**](notebooklm/) | Working across many sources, cited answers, Audio Overviews | [NotebookLM guide](notebooklm/) |
| [**Consensus**](consensus/) | Evidence-based answers to a research question, with a yes/no style meter | [Consensus guide](consensus/) |
| [**Elicit**](elicit/) | Finding papers and extracting details into an evidence table | [Elicit guide](elicit/) |
| [**Rayyan**](rayyan/) | Screening references for systematic and scoping reviews | [Rayyan guide](rayyan/) |
| [**Julius AI**](julius-ai/) | Analyzing datasets with plain-language requests (stats and charts) | [Julius AI guide](julius-ai/) |
| [**Semantic Scholar**](semantic-scholar/) | Free paper search with TLDR summaries and citation context | [Semantic Scholar guide](semantic-scholar/) |

#### Other tools worth knowing

| Tool | Category | What it does |
|---|---|---|
| [Google Scholar](https://scholar.google.com) | Discovery | Free search across most scholarly literature, with citation counts |
| [Connected Papers](https://www.connectedpapers.com) | Mapping | Visual map of papers related to one you already have |
| [ResearchRabbit](https://www.researchrabbit.ai) | Mapping | Builds collections and suggests related papers and authors |
| [Scite](https://scite.ai) | Verification | Shows whether later papers support or contradict a paper |
| [Zotero](https://www.zotero.org) | Reference manager | Free tool to save papers, notes and citations |
| [Mendeley](https://www.mendeley.com) | Reference manager | Library, PDF annotation and citation tools |
| [ChatPDF](https://www.chatpdf.com) | Chat with PDF | Simple chat with a single uploaded PDF |

### How the tools fit together

| Stage | What you need | Example tools |
|---|---|---|
| 1. Discover | Find relevant papers | Google Scholar, [Semantic Scholar](semantic-scholar/), [Consensus](consensus/), [Elicit](elicit/), [SciSpace](scispace/) |
| 2. Screen | Decide which papers to include (systematic reviews) | [Rayyan](rayyan/) |
| 3. Map | See how papers connect | Connected Papers, ResearchRabbit |
| 4. Read | Understand each paper | [SciSpace](scispace/), ChatPDF |
| 5. Extract | Pull details from many papers into a table | [Elicit](elicit/) |
| 6. Synthesize | Compare and combine many papers | [NotebookLM](notebooklm/) |
| 7. Analyze data | Re-analyze or chart datasets from papers | [Julius AI](julius-ai/) |
| 8. Verify | Check claims and citations | Scite, the original PDF |
| 9. Organize and cite | Store papers, build the bibliography | Zotero, Mendeley |

**Suggested starter workflow (literature review):** find papers in Semantic Scholar or Consensus, extract details in Elicit, read key papers in SciSpace, upload the shortlist to NotebookLM to compare them, then confirm every quote and number in the original PDF.

**Systematic review workflow:** search databases, import references into Rayyan to screen, then use Elicit or SciSpace to extract data from the included papers.

### Plans at a glance

Every tool below has a free plan with limits. Details and current limits are in each guide.

| Tool | Free plan | First paid step (approx., USD) |
|---|---|---|
| [SciSpace](scispace/) | Yes, small credit allowance | Premium, about $12 to $20 per month |
| [NotebookLM](notebooklm/) | Yes, 50 sources per notebook | Google AI plan, from about $5 to $20 per month |
| [Consensus](consensus/) | Yes, monthly caps on AI features | Pro, about $12 to $20 per month |
| [Elicit](elicit/) | Yes, limited reports and columns | Pro, about $49 per user per month |
| [Rayyan](rayyan/) | Yes, 3 active reviews, 2 reviewers | Essential, about $4.99 per seat per month |
| [Julius AI](julius-ai/) | Yes, very small | Plus, about $20 per month |
| [Semantic Scholar](semantic-scholar/) | Fully free | None |

Prices were checked in Dec 2026 and change often. Confirm on each official site.

### Good practice

- Treat AI output as a study aid, not a source. Cite the original paper.
- Verify numbers, equations and quotations against the PDF.
- Check your institution's or journal's policy on AI use.
- Avoid uploading confidential or unpublished manuscripts unless you have checked the tool's privacy terms.

### Paper reading log template

| # | Title | Authors / Year | Question | Method | Key result | Limitation | Relevant to my work? |
|---|---|---|---|---|---|---|---|
| 1 | | | | | | | |
| 2 | | | | | | | |
