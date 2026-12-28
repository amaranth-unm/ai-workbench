{% comment %}
  Shared exercise body for the full guide and standalone tutorial. No parameters.
  Usage: {% include tutorials/run-a-local-chatbot.md %}
{% endcomment %}
<div class="rule" markdown="1">
**LM Studio is an app that manages models that you download.**
</div>

[LM Studio](https://lmstudio.ai/) offers the most beginner-friendly place to start with local AI. The LM Studio app is not open source, but the models it runs are open. The landing page for LM Studio pushes their agentic product, named Bionic, but you can skip that and download LM Studio without Bionic by scrolling further on the [download page](https://lmstudio.ai/download). 

Most instructions for local AI involve terminal commands, Python environments and file formats you've never heard of. LM Studio skips all of that. It's a desktop app for downloading and running large language models on your own computer, and it works with models like gpt-oss, Llama, Qwen, Mistral, and DeepSeek R1 without sending data to a cloud service. You don't have to go looking for model files, because you can find and download models inside the app, using Hugging Face as the source. 

Once a model is loaded, you talk to it in a familiar chat window. You can also attach files to your messages and ask questions about them, which matters when the files are unpublished drafts, interview transcripts or anything else you'd rather not upload to a company's server. 

{% include images/figure-workshop.html
  image-width="100%"
  caption="A screenshot of LM Studio transcribing a photo of handwritten notes."
  alt-text="A screenshot of LM Studio transcribing a photo of handwritten notes from sometimes challenging handwriting."
  image-path="/tutorials/local-ai/images/lm-studio-transcribe-seminar-notes.png"
%}

After you've downloaded a model, LM Studio can work without an internet connection. LM Studio was always free for personal use, and starting in July 2025 it became free to use both at home and at work, so you can try it on work projects without a licensing conversation. It runs on most machines you're likely to own: Apple Silicon Macs, x64 or ARM64 Windows PCs, and x64 Linux PCs. 

We have two recommendations for the controls for a model in LM Studio's model library (click on the gear icon):
- In the **System Prompt**, write standing instructions the model reads before every conversation. For example: "You are an assistant to an academic historian. Preserve original spellings. Never invent citations. If unsure, say so." 
- In the settings section, adjust **Temperature**: The temperature is a dial from 0 to about 1.5 controlling randomness. Low (0–0.3) gives consistent, literal output — right for translation, extraction, and summarizing. Higher (0.7–1.0) gives variety and invention — right for brainstorming. For scholarly work, keep it low.

When you're ready to go beyond chatting, LM Studio has an agentic app and also has  {% include typography/define.html term="MCP" definition="MCP stands for Model Context Protocol. When you enable MCP, the AI model can be connected to other tools and apps, such as a local database or even something as simple as a calculator." %} capability.


<div class="keypoint" markdown="1">
LM Studio provides an easy-to-use way to experiment with generative AI chatbots without any data center interactions.
</div>
