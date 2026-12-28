---
layout: "workshop"
title: "Running AI on Your Own Computer"
header-title: "Running AI on Your Own Computer"
seo-title: "Local AI Workshop at UNM | AI Workbench"
related: ["transcribing-handwritten-documents", "understanding-agentic-ai"]
summary: "Try a chatbot, search your Zotero notes and transcribe audio on your computer. See what your hardware can handle and where a smaller model struggles."
preparation: "Use a laptop with room for a model download. Start with public material. The audio exercise includes terminal commands, and you can try the chatbot on its own."
date: 2026-12-02
time: "12:00–12:50"
location: History Commons (MVH 1104)
kicker: Session 7 · December 2, 2026
# Draft summary and points; confirm with the presenter. Before the session is
# announced, also add flyer, note (what to bring) and header-subtitle (the
# session's thesis). See SESSION-STYLE.md.
points:
  - title: "Run a model on your laptop"
    text: "Choose a model that fits your computer, install it with Ollama, and use it with no internet connection."
  - title: "Keep your data on your device"
    text: "Learn when a local model is the right choice for unpublished research, student work, and IRB-protected material."
  - title: "Compare local and cloud models"
    text: "Give a local model and a frontier model the same task to see what you gain in privacy and lose in quality."
presenter: Jonathan Seyfried
materials:
  - /tutorials/local-ai/
  - /tutorials/run-a-local-chatbot/
  - /tutorials/query-a-zotero-library/
  - /tutorials/transcribe-audio-with-whisperx/
slides: /tutorials/local-ai/slides/
---

What can you still do with AI when you turn off Wi-Fi? Once you’ve downloaded a model, disconnecting is a useful way to see which parts of your work actually happen on your computer.
{: .lead}

## Three ways to work locally

Start a conversation in LM Studio, ask a question about your Zotero reading notes, or turn a short recording into a transcript with WhisperX. Each task gives you something familiar to check. Did the model find the passage you remembered? Did it recognize a local place name in the recording?

## Would it work for your project?

If you work with interviews or unpublished research, you’ll want to know where files go. We’ll consider how to check that a tool works offline, how long the job takes and how much correction it needs. Check your project’s permissions before using sensitive material.
