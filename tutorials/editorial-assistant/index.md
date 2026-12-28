---
title: Get Useful AI Feedback on a Draft
presenter: Fred Gibbs
layout: tutorial
tutorial_order: 1
seo-title: "How to Get Useful AI Feedback on Your Writing | AI Workbench"
available: 2026-09-23
summary: "Ask for evidence-based feedback, compare two audiences, apply a style guide and audit a CV before making changes."
thumbnail: "/assets/images/amman-typefounder-1568.jpg"
card:
  takeaway: "Ask for comments you can check against your own draft."
  steps:
    - "Compare what two readers notice in the same paragraph."
    - "Apply a style guide and audit a CV before making edits."
  setup: "Practice texts and a sample CV are provided."
header-image: "/assets/images/amman-typefounder-1568.jpg"
header-tier: section
header-filter: etching
header-flip: true
header-title: Get Useful AI Feedback on a Draft
start_label: Start with one paragraph
header-subtitle: "Use AI as a reader whose comments you can check against your own text. Tell it your editorial rules, then decide which comments are worth acting on."
header-caption: "Jost Amman, <i>Der Schrifftgiesser</i> (the typefounder), from <i>Eygentliche Beschreibung aller Stände auff Erden</i>, Frankfurt, 1568. Shown mirrored. Public domain, via Wikimedia Commons."
tags:
  - editing
  - prompting
  - getting started
workshop_mode: true
---

{% include nav/scrollspy-toc.html %}

What happens if an editor changes “students should disclose” to “students must disclose”? We’ll ask AI to read a syllabus from two perspectives, turn a correction into a style rule, and see which changes to a report and a CV we’d be willing to let an editor make.
{: .lead}

## 1. Getting set up
{: .step #introduction}

Open a chat tool and keep the [sample syllabus policy]({{ '/assets/editorial-assistant/data/syllabus-policy.txt' | relative_url }}) handy, or choose a short text you have permission to share. For the CV and document exercises, use a chat that accepts Word files. You’ll need Word to check the CV’s table structure.

[Download the practice texts and files as one ZIP]({{ '/assets/editorial-assistant/editorial-assistant-data.zip' | relative_url }}).
{: .rule}

<details class="more" markdown="1">
<summary>Files used in the exercises</summary>

| Step | Files |
|---|---|
| 2–5 | [Sample syllabus policy]({{ '/assets/editorial-assistant/data/syllabus-policy.txt' | relative_url }}) |
| 6 | [Community archive report]({{ '/assets/editorial-assistant/data/archive-report.txt' | relative_url }}) and [its style guide]({{ '/assets/editorial-assistant/data/archive-style-guide.txt' | relative_url }}) |
| 7 | [Fictional Alexandra Ruiz CV in Word]({{ '/assets/documents/alexandra-ruiz-cv-workshop.docx' | relative_url }}) |
| 8 | Your own draft or the [sample Machiavelli study guide]({{ '/assets/editorial-assistant/data/machiavelli-study-guide.docx' | relative_url }}) |

</details>

## 2. See what a general editing request changes
{: .step #step-1}

Read the policy yourself and mark one phrase whose meaning matters. Then give the same paragraph to the AI with this request.

{% include prompt.html id="baseline" %}

Compare the original and the rewrite at the phrase you marked. What changed about what a student must do? A sentence can sound clearer and still create a new obligation. [Read the recorded first pass]({{ '/tutorials/editorial-assistant/extended-exercises.html#demo-policy-baseline' | relative_url }}).

## 3. Ask for feedback you can verify
{: .step #step-2}

Start a new chat with the original paragraph. Ask about one issue, such as when students must disclose AI use.

{% include prompt.html id="policy-reader-brief" %}

Check one comment. Find the exact words it quotes and decide whether they support the criticism. If the connection is unclear, use this follow-up.

{% include prompt.html id="quote-it" %}

In the [recorded follow-up]({{ '/tutorials/editorial-assistant/extended-exercises.html#demo-policy-quoted' | relative_url }}), the model admitted that a claim about how students learn was general teaching advice. For a real omission, ask which goal or requirement makes the missing instruction matter.

## 4. Read as two different people
{: .step #step-3}

Feedback depends on who has to use the text. Give the original policy to each reader in a fresh chat so the first reply doesn’t steer the second.

{% include prompt.html id="role-confused-student" %}

{% include prompt.html id="role-outsider" %}

Write down one concern from each reply and the line it refers to. Does the student need an example of what to disclose? Would the reader from another discipline understand what counts as substantial use? Decide which change would help the actual audience.

Try the same comparison on a research draft. Ask a skeptical peer reviewer to quote one claim that needs evidence. Ask a grant panelist outside your field to quote one line where the stakes are unclear. Check both comments against the original wording.

For an account of trying four readers on a draft article, see [Asking AI to Criticize a Draft]({{ '/research/specialist-reviewers.html' | relative_url }}).

[Compare the recorded student and outsider readings]({{ '/tutorials/editorial-assistant/extended-exercises.html#compare-the-readings' | relative_url }}).

## 5. Turn a correction into a rule
{: .step #step-4}

Choose a correction you made and write it as an instruction someone could check against the text. Organize your guide under three headings:

- **Allowed changes** — Remove a repeated phrase when both occurrences make the same point.
- **Protected choices** — Keep qualifications such as “may” and “in this case” where they limit a claim.
- **Ask first** — Flag any edit that changes what a reader must do or what the evidence supports.

These are sample rules. Test one on a passage where it should apply and one where it should leave the prose alone. Revise the rule if it catches both.

[See how the workshop turned corrections into rules]({{ '/tutorials/editorial-assistant/extended-exercises.html#start-from-your-corrections' | relative_url }}).

## 6. Use a style guide to edit a report
{: .step #step-5}

Read the [sample archive report]({{ '/assets/editorial-assistant/data/archive-report.txt' | relative_url }}) and [its style guide]({{ '/assets/editorial-assistant/data/archive-style-guide.txt' | relative_url }}). Paste both into a fresh chat or attach the files. If you attach the guide, ask the model to quote a rule before you rely on its review.

{% include prompt.html id="archive-style-review" %}

Find the quoted passage and rule for one finding. Shortening “the implementation of a common description template” can make the sentence easier to read. Changing “retain control” to “a real say” changes the claim. Apply one wording fix and put a question beside any change that needs the author’s decision.

For a guide used across a collection, see [the Campus History example]({{ '/examples/campus-history-style-guide/' | relative_url }}). It includes a pair of rules that conflict about a title field. If two rules conflict, ask which applies before making the edit.

## 7. Audit a CV before editing it
{: .step #cv-audit}

[Download the fictional Alexandra Ruiz CV]({{ '/assets/documents/alexandra-ruiz-cv-workshop.docx' | relative_url }}). Read the first page yourself, then attach the Word file to a fresh chat.

{% include prompt.html id="editorial-cv-audit-brief" %}

Check three kinds of finding:

- **Formatting.** One date range uses a hyphen where comparable entries use en dashes. Confirm the dates before standardizing the punctuation.
- **Word structure.** Older talks sit inside a borderless table. Inspect the structure in Word. Extracted text alone can’t establish borders, styles, or layout.
- **Author decision.** One article appears as both “Forthcoming” and “Article in preparation.” Ask the author to confirm its status.

[See the full CV audit and its recorded replies]({{ '/examples/cv-audit/' | relative_url }}).

## 8. Keep a reviewable record of edits
{: .step #step-6}

Keep the draft and the guide as files you control. Before accepting a revision, ask for a change list with the original wording, the proposal, and the reason. If your tool can add Word comments, open the returned copy and check the comments beside their passages. Look up any citation a comment introduces.

{% include prompt.html id="no-silent-edits" %}

[Download the sample with Word comments]({{ '/assets/editorial-assistant/data/machiavelli-study-guide-with-comments.docx' | relative_url }}) or [read the recorded comments as text]({{ '/tutorials/editorial-assistant/extended-exercises.html#demo-machiavelli-comments' | relative_url }}).

## What to carry into your next draft
{: .step #takeaways}

Give the model a reader and a task. Ask it to quote the evidence. Keep rules that you can test. Make the decisions about meaning and facts yourself.

[Browse the extended workshop exercises, prompts and recorded replies]({{ '/tutorials/editorial-assistant/extended-exercises.html' | relative_url }}).

{% include tutorials/earlier-bookmarks.html %}
