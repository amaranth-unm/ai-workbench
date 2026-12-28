---
title: Map Research Data with AI
presenter: Fred Gibbs
layout: tutorial
tutorial_order: 5
seo-title: "How to Map Photographs and Census Data with AI | AI Workbench"
available: 2026-11-11
summary: "See how AI turns tables, photographs and census pages into maps, and why the work that matters happens in the data before anything is drawn."
thumbnail: "/assets/images/hondius-mercator-1613.jpg"
card:
  image: "images/run-census-cities-map.jpg"
  takeaway: "Make maps you can trace back to the tables, photos, and census pages behind them."
  steps:
    - "Check which places a name refers to and where coordinates came from."
    - "Join population figures to county boundaries and export a figure."
  setup: "Sample files are provided. Use a chat that can run code and return files."
header-image: "/assets/images/hondius-mercator-1613.jpg"
header-tier: section
header-filter: etching
header-position: center right
header-opacity: 0.18
header-title: Map Research Data with AI
header-subtitle: "AI can draw a map in seconds. Make sure you can see how it got there: which place each name means, where every location comes from and which boundaries your numbers belong to."
header-caption: "Gerard Mercator and Jodocus Hondius, engraved by an anonymous printmaker for Mercator's <i>Atlas</i> (Amsterdam: Jodocus Hondius II, 1613). Rijksmuseum, Amsterdam, CC0."
tags: [mapping, research, census, data]
workshop_mode: true
start_label: Start the exercises
---

{% include nav/scrollspy-toc.html %}

You ask for a map of New Mexico ghost towns and get back a very attractive map. Where, exactly, did those dots come from? We’ll compare two ways of making the map. After that you can take the examples in any order, working from a list of places, a folder of photographs, or census tables.
{: .lead}

## 1. Getting set up
{: .step #introduction}

[Download and unzip the exercises and source notes]({{ '/assets/mapping-with-ai/mapping-with-ai-data.zip' | relative_url }}) (6.5 MB). Open a chat that can run code and return files, and have a browser available to open the HTML maps. For the opening comparison you’ll also need access to an image generator.

See the [file-by-file inventory](extended-exercises.html#data-for-this-session) for what’s in the ZIP.

## 2. Compare two ways to ask for a map
{: .step #step-1}

Ask an image generator for a map of New Mexico ghost towns. Pick a name on its map and see whether you can tell where the location came from. Then ask a chat that runs code to build an interactive version.

{% include prompt.html id="mapping-hook-code" %}
{% include prompt.html id="mapping-hook-source" %}

[Open the recorded map]({{ '/assets/mapping-with-ai/maps/step-1-code-map.html' | relative_url }}) and pick two points. Which names and locations can you verify? The HTML lets you inspect what was plotted. The answers about provenance tell you which points still need a source. [Compare the original image and HTML examples](extended-exercises.html#step-1).

## 3. Locate towns from a table
{: .step #step-2}

Turn the [New Mexico ghost towns table](https://en.wikipedia.org/wiki/List_of_ghost_towns_in_New_Mexico) into a CSV using the prompt below, or start with the [sample CSV]({{ '/assets/mapping-with-ai/data/nm-ghost-towns.csv' | relative_url }}). Compare a few rows with the original, including an empty cell. Then attach the [New Mexico GNIS place names]({{ '/assets/mapping-with-ai/data/gnis-nm-populated-places.txt' | relative_url }}) to match names and counties against the gazetteer.

{% include prompt.html id="mapping-ghost-table" %}
{% include prompt.html id="mapping-ghost-gnis" %}

Inspect a certain match, an ambiguous match and a row with no match. Keep unresolved locations empty. Map the checked rows and ask for a list of the omitted towns beside the map.

{% include prompt.html id="mapping-ghost-map" %}

[Open the corrected map]({{ '/assets/mapping-with-ai/maps/step-2-ghost-town-map.html' | relative_url }}). Check one mapped town and one omitted town against the [matched CSV]({{ '/assets/mapping-with-ai/data/nm-ghost-towns-gnis.csv' | relative_url }}). The [full run](extended-exercises.html#step-2) shows the first broken map and the follow-up that fixed it.

## 4. Map photographs from GPS metadata
{: .step #step-3}

Unpack the [20 sample photographs]({{ '/assets/mapping-with-ai/data/marrakech-cats-sample.zip' | relative_url }}). Ask for one row per photo with its filename, capture date and GPS coordinates, plus a list of photos with no usable location. Inspect the CSV before asking for a map.

{% include prompt.html id="mapping-photos-exif" %}

Open a few markers in your map or the [recorded photo map]({{ '/assets/mapping-with-ai/maps/step-3-photo-map.html' | relative_url }}) and compare them with the photographs. GPS locates the camera when the photo was taken. What could you infer about the subject from that location? See the [photo-mapping tutorial]({{ '/tutorials/map-photos-from-gps/' | relative_url }}) and the [Cats of Marrakech project]({{ '/research/geolocate-photos.html' | relative_url }}).

## 5. Join population figures to county shapes
{: .step #step-4}

Attach the [New Mexico county estimates]({{ '/assets/mapping-with-ai/data/nm-county-population-2020-2024.csv' | relative_url }}) and get the [Census Bureau county boundaries](https://www2.census.gov/geo/tiger/GENZ2023/shp/cb_2023_us_county_500k.zip). Join the table to the shapes by the five-digit county FIPS code. Preserve leading zeroes and check for unmatched rows in both directions.

<div class="mapping-measures" markdown="1">

| Measure | Calculation and checks |
| --- | --- |
| Population density | Divide population by land area in square miles. Name the population year. |
| Population change | Subtract the 2020 population from the 2024 population. Divide by the 2020 figure and multiply by 100. Mark the rate undefined if the starting population is zero. |

</div>

{% include prompt.html id="mapping-county-nm" %}
{% include prompt.html id="mapping-county-us" %}

Open the [New Mexico map]({{ '/assets/mapping-with-ai/maps/step-4-nm-county-map.html' | relative_url }}) and the [national map]({{ '/assets/mapping-with-ai/maps/step-4-us-county-map.html' | relative_url }}). Give the model the [national table]({{ '/assets/mapping-with-ai/data/us-county-population-2020-2024.csv' | relative_url }}) when you expand the exercise. Find one unmatched county or county equivalent and read the legend on both maps. Are the color classes still comparable? [See the source and boundary tables together](extended-exercises.html#two-files-the-figures-and-the-shapes).

## 6. Explore a historical census table
{: .step #step-5}

Start with [page 158 of the 1910 report]({{ '/assets/mapping-with-ai/data/census-1910-nm-cities-table.png' | relative_url }}). Transcribe the table and check the figures against the scan. Recalculate one printed change and check one blank. Leave a blank as missing in the data and explain it in the display.

{% include prompt.html id="mapping-census-transcribe" %}
{% include prompt.html id="mapping-census-cities-map" %}

For the map, use your checked data or the [checked CSV]({{ '/assets/mapping-with-ai/data/nm-cities-1860-1910.csv' | relative_url }}) and the [four GNIS coordinates]({{ '/assets/mapping-with-ai/data/nm-city-coordinates-gnis.csv' | relative_url }}). See how we checked the figures and built the [census dashboard]({{ '/research/census-dashboard.html' | relative_url }}), then open the [city map]({{ '/assets/mapping-with-ai/maps/step-5-city-map.html' | relative_url }}) to see where they belong.

Now try a county comparison with the [1900 and 1910 county lists]({{ '/assets/mapping-with-ai/data/nm-counties-1900-1910.txt' | relative_url }}). Identify one change and trace it to a source. Decide which areas you can compare on the same footing.

{% include prompt.html id="mapping-census-boundaries" %}

[See the historical boundaries and recorded comparison](extended-exercises.html#notice-when-the-counties-changed).

## 7. Export a figure you can reproduce
{: .step #step-6}

Reuse the county data and boundary file from [the county mapping exercise](#step-4). Ask for a script that reads those files and exports a PDF and a 300 dpi PNG. Include the measure and period in the legend or caption and record the source of the boundaries.

{% include prompt.html id="mapping-figure" %}

Open the [sample PDF]({{ '/assets/mapping-with-ai/maps/nm_population_change_2020_2024.pdf' | relative_url }}) and inspect its [script]({{ '/assets/mapping-with-ai/maps/nm_pop_change_map.py' | relative_url }}). Try changing the extent or one legend class in your own figure. Check the result at its intended print size.

## Takeaways
{: .step #takeaways}

Keep the original source, the checked data and the script together. Include enough in the display to explain which places or values were omitted and why. Revisit any step with the [extended exercises and recorded examples](extended-exercises.html).

{% include tutorials/earlier-bookmarks.html %}
