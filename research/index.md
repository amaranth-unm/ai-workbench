---
layout: sketchbook
title: Research Examples
description: "Worked examples of AI use in transcription, bibliographic research, mapping and writing at UNM."
date: 2026-04-01
wide: true
---

{% assign section_pages = site.pages
  | where_exp: "item", "item.dir == page.dir"
  | where_exp: "item", "item.name != 'index.md'"
  | where_exp: "item", "item.listed != false"
  | sort: "card_order" %}

<div class="section-intro" markdown="1">

# Research examples
{: #research-experiments}

A searchable manuscript. A table of contents that saved a good deal of typing. These are accounts of what we and our collaborators at Amaranth tried, with the source and the result close at hand so you can judge the work for yourself.
{: .lede}

</div>

{% include nav/sketchbook-card-list.html pages=section_pages %}

Most of these come from our own work in history. We’d be glad to develop an example with you in another field. [Share an example →]({{ '/contribute.html' | relative_url }})

[Browse all workbench tags →]({{ '/tags/' | relative_url }}){: .tag-browse-button}
{: .tag-browse-cta}
