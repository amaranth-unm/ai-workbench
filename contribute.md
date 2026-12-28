---
layout: sketchbook
title: Collaborate on an AI Workbench Example
description: "Work with Amaranth to document a research task you tried with AI."
scrollspy: true
---

# Collaborate on an AI Workbench Example
{: #contribute-a-research-experiment}

Was there a point when you put the answer next to the original and decided you could use it? Or that you’d be better off doing the job yourself? We’d be interested in either account. A short email is plenty to get us started.
{: .lede}

{% include typography/section-accent.html %}

## What we publish
{: #what-the-status-labels-mean}

We publish research examples we’ve tried at Amaranth, sometimes with a guest collaborator. We’d like a reader to see the source, what you asked the tool to do, what came back, and how you checked it, all on the same page. An example can end with a question you haven’t resolved.

Most of the examples so far come from history. We’d particularly like to hear from colleagues in other departments at UNM.

Choose tags that describe the task or subject, such as *transcription*, *citations*, or *mapping*. If timing matters to the example, explain in the write-up what you measured.

## Email a draft

[Send a few paragraphs to amaranth@unm.edu](mailto:amaranth@unm.edu). It helps to include as much of the following as you have.

- the task, source material, and research context
- the tool, prompts, and steps you tried
- an example of the output, with permission to share it
- what you checked, corrected, or could not resolve
- time and cost, if known, including preparation and checking.

We’ll work on the draft with you and check the wording and credit with you before publication. If you’d like us to handle the formatting, you’re done. The next two sections are for people who’d like to edit the site files themselves.

## Write in Markdown

In the AI Workbench repository, copy `research/_sketch-template.md` to a new filename in `research/`, such as `my-workflow.md`. Rename the copy without the leading underscore so it appears in your local preview, then follow the template’s comments. Preserve the existing front-matter fields and use the typography and figure includes for prompts, callouts, and images.

Put images in `research/images/` and supporting PDFs in `research/pdfs/`. Use relative paths such as `images/my-source.jpg`. Add your name and department to `author`, the tool requirements to `tools`, a summary, and concrete results and limitations.

## Check and submit

Run `bundle exec jekyll serve --port 4004` from the AI Workbench folder, then open `http://localhost:4004/ai-workbench/`. Check your experiment, its card, images, downloads, and tags. Send your draft to Amaranth for editorial review.

## License

Your experiment is published under your name and licensed [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Others may share and adapt it for noncommercial purposes with credit and the same license. Images and source documents retain their own licenses.

For classroom activities and assignments, contribute to [AI Sketchbook](https://amaranth.unm.edu/ai-sketchbook/contribute.html).
