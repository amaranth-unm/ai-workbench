---
title: Transcribe Handwritten Documents with AI
presenter: Jonathan Seyfried
layout: tutorial
tutorial_order: 2
seo-title: "How to Transcribe Handwritten Documents with AI | AI Workbench"
available: 2026-10-14
summary: "Transcribe one handwritten page, compare the output with the image, and test the method before scaling up."
thumbnail: "/assets/images/weigel-scribe-1698.jpg"
card:
  image: "/research/images/apr-11-aca-cr-r2053-f4r-violant-img10.jpg"
  takeaway: "Start with one page and decide whether the result is good enough to search or quote."
  steps:
    - "Compare two readings of a doubtful line."
    - "Test a few pages before transcribing a whole collection."
  setup: "Use the linked sample or a scan you can share."
header-image: "/assets/images/weigel-scribe-1698.jpg"
header-tier: section
header-filter: etching
header-position: center right
header-title: Transcribe Handwritten Documents with AI
start_label: Start with one page
header-subtitle: "Start with one page. Compare each doubtful reading with the original before deciding whether the transcription is ready to quote or search."
header-caption: "Christoph Weigel, <i>Der Schreiber</i>, from <i>Abbildung der Gemein-Nützlichen Haupt-Stände</i>, Regensburg, 1698. National Library of Poland (Polona), public domain."
tags: [transcription, archives, research]
workshop_mode: true
---

{% include nav/scrollspy-toc.html %}

How much of a handwritten page would you have to decipher to know it’s worth reading closely? Try one page, compare the transcription with the image line by line, and mark the places where you’d want a second opinion.
{: .lead}

## 1. Getting set up
{: .step #introduction}

Use a scan you have permission to upload, or save one page from [William Andrew Mauney’s Civil War diary at DigitalNC](https://www.digitalnc.org/blog/civil-war-diary-added-to-digitalnc/). Keep the image open in a separate tab or window. You’ll need access to a transcription tool or a chat that accepts images. Check the collection’s rules and the tool’s terms if you’re using unpublished or restricted material.
{: .practice-anchor #before-you-start}

## 2. Pick a tool for the script and layout
{: .step #step-1}

Start with the language, period, and handwriting. Then look at the scan quality, how the text is arranged, and how many pages you need. For a single page, try a model suited to the hand in [Transkribus](https://www.transkribus.org/) or use a chat tool that can read images. A marginal note, a table, or text written in several directions can change the result even when the words are familiar.

Read two or three lines yourself before you run the tool. Include a line with an abbreviation, name, or number you can check.

## 3. Transcribe and check the page
{: .step #step-2}

### Make a first pass
{: #example-1-drop-an-image-into-transkribus}

Open the page image in your transcription tool. In Transkribus, try a model for the script and inspect the line order. If you use a chat tool, attach the image, tell it the language or approximate date when known, and use this prompt.

{% include prompt.html id="htr-first-pass" %}

Check whether it skipped a line or read a margin as part of the main text. Compare names, dates and numbers with the image. Mark unresolved readings in your own copy.

### Compare a second reading
{: #example-2-gothic-secretarial-hand-with-gemini-and-claude}

If a line is unclear, ask a second tool for an independent reading of the same image. Then give it both drafts and ask where they differ.

{% include prompt.html id="htr-compare-readings" %}

Use the image to decide which reading to keep. Two tools can agree on an error, so check a few lines they agree on too. See [the recorded Gothic secretarial hand examples](https://jonathanseyfried.net/htr-episodes) for a second reading that helped with some passages and left others unresolved.

### Try a harder layout
{: #example-3-a-challenging-classical-japanese-document}

This 1940s silk handkerchief carries writing in several directions. In the workshop example, the model identified characters and left circles in places it could not read. Use the source image and report to see how it represented uncertainty.

{% include images/figure-workshop.html
  image-width="75%"
  caption="Classical Japanese handwriting on a silk handkerchief, 1940s. Image from the workshop."
  alt-text="A silk handkerchief carries handwritten Japanese lines at several angles, so there is no single left-to-right reading order."
  image-path="/tutorials/transcribing-handwritten-documents/slides/images/japanese-santa-fe-signatures.jpg"
%}

[Read the saved chat transcript](claude-fable-5.1-santa-fe-yosegaki-chat-transcript-sept30.pdf) or [open the transcription report](claude-fable-5.1-transcription-notes-santa-fe-yosegaki.pdf).

## 4. Pilot a batch before you scale up
{: .step #step-3}

Choose around ten representative images, including clear and difficult pages. Record each filename and keep the raw and corrected readings separate. Check how much time you spend correcting each page before deciding to run the full batch.

The workshop’s [Archive of the Crown of Aragon examples](https://jonathanseyfried.net/aca-csv-files) show how batch results can go into a CSV. Keep one source reference per row so you can open the image to verify a name, date, or quotation. [See the audit-trail tutorial]({{ '/tutorials/audit-trails-for-ai-agents/' | relative_url }}) for a way to record those checks.

For an account of transcribing whole registers this way, see [Pipelines for Medieval Handwriting Recognition]({{ '/research/atr-paleography.html' | relative_url }}).

## What to take with you
{: .step #takeaways}

A rough transcription can help you locate a passage. Before quoting it, check its wording against the page. Save your corrections and record the readings you still can’t resolve.

## Further reading
{: #step-4}

- For research on difficult scripts and manuscript collections, see [*Medieval Manuscripts and the Computational Humanities*](https://unm.on.worldcat.org/oclc/1590924317).
- For workflows and platforms, see [*Automated Text Recognition: Theory, Platforms, Best-Practices*](https://unm.on.worldcat.org/oclc/1612800957).
- For the workshop’s example of a model-generated reference, see the [October 2026 handwriting tool survey]({{ '/tutorials/transcribing-handwritten-documents/tool-survey-2026.html' | relative_url }}). It retains the original report and prompt as a dated appendix.

{% include tutorials/earlier-bookmarks.html %}
