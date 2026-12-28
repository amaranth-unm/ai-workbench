---
layout: sketchbook
title: Methods for AI-Assisted Research
description: "Practical principles for trustworthy AI use in research at UNM. Set limits, test a method, verify its outputs and document decisions before relying on the results."
---

# How to use AI in research
{: #how-will-you-know-it-worked}

Say you’ve found a letter in a 300-page register by searching a decidedly mediocre transcription. How reliable was the search? You know it found the letter. You have almost no idea how many others you missed. Here’s how we try to find out what we can reasonably claim.
{: .lede}

## Give it a job you can check
{: #start-with-a-question-you-can-answer .method-principle}

Say what you want back and which sources the tool should use. If you’re asking it to transcribe a page, tell it to mark words it’s unsure of and leave gaps where it can’t read the text. For example, here’s how we [asked for feedback on one point in a syllabus]({{ '/tutorials/editorial-assistant/#step-2' | relative_url }}).

Before you upload an unpublished draft, a student’s work, or an interview, check what you’re allowed to share and where the tool processes and stores it. You can try the method on public or sample material while you sort that out. See [Amaranth’s AI ethics guide](https://amaranth.unm.edu/ai/ethics) and the [Local AI tutorial]({{ '/tutorials/local-ai/' | relative_url }}).

## Try a small batch first
{: #test-the-method-before-scaling .method-principle}

Start with material you know well enough to notice what goes wrong. Try a typical page and a difficult one. Keep another page in reserve. It’s surprisingly easy to spend half an hour improving the instructions until they work beautifully on the one page you already know how to read. Try the revised instructions on the page you saved. Here’s how we [compared readings on a handwritten page]({{ '/tutorials/transcribing-handwritten-documents/' | relative_url }}).

Count the time it takes to prepare the material, check the result, and fix what’s wrong. You may find it’s quicker to do the job yourself.
{: #count-the-time-you-spend-checking}

## Check each step before you build on it
{: #break-the-work-into-checkable-steps .method-principle}

If you’re making a chart from a census scan, save the transcribed table and check the numbers first. In our [census example]({{ '/research/census-dashboard.html' | relative_url }}), subtracting one printed count from another gave us a second way to check the figures. Use a calculation or a simple script when the rule is fixed.

Before you use a quotation, citation, or figure that matters to your argument, go back to the original and look at it in context.
{: #check-a-quotation}

In our [literature review example]({{ '/tutorials/understanding-agentic-ai/#step-5' | relative_url }}), a note tied to one claim leads back to the page where you can see whether the source supports it.

## Leave yourself enough to do it again
{: #write-down-enough-to-retrace-one-decision .method-principle}

Imagine coming back to the project in six months. Could you tell which page a result came from, what you asked the tool to do, and why you changed its answer? Keep those details along with the tool, model, date, and any output you used. If you switch tools or the material changes, run the procedure on something you’ve already checked and compare. The [Audit Trails tutorial]({{ '/tutorials/audit-trails-for-ai-agents/' | relative_url }}) shows one way to keep that record.

## Ask what the evidence can support
{: #decide-what-the-evidence-can-support .method-principle}

A list of references to a village gives you passages to read. To argue that the village disappears from the correspondence after 1910, you’d also want to know which letters survive, which ones got transcribed, and whether the search picks up variant spellings. Read a sample of the letters where the search found nothing. That’s where you’ll find out what you’ve been missing. In our [manuscript project]({{ '/research/atr-paleography.html' | relative_url }}), we use the transcription to locate likely pages and return to the image for anything we want to cite.
