---
layout: sketchbook
title: AI Workbench
description: "Explore AI research workshops at UNM, step-by-step tutorials and research examples with manuscripts, maps, bibliographies and scholarly writing."
wide: true
thumbnail: /assets/images/ramelli-bookwheel-1588.jpg
container-class: "container sketchbook-container sketchbook-container--home"
home-cards:
  - title: Workshops
    href: /workshops/
    text: "Come to a lunchtime session at UNM. Try it alongside us or just watch."
  - title: Tutorials
    href: /tutorials/
    text: "Try one task on your own, like getting feedback on a paragraph. We supply the practice material."
  - title: Research Examples
    href: /research/
    text: "See what researchers tried with their own sources, what they checked, and where they got stuck."
  - title: Methods
    href: /methods/
    text: "Ways to check the work and decide if it’s worth doing again."
---

{% include layout/workbench-intro.html %}

{% include nav/home-card-links.html cards=page.home-cards %}

{% comment %} Counts follow the workshop calendar, tutorial directory and research listing. {% endcomment %}
{% assign today = site.time | date: "%Y-%m-%d" %}
{% assign workshop_pages = site.pages | where: "layout", "workshop" | where_exp: "p", "p.published != false" %}
{% assign tutorial_pages = site.pages | where: "layout", "tutorial" | where_exp: "p", "p.published != false" | where_exp: "p", "p.archived != true" | where_exp: "p", "p.listed != false" | where_exp: "p", "p.parent_tutorial == nil" %}
{% assign tutorial_count = 0 %}
{% for guide in tutorial_pages %}
  {% assign first_day = guide.available | date: "%Y-%m-%d" %}
  {% unless guide.available and first_day > today %}{% assign tutorial_count = tutorial_count | plus: 1 %}{% endunless %}
{% endfor %}
{% assign example_pages = site.pages | where: "dir", "/research/" | where_exp: "p", "p.name != 'index.md'" | where_exp: "p", "p.listed != false" %}
On the bench so far: [{{ workshop_pages.size }} workshops]({{ '/workshops/' | relative_url }}), [{{ tutorial_count }} tutorials]({{ '/tutorials/' | relative_url }}) and [{{ example_pages.size }} research examples]({{ '/research/' | relative_url }}). Students, staff and faculty in any field are welcome to use them, and to tell us where they’d go wrong on other material.

{% include layout/census-example.html %}

{% include layout/zotero-example.html %}

{% include layout/home-workflow-glimpses.html %}

## Browse by topic

{% include nav/home-tag-cloud.html sections="/research/" %}

## Research examples on the workbench
{: #on-the-workbench}

{% include nav/home-sketch-index.html sections="/research/" %}

<p id="share-an-experiment">Have a research example to develop with us? <a href="{{ '/contribute.html' | relative_url }}">Share an example</a>.</p>

Looking for a classroom version? See [how colleagues at UNM teach with AI](https://amaranth.unm.edu/ai/#teaching) or visit [AI Sketchbook](https://amaranth.unm.edu/ai-sketchbook/).

AI Workbench is part of [Amaranth](https://amaranth.unm.edu/), the University of New Mexico’s digital humanities studio.

Looking for **Reliable AI**? Our [lunchtime workshop series]({{ '/workshops/' | relative_url }}) is now part of AI Workbench.
