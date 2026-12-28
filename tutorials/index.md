---
layout: base
title: AI Research Tutorials
seo-title: "AI Research Tutorials | AI Workbench at UNM"
header-title: AI Research Tutorials
header-image: /assets/images/amman-typefounder-1568.jpg
header-caption: "Jost Amman, <i>Der Schrifftgiesser</i> (the typefounder), Frankfurt, 1568. Public domain, via Wikimedia Commons."
header-subtitle: "Try a research task at your own pace. We’ll give you something to work with and show you what to check."
summary: "Self-paced tutorials for mapping, transcription, research with AI agents, scholarly writing, websites, and running AI locally."
---

These tutorials are the basis for our [lunchtime workshops at UNM]({{ '/workshops/' | relative_url }}). We wrote them to walk you through each step, including getting set up, whether you’re with us at a workshop or on your own.

Feel free to skip ahead to the examples. You can see [what AI made of a syllabus paragraph]({{ '/tutorials/editorial-assistant/#step-2' | relative_url }}) or [how it handled a handwritten document]({{ '/tutorials/transcribing-handwritten-documents/#example-3-a-challenging-classical-japanese-document' | relative_url }}) before deciding whether to spend time getting it to work on yours.

## Choose a tutorial
{: #all-sessions .tutorial-directory-heading}

They’re listed in the order we presented them.

{% assign today = site.time | date: '%Y-%m-%d' %}
{% assign guides = site.pages | where: 'layout', 'tutorial' | where_exp: 'guide', 'guide.published != false' | where_exp: 'guide', 'guide.archived != true' | where_exp: 'guide', 'guide.listed != false' | where_exp: 'guide', 'guide.parent_tutorial == nil' | sort: 'tutorial_order' %}
{% assign ready = "" | split: "" %}
{% for guide in guides %}
  {% assign first_day = guide.available | date: '%Y-%m-%d' %}
  {% unless guide.available and first_day > today %}
    {% assign ready = ready | push: guide %}
  {% endunless %}
{% endfor %}

{% include cards/tutorial-list.html guides=ready %}

Looking for a particular task or kind of source? [Browse the research examples by tag]({{ '/tags/' | relative_url }}).

## Preparing for a live workshop?
{: #what-to-bring}

See [what to bring and what to expect]({{ '/workshops/what-to-expect/' | relative_url }}) or [check the workshop calendar]({{ '/workshops/' | relative_url }}).
