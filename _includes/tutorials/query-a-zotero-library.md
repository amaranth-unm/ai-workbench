{% comment %}
  Shared exercise body for the full guide and standalone tutorial. No parameters.
  Usage: {% include tutorials/query-a-zotero-library.md %}
{% endcomment %}
The [Zotero Chat](https://github.com/tdbowman/zotero-chat) app works through  {% include typography/define.html term="RAG" definition="RAG stands for retrieval-augmented generation, which means that it constrains the LLM to answer from a specific data set." %}. In this case, the RAG data set is the PDFs and annotations in your Zotero library. 

The installation instructions include the downloading of a specific, recommended local LLM (Google's gemma4:e4b-it-q4_K_M) and supporting applications and scripts.

Zotero Chat lets you ask your Zotero library a question in plain language, and the answer comes only from your own sources. It searches the full text of your PDFs and saved web pages, plus your notes, highlights and comments. You can search all of My Library, one group library, or a single collection. The answer cites every claim by author, year and page, and each citation has a link that opens the PDF at that page or shows the item in Zotero, so you can check the original yourself. The app is told to use only the passages it finds, and to point out where your sources disagree. If your library doesn't cover the question, it says so instead of filling the gap with an invented source. Everything runs on your own computer. The language model runs through Ollama and the search indexes are stored on your disk, so your library, your private notes and your copyrighted PDFs never go to a cloud service. You can follow up with "What method did they use?" or "Which of these are critical of it?" and it keeps track of what you were asking about. When you add new items, only those get re-indexed. In short, it turns your library from a filing cabinet into something you can ask questions of.


However, there are some limits. Zotero Chat can't answer questions that need the whole library at once, like "list every paper by Smith." Scanned PDFs without a text layer only contribute their catalog details. Answers are only as careful as the local model. Even with a M4 chip on a Mac, the big first build takes a while: about 50 minutes for roughly 1,600 PDFs. For a Windows laptop with 8GB of RAM, a library of about 20 PDFs took about an hour to build.

{% include images/figure-workshop.html
  image-width="100%"
  caption="A screenshot of Zotero Chat running, showing the limitations of local LLM thinking."
  alt-text="A browser window with a prompt and reply from Zotero Chat that requires a rephrase of the prompt."
  image-path="/tutorials/local-ai/images/zotero-chat-1.png"
%}

To install Zotero Chat, follow the instructions on its [README document](https://github.com/tdbowman/zotero-chat/blob/main/README.md).

<div class="keypoint" markdown="1">
Zotero Chat helps you remember connections, and make new ones, among the sources and notes in your Zotero library.
</div>
