# AI Workbench

Amaranth's research examples, workshops, self-paced tutorials and brown bag series at the University of New Mexico.

The site lives at [AI Workbench](https://amaranth.unm.edu/ai-workbench/).

## Edit and preview

Copy `research/_sketch-template.md` to a new Markdown file in `research/`. Keep its existing field set, use the site's includes, and follow [STYLE-GUIDE.md](STYLE-GUIDE.md). Images and PDFs stay in `research/images/` and `research/pdfs/`.

Run `bundle install` if needed, then:

```sh
bundle exec jekyll serve --port 4004
```

Open http://localhost:4004/ai-workbench/. Build with `LANG=en_US.UTF-8 LC_ALL=en_US.UTF-8 bundle exec jekyll build`.

This is a standalone Jekyll site. It has its own configuration, assets, includes, layouts, search index, tags, navigation, and contribution guide. It does not depend on the AI Sketchbook source folder.

## Workshops and tutorials

Edit workshop events in `workshops/`, practice files and procedures in
`tutorials/`, and documented examples in `research/`. Each event links to
its materials. Follow the [maintenance guide](MAINTAINING.md) and
[session style guide](SESSION-STYLE.md) for page fields.
The `sessions/` and `series/` routes keep old links working. Edit tutorial
source in `tutorials/` and keep original direct download paths available.

The retired `reliable-ai` site serves compatibility redirects and old direct file links. Keep new content here. When changing a previously published address, preserve its Workbench URL and update any applicable old redirect to point directly to the new destination.

For classroom activities and assignments, visit [AI Sketchbook](https://amaranth.unm.edu/ai-sketchbook/).
