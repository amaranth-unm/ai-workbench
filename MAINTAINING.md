# Maintaining the AI Workbench site

Notes for whoever edits the site. Workshop participants don't need any of
this; the [README](README.md) sends them to the site.

This is Amaranth’s site for AI workshops, tutorials and research examples. Built with [Xanthan](https://xanthan-web.github.io)
(class-project template), published to GitHub Pages at
<https://amaranth.unm.edu/ai-workbench/>.

The site does two jobs: people follow along on it during a session, and it's
where the material lives afterwards.

## Running it locally

```bash
bundle install     # first time only
bundle exec jekyll serve
```

Then <http://localhost:4000/ai-workbench/>. The `baseurl` in `_config.yml` means
the path is required — plain `localhost:4000` will 404.

To see a future session's page in full while writing it, instead of its
"Coming soon" notice, put `preview_future_sessions: true` in `_config.local.yml`
(git-ignored, so it's never pushed) and serve with both configs:

```bash
bundle exec jekyll serve --config _config.yml,_config.local.yml
```

GitHub Pages builds in production and ignores the flag even if it is pushed.

## Writing a session

**Read `SESSION-STYLE.md` before starting or editing a session page.** It is
the source of truth for front matter, the fixed page skeleton, how steps and
prompts are written, and the voice. `tutorials/editorial-assistant/index.md` is the
worked example.

Keep all session work in this repo, including presenter notes, drafts and
local verification. Use `workshop-drafts/<session>/` for private planning and
its ignored `_local/` subfolder for rehearsal runs, source checks and local
preview artifacts. Build directly into the repo's ignored `_site/`; avoid
parallel authoring copies in other project folders. `SESSION-STYLE.md`
documents the convention.

## Adding a workshop event

Copy an event under `workshops/<slug>/index.md` with `layout: workshop`.
Use its `date`, `time`, `location`, `presenter`, `summary` and `preparation` fields.
The calendar sorts event pages by date. Use `materials` for a list of tutorial
URLs and `slides` for an optional deck. Use `_data/schedule.yml` to reserve
dates whose topics have yet to be decided.

## How it's put together

```
_data/prompts.yml           every prompt in the series, keyed by id
_includes/prompt.html       renders one prompt as a copyable block
assets/css/workshop/prompt.css  prompt blocks, step headings, the .rule callout
assets/js/prompt-copy.js    the copy buttons
workshops/index.md          calendar and past events
workshops/<event>/          event overview and links to materials
tutorials/index.md          menu of tutorials, in the order presented
tutorials/<task>/           instructions, practice files and optional deck
_includes/tutorials/        exercise bodies shared with longer guides
research/                   documented research examples
```

### Prompts

Prompts are written once in `_data/prompts.yml` and pulled in wherever they're
needed:

```liquid
{% include prompt.html id="editorial-brief" %}
```

That's why the same prompt can appear in a session's exercise and again in its
recap without the two versions drifting apart. Each entry takes `id`, `session`,
`step`, `label`, `text`, and an optional `note`. If an `id` doesn't match
anything, the page shows a visible warning rather than failing silently.

Prompts are only ever rendered inside the session that teaches them. There is
deliberately no standalone prompt library: a prompt separated from the exercise
it came out of is the thing this series argues against, and a single page
accumulating every prompt in the series would get long enough to be useless
anyway. `session` and `step` stay on each entry because they order the prompts
within a session page and make it clear which session an entry belongs to.

### Recorded replies

A prompt that produces something is followed on the page by the reply it got,
from `_data/demos.yml`:

```liquid
{% include demo.html id="policy-baseline" %}
```

Each entry takes `id`, `session`, `label`, `run`, `tool`, `date`, `note` and
`text`. The note says what was pasted or attached and what was cut. Cuts are
marked […]; never change a reply's wording.

The replies are recorded by `scripts/record-runs.py` from a plan in
`workshop-drafts/<session>/runs-plan.json`. The plan lists each conversation,
the files pasted or attached, the prompt ids and how their brackets were
filled, so an agent or a person can repeat the runs exactly:

```bash
python3 scripts/record-runs.py workshop-drafts/editorial-assistant/runs-plan.json --dry-run
python3 scripts/record-runs.py workshop-drafts/editorial-assistant/runs-plan.json --only baseline
```

Each run is a fresh headless Claude Code session; the script's docstring
lists the plan options. The messages sent, the replies and any files the run
wrote go to `workshop-drafts/<session>/_local/runs-<date>/`, which Git
ignores. Compare the new replies with the page, then copy the ones you want
into `demos.yml` and update their `date` and the page's "About the examples".
If a prompt changes in `prompts.yml`, re-record its reply.

The files pasted or attached are in `assets/<folder>/data/`, with a
`README.txt` giving each one's source. After changing any of them, run
`python3 scripts/build-session-data.py <folder>` to rebuild the ZIP the
page links. Plans exist for `editorial-assistant`, `understanding-agentic-ai`
(data in `assets/agentic-ai/`) and `audit-trails`. Mapping has its own runner
(see below); transcribing has not been recorded this way yet.

### Adding a tutorial

Create `tutorials/<task>/index.md` with `layout: tutorial`, a `title` and
`summary`. Set `tutorial_order` to its place in the menu at
`tutorials/index.md`. The menu runs in the order the tutorials were
presented, so a new one takes the next number. Link the sample
material and explain how to check the results. A tutorial can stand on its
own or appear on one or more workshop event pages.

The menu lists whole tutorials. When one part of a tutorial has its own
page, set `parent_tutorial` on that page to the tutorial's URL
(`/tutorials/<task>/`) and use `tutorial_order` for its place among the
parts. The menu links to it from the tutorial's row. Set `listed: false`
to keep a tutorial out of the menu and the homepage count, for example
one that is reached only from a research example.

Browsing by task belongs to the research examples and their tags. When a
tutorial and a research example cover the same task, link each to the
other.

For a session deck, use `tutorials/<task>/slides/index.md` with
`layout: reveal-workshop` and `tutorial: /tutorials/<task>/`.
Retain the original headings and anchors in a longer guide when moving an
exercise body into `_includes/tutorials/`.

### Preparing material for an upcoming event

A future `available` date gives a tutorial a coming-soon page. The body is
left out of its HTML and search record until then. The tutorial directory
omits the entry until release. The nightly rebuild updates the pages
on that date. The Workshop calendar can announce events independently.
Publish public static files and decks at the appropriate time.

### Unlisted previews

Set `published: false` in a page's front matter and run
`bundle exec jekyll serve --unpublished` to preview the page locally.
The regular production build skips these drafts. The workshop listings,
search and sitemap also omit them during local previews.

Remove the flag or set `published: true` when the page is ready to be listed.
Existing pages without the flag retain their normal behavior. Do not add
manual links to a preview from another page. The schedule shows “Topic TBA”
when its session points to an unlisted page.

### Audit-trails demo folder and example files

The step 7 demonstration starts from `workshop-drafts/audit-trails/demo-folder/`:
`CLAUDE.md` (the stages and rules), `brief.md`, `reading-protocol.md`, an
empty `prompts.md`, and in `.claude/` the `source-checker` subagent and the
permission settings (web search, edits in the folder, `curl` downloads and
deleting a bad download from `readings/` allowed; any other shell command
asks first). The brief's backup set is three direct PDF links, so even a
run whose search finds nothing should end with three PDFs in `readings/` and
a matching note for each in `notes/`. Accept Claude Code's trust
prompt for the Desktop copy once before the session, or those settings are
ignored. Before the
session, copy it to the Desktop, open the copy in VS Code, start Claude Code
there and paste the `audit-agent-sprint` prompt. A run fills the copy, so make
a fresh one after rehearsing:

```bash
rm -rf ~/Desktop/humanities-ai
cp -R workshop-drafts/audit-trails/demo-folder ~/Desktop/humanities-ai
```

`assets/audit-trails/humanities-ai/` holds a prepared version of the same
workspace. The page links only its `library.ris`, as a Zotero fallback. To
change it, edit `_data/audit_workspace.json` and run
`python3 scripts/build-audit-workspace.py`, which also regenerates its ZIP and
the data for the `audit-workspace.html` viewer (no longer on the page).
These are prepared teaching materials, not recorded agent replies. The recorded replies on the page, and the
recorded trail and sprint folder in `assets/audit-trails/data/`, come from
the 11 November 2026 runs instead; see "Recorded replies" above. The
step 5 check and step 6 decisions in the plan were written after reading
the run's own `checks.md`, so a re-record needs new decisions too.

### Understanding Agentic AI example files

The session builds a literature-review folder live, one file at a time. The
brief and the three instruction files are the "Save as …" entries in
`_data/prompts.yml` (those with a `file` key), shown on the page as copyable
blocks. The prepared `CLAUDE.md`, `progress.md` and `README.md` are in
`workshop-drafts/understanding-agentic-ai/lit-review/`. After editing either,
run `python3 scripts/build-agentic-workspace.py`. It writes
`assets/agentic-ai/lit-review-starting-folder.zip`, the download in step 6, and
`assets/agentic-ai/CLAUDE.txt`, a plain-text copy the page links (the
github-pages gem would render a `.md` copy as a page). The download contains
no articles and no recorded agent output. The presenter guide is in the same
draft folder; save rehearsal runs in its ignored `_local/` subfolder.

`assets/agentic-ai/lit-review-finished.zip` is the recorded agent's folder
after steps 1 to 6 (11 November 2026), without the PDFs. Its source is
`workshop-drafts/understanding-agentic-ai/lit-review-finished/`; after
re-recording, copy the run's `work/` folder there (leaving out `pdfs/` and
`sample-pdfs/`, and removing any local paths), then run
`python3 scripts/build-session-data.py agentic-ai workshop-drafts/understanding-agentic-ai/lit-review-finished lit-review-finished.zip`.

### Mapping with AI

The session at `tutorials/mapping-with-ai/` is a standalone demonstration
page with no slides or presenter guide. Its sources are public: Wikipedia's
New Mexico ghost-town list, GNIS, the Cats of Marrakech photographs, current
Census Bureau county figures and the 1910 census report for New Mexico. The
four scans in `tutorials/mapping-with-ai/images/` are cropped from that report
(IPUMS copy of Volume 3, chapter 2, PDF pages 2, 3, 5 and 6).

Recorded outputs go in `_data/demos.yml` under the `mapping-*` ids, which
show as red unfilled slots until recorded. Map screenshots (`run-*.jpg`) sit
in the images folder beside the demo they belong to. The 11 November 2026
runs were fresh headless Claude Code sessions with file tools only, except
steps 3 and 6, which were re-recorded with Bash in Claude Code's sandbox
(`--settings '{"sandbox":{"enabled":true,"autoAllowBashIfSandboxed":true}}'`)
so their replies show a tool that can run code. Re-record the other steps
the same way before teaching the session again; the exact
messages sent, replies, generated files and the runner script are in
`workshop-drafts/mapping-with-ai/_local/runs-2026-11-11/` (ignored by Git).
The step 1 picture (`run-hook-picture.jpg`) came from Gemini on 11 November 2026 and is shown as a figure, not a demo slot.

The files attached to the prompts are in `assets/mapping-with-ai/data/`,
with a `README.txt` giving each one's source. The page links each file at
its prompt and lists them all in "Data for this session". After changing
any of them, run `python3 scripts/build-mapping-data.py` to rebuild
`assets/mapping-with-ai/mapping-with-ai-data.zip`. The county boundary file
(12 MB) is linked at the Census Bureau rather than hosted. The maps, figure PDF and script the runs made are in `assets/mapping-with-ai/maps/`, copied unchanged from the run archive and linked under each screenshot; the national map needs `us-county-population-2020-2024.csv` beside it.

The earlier version's practice kit (`_data/mapping_examples.json`,
`workshop-drafts/mapping-with-ai/`, `scripts/build-mapping-workspace.py` and
`assets/mapping-with-ai/`) is no longer linked from the page.

### Presenting the sessions

Each session's deck lives in its folder, at `tutorials/<session>/slides/`
(for example [`tutorials/editorial-assistant/slides/`](tutorials/editorial-assistant/slides/index.md)).
The written tutorial carries the instructions, sample sources, prompts and
verification steps. Keep former decks as archives at their existing URLs.
Set `archived: true`, `searchable: false` and `sitemap: false` on an
archived deck. Its Markdown sections retain the original timing and notes.
The compatibility site forwards old deck paths and named slide links.
Desktop uses Reveal's presentation controls. Narrow screens show the same
slides as a single reading column. Select **All slides** to jump to a section.

- **Space / arrow keys:** advance. On demonstration slides, the next advance
  reveals the response and discussion question.
- **Esc / All slides:** overview. **S:** speaker notes and timer.
- **Copy:** copy the displayed prompt. **Full tutorial:** return to the longer
  workshop page.
- Add `?print-pdf` to the deck URL, then print from the browser to export slides
  with all responses visible.

The shared layout is `_layouts/reveal-workshop.html`, with styles in
`assets/css/workshop/reveal-workshop.css` and initialization in
`assets/js/reveal-workshop.js`. Reveal.js 5.2.1 is bundled under
`assets/vendor/`; the runtime does not depend on a CDN. The upstream license
and distribution details are included there.

Session pages set `workshop_mode: true`, which turns on Xanthan's presentation
helper: press <kbd>w</kbd>, then <kbd>space</kbd> or the arrow keys to
step-highlight through list items one at a time. Press <kbd>w</kbd> again to
turn it off.

## Conventions

Same as the main Amaranth site: lowercase hyphenated filenames, images in
`assets/images/`, clarity over cleverness in the writing. Keep the prompts
copy-pasteable — people are pasting them into a chat window while someone talks
at the front of the room.

## Announcing an in-person workshop

For a confirmed session with a workshop overview, add an optional `event`
block to the tutorial front matter. Use quoted ISO timestamps with the
correct Albuquerque UTC offset. The following illustrates the format only.

```yaml
event:
  start: "2027-02-10T12:00:00-07:00"
  end: "2027-02-10T12:50:00-07:00"
  address: "Replace with the confirmed street address, city, state and ZIP"
```

Keep these times consistent with the displayed date and time. The overview
uses the existing location field for the room. It displays the address and
includes event metadata through the meeting day. Remove the block if the
event is canceled.
