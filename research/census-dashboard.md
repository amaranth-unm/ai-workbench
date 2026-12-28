---
layout: sketchbook
title: From a Census Scan to an Interactive Dashboard
summary: "AI transcribed a printed census table. We checked the figures and used the CSV to compare four New Mexico cities from 1860 through 1910."
thumbnail: "/assets/mapping-with-ai/data/census-1910-nm-cities-table.png"
date: 2026-11-11
tools:
  - Claude Code
author: "AI Workbench"
tags:
  - census
  - data visualization
  - transcription
  - processing sources
results:
  - "13 population counts transcribed from one scanned table"
  - "a dashboard for comparing four cities across six census years"
what-i-learned:
  - "printed increases give a second way to check hard-to-read digits"
  - "a fixed scale and a missing-data label preserve the meaning of the table"
card_order: 15
---

{% capture census_source %}
{% include layout/census-scan.html
  anchor="census-source"
  caption="Population of cities, 1860–1910. *Thirteenth Census of the United States*, Vol. 3 (1913), p. 158. Public domain."
%}
{% endcapture %}

{% include layout/research-opening.html
  lede="Which New Mexico city lost population between 1900 and 1910? You can work that out from this little table on page 158 of the census report. We wanted to see how much trouble it would be to turn the scan into a chart we could explore. One of the more interesting problems turned out to be a number the AI got right."
  figure=census_source
%}

{% include typography/sketch-info.html hide-summary=true %}

## 1. Transcribe the scanned table

In the Mapping with AI workshop, we gave Claude Code the [census scan above](#census-source) and asked for a CSV with one row per city and year. The bracket marks the two Santa Fe figures we’ll use to check the transcription.

{% include typography/sketch-prompt.html id="mapping-census-transcribe" label="What we asked Claude Code" %}

{% include typography/callout.html type="note" title="What came back" text="Claude put **5,072** in the 1910 row for Santa Fe and **−531** in the change column. It flagged one digit in Albuquerque’s printed percentage as hard to read and entered **76.7%** based on its own calculation." %}

{% include demo.html id="mapping-census-transcribe" disclosure="Read the full recorded reply and CSV" %}

## 2. Check the figures against the source

We compared the 13 population counts with the scan and recalculated the nine printed changes. Santa Fe is a quick check: 5,072 in 1910 minus 5,603 in 1900 gives −531, the decrease printed in the table.

Claude flagged the 1910 percentage for Albuquerque because one digit is hard to read. The [checked CSV]({{ '/assets/mapping-with-ai/data/nm-cities-1860-1910.csv' | relative_url }}) records 76.7%, inferred from the printed increase of 4,782 divided by the earlier population of 6,238. The dashboard uses the population counts. For years where the source gives no population, the CSV has no row for that city and year.

## 3. See the trend and check exact counts
{: #dashboard}

Both views read the checked CSV. The trend chart puts the cities on one scale so you can see their paths across the decades. The year view gives exact counts and labels cities with no figure in the table. For 1860 the only reported count is Santa Fe’s.

{% include layout/census-dashboard.html open_year_picker=true %}

The [full census report for New Mexico](https://usa.ipums.org/usa/resources/voliii/pubdocs/1910/Vol3/36894832v3ch2.pdf) gives the original table in context.

To try the transcription yourself or use the checked data to make a map, follow the [Mapping with AI tutorial]({{ '/tutorials/mapping-with-ai/#step-5' | relative_url }}). You can also open the [interactive city map]({{ '/assets/mapping-with-ai/maps/step-5-city-map.html' | relative_url }}).
