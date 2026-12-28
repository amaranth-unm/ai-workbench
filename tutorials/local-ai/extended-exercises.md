---
title: Working with AI Locally · Extended Workshop Exercises
presenter: Jonathan Seyfried
layout: tutorial
summary: "Run an AI model on your own computer so you can work with unpublished or sensitive material without sending it to anyone's servers, and see what you give up in exchange."
thumbnail: "/assets/images/durer-jerome-study-1514.jpg"
header-image: "/assets/images/durer-jerome-study-1514.jpg"
header-tier: section
header-filter: etching
header-position: center center
header-opacity: 0.18
header-title: Working with AI Locally
header-caption: "Albrecht Dürer, <i>Saint Jerome in His Study</i>, engraving, 1514. Cleveland Museum of Art, CC0, via Wikimedia Commons."
tags: [local models, privacy]
workshop_mode: true
archived: true
searchable: false
sitemap: false
---


{% include nav/scrollspy-toc.html %}

This archive preserves the original workshop exercises, including the detailed examples and their source material. [Open the current tutorial]({{ '/tutorials/local-ai/' | relative_url }}).


Choose a task and work through it on your own computer. Each exercise can stand on its own.
{: .lead}

<div class="rule" markdown="1">
**Local AI is not as powerful as most cloud models but it gives you data sovereignty.**
</div>

## Introduction
{: .step #introduction}

### Defining Local AI

Local AI refers to generative AI model (often an LLM, but not always) that runs entirely on your own computer--with no account, no subscription, and no data leaving your machine. 

Conventionally, when you type a question into [ChatGPT](https://chatgpt.com), [Claude](https://claude.ai), or [Gemini](https://gemini.google.com), your text travels to a company's data center, a very large model answers, and the reply travels back. With local AI, a smaller (but still capable) model lives on your own hard drive and does the same work using your own processor and memory. You can turn off the Wi-Fi and it keeps working.

This is possible because, since 2023, companies and research groups have released {% include typography/define.html term="open-weight models" definition="Weights are the specific instructions given to steer language models pattern matching processes. Open-weight means that these instructions are not hidden and are reproducible." %} — Meta's [Llama](https://www.llama.com), Google's [Gemma](https://ai.google.dev/gemma), Alibaba's [Qwen](https://qwenlm.github.io), [Mistral](https://mistral.ai), Microsoft's [Phi](https://azure.microsoft.com/en-us/products/phi), [DeepSeek](https://www.deepseek.com), and OpenAI's [gpt-oss](https://openai.com/open-models/) — that anyone can download for free from hubs like [Hugging Face](https://huggingface.co). An [article in WIRED](https://www.wired.com/story/ai-has-so-many-problems-local-ai-might-solve-them-all/) published on the day of the workshop summarizes the history of local AI. If WIRED asks you to subscribe, use the [archived copy](https://web.archive.org/web/20261202142058/https://www.wired.com/story/ai-has-so-many-problems-local-ai-might-solve-them-all/). The [LocalLlama subreddit](https://www.reddit.com/r/LocalLLaMA/) keeps current with all the various developments in local AI.

At the same time, a generation of friendly desktop apps, such as [LM Studio](https://lmstudio.ai) and [Ollama](https://ollama.com), has made running those models as easy as installing a word processor. You no longer need to open a terminal or write a line of code. Open-weight models are a step toward reproducibility, but without [open-source AI](https://opensource.org/ai/open-source-ai-definition) the reproducibility of large language model (LLM) output is still limited.

Other locally-run generative AI applications, such as [WhisperX](https://whisperx.app/), are technically not LLMs. However, this session will end with a use case of WhisperX because it is a transformer with {% include typography/define.html term="an encoding and decoding process" definition="The decoder is basically a small language model that predicts the next word, guided by the audio rather than by a prompt. That's why Whisper can hallucinate fluent text over silence or noise, the same way an LLM fills gaps with plausible guesses. So it's fair to call it a close cousin of an LLM, specialized for one task." %} that operates very similarly to a local LLM. 

### About the Use Cases

This workshop will highlight three use cases for local AI
- **LM Studio as a chatbot.** Avoid data center costs by using a local LLM for basic chatbot functions.
- **Zotero Chat for working with your own reading notes.** Focus a local LLM on the PDFs and annotations from your Zotero library.
- **WhisperX for audio transcription.** Use WhisperX for transcribing confidential or IRB-protected audio.



### Hardware Recommendations

There are a lot of models available for download. Some small local AI models can run on any computer and even on phones. However, a model must fit in your computer's memory (RAM, or video memory on a dedicated graphics card), based on the model's {% include typography/define.html term="context window" definition="The context window is the maximum amount of text it can hold in mind at once (prompt plus document plus answer). Modern open models support 32,000–256,000 tokens on paper, but apps often default to a small window such as 4,000 tokens to save memory, and larger windows need more RAM and run more slowly." %}. An 8 GB laptop can run small models slowly; 16 GB runs the useful mid-sized ones; 32 GB and up runs the models that start to feel like a cloud chatbot. A five-year-old Intel laptop will be painfully slow. Running a model also drains a laptop battery quickly and makes the fan spin.


## 1. LM Studio as Chatbot
{: .step #step-3}

{% include tutorials/run-a-local-chatbot.md %}

## 2. Zotero Chat
{: .step #step-2}

{% include tutorials/query-a-zotero-library.md %}

## 3. WhisperX for Audio Transcription
{: .step #step-1}

{% include tutorials/transcribe-audio-with-whisperx.md %}

## What to take with you
{: .step #takeaways}

<div class="takeaways" markdown="1">
Remember these key points about local AI:

- **Local AI is the only way to ensure data sovereignty.** Even when you use an institutional account, subject to data privacy agreements, you nevertheless make a copy of your data when you upload it to a cloud AI service that uses a data center. You know that you have full data sovereignty when you can run the local model when disconnected from the internet.
- **Local AI avoids data center costs.** Local AI offers you the chance to familiarize yourself with customs of generative AI use without contributing to the most disruptive parts of the generative AI economy.
- **Local AI makes far more mistakes than frontier models.** You have more control over your data using local AI, but the quality of responses suffers from the lower scale. Hallucinations are far more likely with local AI so use local models only in specifically directed ways.
- **Frontier models can help you learn local AI.** At the same time, the most effective way to get started with local AI is to have frontier models, such as Claude, ChatGPT, or Gemini, help you with the initial setup and debugging.
- **Keep checking the news about local AI.** By 2028, there will likely be much more powerful ways to use local AI.

</div>