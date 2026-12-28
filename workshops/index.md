---
layout: base
title: AI Workshops at UNM
header-title: AI Workshops at UNM
header-image: /assets/images/stradanus-press-1600.jpg
header-caption: "Jan van der Straet (Stradanus), <i>Impressio Librorum</i>, from <i>Nova Reperta</i>, engraved by Joannes Galle. Museum Plantin-Moretus, public domain."
header-subtitle: "Join a hands-on session at UNM. Bring a research question, follow along with our examples or come to watch."
summary: "Find upcoming AI Workbench workshops at the University of New Mexico, see what to bring, or revisit materials from past events."
---

We usually have 50 minutes over lunch. That’s enough time to try something together and, with any luck, to get interrupted by someone who knows exactly why it wouldn’t work on their material. UNM students, staff, and faculty from any department are welcome. The series began as **Reliable AI**. [See what to bring and how to follow along]({{ '/workshops/what-to-expect/' | relative_url }}).

{% assign today = site.time | date: "%Y-%m-%d" %}
{% assign events = site.pages | where: 'layout', 'workshop' | where_exp: 'p', 'p.published != false' | sort: 'date' %}
{% assign upcoming = "" | split: "," %}
{% assign past = "" | split: "," %}
{% for event in events %}
  {% assign day = event.date | date: "%Y-%m-%d" %}
  {% if day >= today %}
    {% assign upcoming = upcoming | push: event %}
  {% else %}
    {% assign past = past | push: event %}
  {% endif %}
{% endfor %}
{% capture remaining_dates %}{% include schedule-list.html tba_only=true %}{% endcapture %}

## Upcoming workshops
{: #upcoming-sessions}

{% if upcoming.size > 0 %}
{% include cards/session-program.html rows=upcoming today=today %}
{% endif %}

{% if remaining_dates contains 'schedule-item' %}
{{ remaining_dates }}
{% endif %}
{% unless upcoming.size > 0 or remaining_dates contains 'schedule-item' %}
We don’t have a workshop scheduled right now. [Ask us to let you know](mailto:amaranth@unm.edu?subject=Please%20add%20me%20to%20the%20Amaranth%20mailing%20list) when the next dates are posted, [work through a tutorial]({{ '/tutorials/' | relative_url }}) at any time, or [request a workshop for your group](#bring-a-workshop-to-your-class-or-department).
{% endunless %}

## Past workshops
{: #past-sessions}

<p id="choose-a-workshop">See what each workshop covered and find the tutorials, slides, and files that went with it.</p>

{% assign latest_first = past | reverse %}
{% if latest_first.size > 0 %}
{% include cards/session-row.html rows=latest_first limit=latest_first.size pairs=true %}
{% endif %}

## Bring a workshop to your class or department

[Email Amaranth](mailto:amaranth@unm.edu?subject=AI%20workshop) with a question your students or colleagues are working on. We’d love to talk about adapting a workshop for your group.
