---
layout: tutorial
title: Import a Book’s Table of Contents into Zotero
listed: false
summary: "Turn a short table of contents into chapter records and check each imported entry against its source."
card:
  image: "/assets/images/workflows/zotero-chapter-record.png"
  setup: "Use Zotero and the supplied two-chapter sample."
---

# Import a Book’s Table of Contents into Zotero

Convert a table of contents into separate chapter records so you can cite the chapter authors and find their work again.
{: .lead}

## 1. Getting set up
{: .step #start-with-the-source}

Open a chat tool and Zotero. In Zotero, create a temporary collection so you can inspect the new records together. Have a publisher’s table of contents handy or use the short fictional example in the next step.

## 2. Ask for one record per chapter
{: .step #ask-for-one-record-per-chapter}

Here’s a short table of contents you can paste into the chat.

```text
Working with Local Sources
Edited by Maya Bell and Simon Tran
Example Press, 2026

Ada Cruz, Reading a City Directory, pp. 15–40
Nina Shah, Building a Map from Field Notes, pp. 41–67
```

Copy the table of contents into your AI tool, then give it this instruction.

{% include prompt.html label="Make chapter records from a table of contents" text="Convert this table of contents into a BibTeX file with one @incollection entry per chapter. Include the chapter author and title, book title, volume editors, publisher, year and page range where supplied. List missing fields separately. Do not invent a DOI, ISBN, page number or name. Put the BibTeX in its own code block." %}

## 3. Import and check the records
{: .step #import-and-check-the-records}

1. Save the BibTeX as a plain-text `.bib` file. Use Zotero’s import command to open it.
2. Check that each item is a **Book Section**. For the fictional sample, you should have two records. In the first, Ada Cruz is the chapter author and Maya Bell and Simon Tran are volume editors.
3. Read each title and page range against the table of contents. For the second chapter, the range should be 41–67. Check for missing chapters and invented fields before merging the records into your working collection.

For an account of using this approach with a publisher’s table of contents, see [Table of Contents to Zotero]({{ '/research/toc-to-zotero.html' | relative_url }}).
