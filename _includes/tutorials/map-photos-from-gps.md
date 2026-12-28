{% comment %}
  Shared exercise body for the full guide and standalone tutorial. No parameters.
  Usage: {% include tutorials/map-photos-from-gps.md %}
{% endcomment %}
A photograph can carry its own coordinates. Phones with location services on write the latitude and longitude into each image file, along with the date and time. That information, the file's EXIF data, is the location. Nobody has to infer it.

In March 2026, [Jonathan Seyfried](https://jonathanseyfried.net/), a PhD candidate in history at UNM, photographed street cats in the Marrakech medina on his phone. To try this step, download a [sample of 20 of his photos]({{ '/assets/mapping-with-ai/data/marrakech-cats-sample.zip' | relative_url }}) (6 MB) and attach the ZIP, or attach a ZIP of your own phone photos. In a coding assistant, unzip it into your folder instead. The run below used the same 20 photos, so your results should match it. All 208 are mapped on Jonathan's own site, [Cats of Marrakech](https://jeseyfried.github.io/cats-of-marrakech/), and the photos are in his [repository](https://github.com/jeseyfried/cats-of-marrakech/tree/main/assets/images/marrakech-cats).

Attach your ZIP and send this.

{% include prompt.html id="mapping-photos-exif" %}

{% include demo.html id="mapping-photos-exif" %}

The reply gives a count, describes both files and explains the one oddity: the last photo's filename is an hour behind its recorded time. A phone stores each photo's local time along with its time zone, written as hours ahead of Greenwich time (UTC), and the last photo, taken on 22 March, says +01:00 where the others say +00:00. The tool's explanation, that Morocco moves its clocks back an hour during Ramadan, is plausible, and it is exactly the kind of claim to check before you use photo times as evidence.

{% include images/figure-workshop.html
  image-width="100%"
  caption="The map the run made: 20 photos, with one popup open. Photos by Jonathan Seyfried."
  alt-text="Street map of the Marrakech medina with orange points, and a popup showing two cats asleep in a cardboard box with the filename and the time 2026-03-19 11:34:53 +00:00."
  image-path="/tutorials/mapping-with-ai/images/run-photos-map.jpg"
%}

[Open the map]({{ '/assets/mapping-with-ai/maps/step-3-photo-map.html' | relative_url }}){: target="_blank" rel="noopener"}. It is 400 KB because the photos are inside it. You can also download the [CSV]({{ '/assets/mapping-with-ai/maps/marrakech-cats-locations.csv' | relative_url }}).

**Once the locations are clear, the map is the easy part.** One request turned a folder of photos into a working map with a popup for each, in under a minute. Not long ago, someone who didn't code had to learn to pull coordinates out of image files, set up a mapping library and build a page around it, and that was often where a project like this stopped. A quick map now costs almost nothing, so spend your effort on what it rests on: the CSV of photos, coordinates and dates that you can open, correct and reuse. The map is one view of it.

Three things to check with your own photographs:

- **Whether the location survived.** Messaging apps, social media and some export settings remove location data. Ask the tool to list any images it found without coordinates rather than skipping them.
- **How precise it is.** Phone GPS can be off by several meters, and much more indoors or between tall buildings. For a street cat that hardly matters. For field photographs of a building or a grave marker, check the pins before treating them as evidence.
- **What the coordinates record.** They are where the camera was, not where the subject was. A photo of a mountain taken from twenty miles away is mapped at the photographer's feet.

Reading coordinates from a file is different from asking AI to work out where a photo was taken by looking at it. A model will offer a confident guess from architecture, plants or signs. Treat that as a lead to check against something you can cite, never as a location.

<div class="keypoint" markdown="1">
When your locations are clear, a quick map is one request away; it is no longer the hurdle. Ask for the coordinates in a separate data file too, with a list of every image that had none, so you can check, fix and reuse them.
</div>
