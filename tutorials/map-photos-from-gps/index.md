---
title: Map Photographs Using GPS Metadata
layout: tutorial
tutorial_order: 1
parent_tutorial: /tutorials/mapping-with-ai/
presenter: Fred Gibbs
available: 2026-11-11
summary: "Extract the coordinates from a folder of photographs, put them in a CSV and make a map with a popup for each image."
card:
  image: "/tutorials/mapping-with-ai/images/run-photos-map.jpg"
  setup: "Sample photos with GPS data are provided."
---

# Map Photographs Using GPS Metadata

Make a map from the locations stored inside photographs. You’ll also get a CSV you can check and reuse.
{: .lead}

## 1. Getting set up
{: .step #getting-set-up}

Open a chat or coding assistant that can run code and return files. [Download the sample photos]({{ '/assets/mapping-with-ai/data/marrakech-cats-sample.zip' | relative_url }}) (6 MB), or make a ZIP of your own photos with GPS metadata that you can share.

## 2. Turn the coordinates into a map
{: .step}

{% include tutorials/map-photos-from-gps.md %}

[Open the full guide →]({{ '/tutorials/mapping-with-ai/#step-3' | relative_url }})

See how this technique was used in the [Photos to Map Pins research example]({{ '/research/geolocate-photos.html' | relative_url }}).
