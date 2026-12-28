---
layout: sketchbook
title: Pipelines for Medieval Handwriting Recognition
summary: "Gemini and Claude transcribe 300-page archival registers for full-text searching, with readings checked against the images."
thumbnail: "images/apr-11-aca-cr-r2053-f4r-violant-img10.jpg"
date: 2026-04-09
tools:
  - Gemini
  - Claude
  - Open Claw
author: "Fred Gibbs, History"
tags:
  - transcription
  - paleography
  - archives
  - big data
  - agentic AI
results:
  - "processed entire handwritten registers into searchable text"
  - "kept model outputs for comparison and error checking"
what-i-learned:
  - "a searchable transcription can still be too unreliable to cite"
  - "dates needed checking even after revisions to the process"
  - "processing a register took about 12 hours and $75 in API costs"
card_order: 10
---

# When AI Could Help Read a Difficult Script

{% include typography/section-accent.html %}

{% include typography/sketch-info.html %}

Could an LLM read the Gothic secretarial hand used in late fourteenth-century records? I had tried the specialized handwriting-recognition platform [Transkribus](https://www.transkribus.org/), including training a model with 60 transcribed documents. In February 2026, a PARES image uploaded to Gemini gave me a better result. That was enough reason to try a larger batch.

Spain's [PARES](https://pares.cultura.gob.es/pares/en/inicio.html) provides digitized images from the Archive of the Crown of Aragon. A register can run to 300 handwritten pages. I wanted to search the whole volume for a name or place, then spend my reading time on the folios most likely to matter.

## From one image to a register

I began combining transcriptions from Gemini and Claude. By March, I was using Open Claw to download the images, send each to both models, merge their transcriptions, and save the result in a text file. A final instruction combined the files into a CSV.

[Register 1819](https://jonathanseyfried.net/aca-reg1819-transcriptions/) was the first complete register I processed. [Register 2053](https://jonathanseyfried.net/aca-reg2053-transcriptions), the third, looked noticeably better. I had refined the prompts, and the models had changed between February and March; this comparison didn't separate their contributions to the improvement.

## Compare the folio and the draft

{% capture folio_excerpt %}
**Draft reading of document 2**

```text
L[a] Reyna Darago

Nouelam[en]t hauem entes /
que vosaltres ab lo companyes
de p[er]ce capitans / …
```

The brackets show where the draft supplied letters to expand abbreviations. The draft gives you words to search for. The folio is where you check the reading before citing it.
{% endcapture %}

{% include images/figure-wrap.html
  class="left"
  width="44%"
  caption="Archive of the Crown of Aragon, ACA CR R2053 f4r."
  alt-text="Folio 4 recto, a densely written page of medieval Catalan with frequent abbreviations."
  image-path="images/apr-11-aca-cr-r2053-f4r-violant-img10.jpg"
  text=folio_excerpt
%}

## Results and limits

Setup took about two hours. The automated run for a 300-page register takes about 12 hours, at approximately $75 in API costs. Keeping the two models' outputs made recurring errors easier to spot and left a record I could check when the combined transcription looked questionable.

The result is useful for full-text searches. It isn't reliable enough to cite without returning to the image. Dates remained inconsistent even after I revised the process, although I was surprised by how well the models read the script and expanded its abbreviations.

The searchable file gives me a set of candidate passages to inspect. For a quotation or a date, I return to the folio and compare the reading with the original.

[See the full draft and processing notes for this folio](https://jonathanseyfried.net/historians-notebook-s1-episodes/pdfs/e108-openclaw-pipeline-f4r.pdf#page=3).

To try this on a single page and check the reading yourself, follow the [handwriting transcription tutorial]({{ '/tutorials/transcribing-handwritten-documents/' | relative_url }}).
