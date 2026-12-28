---
layout: sketchbook
title: Generate 3D Prints from 2D Drawings
description: "Creating a scale model of an IUD from the 1970s using AI-generated 3D files."
summary: "We used historical drawings of IUDs to try making 3D-printable replicas with Meshy."
thumbnail: "images/meshy-screenshot.jpg"
thumbnail-position: "10% 50%"
date: 2026-04-09
tools:
  - Meshy.ai
author: "Fred Gibbs, History"
tags:
  - 3D printing
  - material culture
results:
  - "generated printable models from historical drawings"
  - "found that Meshy could smooth away asymmetries in a source"
what-i-learned:
  - "line drawings gave closer-looking results than our earlier photograph experiments"
  - "a printable model still needs comparison with the historical source"
card_order: 30
---

# Generate 3D Prints from 2D Drawings

{% include typography/section-accent.html %}

{% include typography/sketch-info.html %}

History doctoral candidate Edrea Mendoza studies public health and sex education initiatives in 1970s Mexico. Her research turned up drawings of IUDs manufactured during that decade as part of a government push for population control. She wanted replicas she could hold. We tried turning the drawings into printable models with [Meshy.ai](https://www.meshy.ai/).

## From drawing to model

Meshy takes an uploaded image, generates a 3D mesh, and exports a file for printing. That let us try the drawings without first building the models by hand. Our estimate for this trial was 30–60 minutes.

{% include images/figure.html
  width="100%"
  image-path="images/meshy-screenshot.jpg"
  alt-text="An IUD line drawing on the left and Meshy’s model of it on the right. Both have a circular opening at the top and a row of projections around the edge."
  caption="The IUD drawing on the left and the 3D model Meshy made from it on the right."
%}

## What the tool changed

Earlier Meshy experiments at [Amaranth](https://amaranth.unm.edu/) with high-resolution photographs of museum objects had produced distorted results, even with multiple views. The line drawings gave us models that appeared closer to the sources.

One result showed why that comparison matters. In the Middleton Cross drawing, the round element behind the arms is much clearer on the left than on the right. In the model, it extends behind both arms. Meshy regularized a feature we wanted to preserve. A model can look convincing while changing the details a researcher cares about.

{% include images/figure.html
  width="100%"
  caption="The Middleton Cross drawing on the left and Meshy’s more symmetrical model on the right."
  alt-text="In the drawing, part of a circle is visible behind the left cross arm. The generated model shows parts of the circle behind both arms."
  image-path="images/meshy-middleton.jpg"
%}

## What the replicas are for

Holding a replica offers a different way to discuss an object in a research presentation. It also makes the reconstruction's limits worth explaining. A printable file doesn't establish the accuracy of its dimensions or the parts of the object the drawing doesn't show.

These experiments make me interested in trying other artifact illustrations and diagrams. I'd assess each result against its source before deciding what claims the replica could help support.
