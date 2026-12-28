---
title: Build a Literature Review with an AI Agent
presenter: Fred Gibbs
layout: tutorial
tutorial_order: 4
seo-title: "How to Build a Literature Review with an AI Agent | AI Workbench"
available: 2026-11-05
summary: "Build a small literature review with an AI agent, one step at a time, so that what it produces takes less time to check."
thumbnail: "/assets/images/ramelli-bookwheel-1588.jpg"
card:
  image: "/assets/images/workflows/literature-source-check.png"
  takeaway: "Build a short literature review whose claims you can trace to specific pages."
  steps:
    - "Check one note against each article before writing a synthesis."
    - "Add readings and see which claims need to change."
  setup: "Use an agent that can edit files, or practice with the finished folder."
header-image: "/assets/images/ramelli-bookwheel-1588.jpg"
header-tier: section
header-filter: etching
header-position: center 30%
header-flip: true
header-opacity: 0.18
header-title: Build a Literature Review with an AI Agent
header-subtitle: "An AI can write a literature review in a minute, and checking it can take hours. Use an agent to build the review in steps whose results are each quick to check."
header-caption: "Agostino Ramelli, the book wheel, from <i>Le diverse et artificiose machine</i>, Paris, 1588, plate 188. Shown mirrored. Public domain, via Wikimedia Commons."
tags: [agents, research, literature review]
workshop_mode: true
start_label: Start the exercises
---

{% include nav/scrollspy-toc.html %}

The word *only* in a literature review can create an extraordinary amount of work. How many articles would you have to check to say only one author made a particular argument? We’ll put together a short review in stages so you can follow a claim like this back to the page it came from.
{: .lead}

## What an agent does in this exercise
{: #what-agentic-means}

The agent reads instructions, searches, writes notes and resumes from files in the folder. Give it one bounded stage at a time. Open the result before telling it to move on.

## 1. Getting set up
{: .step #introduction}

[Download and unzip the starting folder]({{ '/assets/agentic-ai/lit-review-starting-folder.zip' | relative_url }}) for the brief and instructions. Open it in an agent that can read and write files, and keep a text editor open beside it. Add source PDFs you have access to or open them from the links in `sources.md`. To work through the recorded output instead, [download the finished folder]({{ '/assets/agentic-ai/lit-review-finished.zip' | relative_url }}).

## 2. Try the quick version
{: .step #verification-tax}

Ask an ordinary chat for a review using the baseline question. Mark one claim and try tracing it from the paragraph to a precise passage. Keep track of which sources and page locations you had to find yourself. Compare the work of checking it with [checking a reading note](#step-2) and [building a synthesis](#step-3) below.

{% include prompt.html id="agentic-baseline" %}

For an account of a single request like this one, see [Initiate Research with an Annotated Bibliography]({{ '/research/annotated-bib.html' | relative_url }}).

## 3. Set a limit and collect readings
{: .step #step-1}

Edit `brief.md` to state your question, which sources count and when to stop. Collect four articles and start by checking the first two. Have the agent save accessible PDFs and give each one a stable ID in `sources.md`. Use the same IDs in filenames, notes and citations.

{% include prompt.html id="agentic-brief" %}
{% include prompt.html id="agentic-search" %}

Open the first two source files. Check that each PDF matches its citation and that the register reports what the agent could actually access.

## 4. Check one note against each PDF
{: .step #step-2}

Edit `instructions/reading.md` to require a statement of the argument, a passage with a page reference, and one thing you still need to investigate. Have the agent write separate notes on the first two readings.

{% include prompt.html id="agentic-reading" %}
{% include prompt.html id="agentic-read-two" %}

Check one consequential claim in each note against the PDF. Can you locate the excerpt and see whether the note preserves the author's qualifications?

## 5. Build a provisional synthesis
{: .step #step-3}

Use `instructions/synthesis.md` to tell the agent how to join the notes. Ask it to identify convergences and differences, keep source and page references, and assign a stable ID to each point so later edits can be tracked.

{% include prompt.html id="agentic-synthesis" %}
{% include prompt.html id="agentic-synthesize" %}

Pick one comparison and open both passages. Revise it now if one source has been stretched to fit the other.

## 6. Add the next readings and compare versions
{: .step #step-4}

Have the agent read and add notes on the remaining two articles under the same rules. Keep a copy of the previous synthesis and have it log what each new reading changed.

{% include prompt.html id="agentic-continue" %}

Follow one log entry from its source note to the old and new synthesis. Decide whether that difference is warranted or whether it should remain an open question. [Read the recorded note, log and synthesis changes](extended-exercises.html#step-4).

## 7. Run an independent check
{: .step #step-5}

Give a new session the checker instructions and the folder. Have it report findings with the point ID, wording and passage location. Start with one finding you can resolve by opening the PDF.

{% include prompt.html id="agentic-checker" %}
{% include prompt.html id="agentic-check" %}

In the recorded review, point P04 said only S01 brought the humanities into AI through ethics. The checker pointed to S03, page 17, which also discusses ethics. The point ID and page reference let a reader check that specific disagreement and find where the claim changed in the synthesis log. [Read the recorded finding](extended-exercises.html#demo-agentic-checks-file).

Record what you accept or leave open before asking for revisions. The [Audit Trails tutorial]({{ '/tutorials/audit-trails-for-ai-agents/' | relative_url }}) goes further into recording decisions and checking recommendations.

## 8. Resume from files
{: .step #step-6}

Save the agreed sequence in `CLAUDE.md` or the instructions file used by your tool. Write what is complete and what remains in `progress.md`. Start a new session in the folder and ask it to reconstruct the next action from the files.

{% include prompt.html id="agentic-workflow" %}
{% include prompt.html id="agentic-resume" %}

Compare the new session’s account with what you actually did. Fix one gap in the instructions or progress record. [Inspect the recorded handoff and folder layout](extended-exercises.html#step-6).

## Takeaways
{: .step #takeaways}

Judge the workflow by how easily you can find the evidence behind a claim, check a revision and resume the project. The [extended exercises](extended-exercises.html) preserve the full runs and replies from each stage.

{% include tutorials/earlier-bookmarks.html %}
