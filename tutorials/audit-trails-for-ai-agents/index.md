---
title: Keep an Audit Trail for AI-Assisted Research
presenter: Fred Gibbs
layout: tutorial
tutorial_order: 3
seo-title: "How to Keep an Audit Trail for AI-Assisted Research | AI Workbench"
available: 2026-10-21
summary: "Read into a topic with an AI agent, map the articles’ ideas and relationships, and keep a record of what you checked and chose to read next."
thumbnail: "/assets/images/woudanus-leiden-library-1610.jpg"
card:
  takeaway: "Make a reading plan you can pick up again and explain to someone else."
  steps:
    - "Keep the sources and notes behind your reading choices."
    - "Test whether a fresh chat can trace a claim back to its page."
  setup: "Sample articles, notes, and logs are provided."
header-image: "/assets/images/woudanus-leiden-library-1610.jpg"
header-tier: section
header-filter: etching
header-position: center center
header-opacity: 0.18
header-title: Keep an Audit Trail for AI-Assisted Research
header-subtitle: "An agent can help you find your way into a body of writing. Keep the articles, interpretations and reading choices together so you can check and revise the map."
header-caption: "Willem Swanenburgh after Woudanus, the Leiden University Library, 1610. Leiden University Library, public domain, via Wikimedia Commons."
tags: [research, agents, audit trails]
workshop_mode: true
start_label: Start the exercises
---

{% include nav/scrollspy-toc.html %}

You come back to your notes a month later and find a terrific article you’d forgotten about. Why did it make the reading list? Did the AI have the whole article or only the abstract? We’ll keep a record of the search, the passages behind each claim, and our reasons for following up.
{: .lead}

## 1. Getting set up
{: .step #introduction}

Open a chat that can search the web and read PDFs. Make a folder to hold your readings, notes, and saved replies. [Download the sample PDFs, notes and logs]({{ '/assets/audit-trails/audit-trails-data.zip' | relative_url }}) if you want to use the same files as the recorded run.

## 2. Save a first-pass overview
{: .step #step-1}

Use the sample question, **How do arts and humanities perspectives help us think about AI?**, or substitute your own. If you’re using a browser chat that can’t save files on your computer, send this first so it gives you files you can copy.

{% include prompt.html id="audit-setup-files" %}

Save the complete reply to the request below, including citations, as `baseline.md`. Mark one claim that looks worth following and what you would need to check it.

{% include prompt.html id="audit-baseline" %}

In the [recorded overview](extended-exercises.html#demo-audit-baseline-run), all three sources came from a single essay series. Check whether your assistant tells you where it searched and how much of the sources it read.

## 3. Search within limits and keep a source register
{: .step #step-2}

Choose one interest within your question, such as historical framing or creative practice. Ask for three works you can read in full. Verify each citation and access status yourself. Save the stable source IDs, searches, links and access limits in `sources.md`. Save available PDFs with those IDs in their filenames.

{% include prompt.html id="audit-retrieve" %}

If a source is blocked, record the failure. Work with the PDFs you have or use the [backup reading list](extended-exercises.html#step-2). The [recorded search](extended-exercises.html#demo-audit-retrieve-run) yielded three leads and the workshop proceeded with two saved PDFs. Later notes must reflect that difference.

## 4. Write and test your reading instructions
{: .step #step-3}

Save the protocol as `reading-protocol.md`. Change one rule to suit your research. For example, require a distinction between an author's argument and the position they are quoting. Attach the edited protocol and one PDF you can share.

{% include prompt.html id="audit-reading-protocol" %}
{% include prompt.html id="audit-read" %}

Save the result as `notes.md`. Open a passage the note cites and compare it with the note. Check printed versus PDF page numbers. Repeat for each PDF, recording any source the tool could only read in part.

## 5. Make a reading queue and save how you got there
{: .step #step-4}

Ask for a synthesis, a list of connections and a twenty-minute reading queue. Pick one proposed connection. Does one author actually cite or respond to the other, or did the assistant notice a shared theme? Find the passage attached to each side of the comparison.

{% include prompt.html id="audit-synthesize" %}
{% include prompt.html id="audit-run-record" %}

Save `synthesis.md`, `idea-map.md`, `reading-queue.md` and `prompts.md`. Check the run record against the chat before you leave it. A colleague should be able to follow a reading recommendation back to its source and see what remains unverified.

## 6. Test the trail in a fresh chat
{: .step #step-5}

Open a new chat, send the file-saving instruction again and give it the PDFs, source register, notes and draft files. Ask it to check specific claims against the articles. Save its findings and follow one correction back to the page yourself.

{% include prompt.html id="audit-check" %}

Try this against the sample trail. The first draft said two articles criticized histories written by AI practitioners. The checker flagged the claim. Open S01 at page 5 and decide whether listing those histories amounts to criticizing them. [See the recorded check](extended-exercises.html#demo-audit-check-run).

## 7. Record your decisions and revise
{: .step #step-6}

For each consequential finding, choose to accept, revise, reject or leave it unresolved. Write why and mark which passages you read yourself. Ask for changes based on your decisions, then verify the new wording against the decision log.

{% include prompt.html id="audit-revise" %}

Save `decisions.md`, the revised files and a new entry in `prompts.md`. In the [recorded revision](extended-exercises.html#demo-audit-revise-run), the researcher narrowed the claim about practitioner histories and kept a connection about art as method open pending another reading. Make your final queue explicit about what you still need to read.

## 8. Inspect an agent’s version of the trail
{: .step #step-7}

Open `data/recorded-sprint/` from the download. Compare one entry in `prompts.md` with the file it names. Then use `checks.md` and a PDF to verify a specific claim. The agent's record helps you see what it opened and wrote. You still have to decide whether the source supports the claim.

{% include prompt.html id="audit-agent-sprint" %}

[See the full agent run, folder layout and Zotero and Obsidian examples](extended-exercises.html#step-7). For building a review file by file with an agent, see the [literature review tutorial]({{ '/tutorials/understanding-agentic-ai/' | relative_url }}).

## Takeaways
{: .step #takeaways}

Keep the notes and passages, the run record and your decisions together. Next time you reopen the project, start by checking one unresolved claim or following the first item in your queue. The [extended exercises](extended-exercises.html) preserve the complete worked trail.

{% include tutorials/earlier-bookmarks.html %}
