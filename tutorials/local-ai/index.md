---
title: Working with AI Locally
presenter: Jonathan Seyfried
layout: tutorial
tutorial_order: 7
seo-title: "How to Run AI Locally with LM Studio, Zotero and WhisperX | AI Workbench"
available: 2026-12-02
summary: "Run a model on your own computer. Try a public sample offline, check the answer, and see what you need to know before using your own materials."
thumbnail: "/assets/images/durer-jerome-study-1514.jpg"
card:
  takeaway: "See what you can do with AI on your own computer."
  steps:
    - "Try a chatbot, ask questions of a Zotero collection, or transcribe an interview."
    - "See what each tool takes to set up and how to check its output."
header-image: "/assets/images/durer-jerome-study-1514.jpg"
header-tier: section
header-filter: etching
header-position: center center
header-opacity: 0.18
header-title: Working with AI Locally
header-caption: "Albrecht Dürer, <i>Saint Jerome in His Study</i>, engraving, 1514. Cleveland Museum of Art, CC0, via Wikimedia Commons."
tags: [local models, privacy]
workshop_mode: true
start_label: Start the exercises
---

{% include nav/scrollspy-toc.html %}

Try three research tasks you can run on your own computer. Test the setup with a small, shareable sample and check the result before using project material.
{: .lead}

## 1. Getting set up
{: .step #introduction}

Choose one of the exercises below and follow its software setup. You’ll need an internet connection to download the software and model files. Have a short public document, a small Zotero collection with searchable PDFs, or a short recording ready, depending on the task. See the [workshop’s hardware notes](extended-exercises.html) if you’re unsure what your computer can run.

## 2. Run an offline chatbot
{: .step #step-3}

Load a small model in LM Studio and ask it to extract three dates from a short public text. Turn off network access and repeat the request. Compare the result with the text, including any date it supplied without evidence.

[Set up and test the chatbot]({{ '/tutorials/run-a-local-chatbot/' | relative_url }}).

## 3. Query a small Zotero collection
{: .step #step-2}

Choose two items with readable PDFs or notes. Connect Zotero Chat to the local model, then ask it to compare the two authors on one question and identify which item supports each answer. Open both items and check the comparison yourself.

[Connect Zotero and check a grounded answer]({{ '/tutorials/query-a-zotero-library/' | relative_url }}).

## 4. Transcribe one recording with WhisperX
{: .step #step-1}

Start with a short recording and generate a transcript and timestamped subtitles on your computer. Listen to a passage with a name, an interruption or a long pause and correct the transcript against the recording. Reuse the settings on the rest of the files after that check.

[Set up WhisperX and transcribe a folder]({{ '/tutorials/transcribe-audio-with-whisperx/' | relative_url }}).

## Takeaways
{: .step #takeaways}

Some apps offer both local and hosted models. Repeat a short test with your internet connection off to see whether your chosen setup runs locally. Compare the result against the source. See the [extended workshop exercises](extended-exercises.html) for the original walkthroughs.

{% include tutorials/earlier-bookmarks.html %}
