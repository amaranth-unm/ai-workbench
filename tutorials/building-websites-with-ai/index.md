---
title: Build a Website You Can Maintain
presenter: Allie Love
layout: tutorial
tutorial_order: 6
seo-title: "How to Build a Website with Xanthan, GitHub Pages and AI | AI Workbench"
available: 2026-11-18
summary: "Make a portfolio website from a template, ask AI to help with a change, and learn how to check and undo edits yourself."
thumbnail: "/assets/images/stradanus-press-1600.jpg"
card:
  takeaway: "Make a project page you know how to update yourself."
  steps:
    - "Preview changes to type, color, and layout."
    - "Write down the site’s rules and review changes before accepting them."
  setup: "Start with a GitHub account and a browser. The guide walks you through making a practice site."
header-image: "/assets/images/stradanus-press-1600.jpg"
header-tier: section
header-filter: etching
header-position: center right
header-opacity: 0.18
header-title: Build a Website You Can Maintain
header-subtitle: "Start from a working template and ask AI for changes in plain language. Then have it explain each change, so the site stays yours."
header-caption: "Jan van der Straet (Stradanus), <i>Impressio Librorum</i>, from <i>Nova Reperta</i>, engraved by Joannes Galle. Museum Plantin-Moretus, public domain."
tags: [websites, publishing]
workshop_mode: true
start_label: Get set up
---

{% include nav/scrollspy-toc.html %}

Start with a small portfolio site and change one thing by hand. Then ask AI to make a change you can read and check. You can do the exercises in a browser, even if you’ve never opened a website’s files before.
{: .lead}

## See a real AI edit proposal
{: #see-a-real-ai-edit-proposal .practice-anchor}

For the workshop, we gave ChatGPT the file that controls how a Xanthan portfolio looks. We described the type on a reference site, then asked for the lines we’d need to change and where they belonged. Here’s part of the proposal.

{% include demo.html id="websites-typography-reply" %}

The first line tells the browser where to get the fonts. The next three tell the site where to use them. ChatGPT said it couldn’t confirm the reference site’s fonts, so it proposed its own pairing. On our site we’d check a heading, a paragraph, and the navigation after applying it. The [full request and walkthrough](#step-3) show how to get from a reply like this to a change you can see.

## 1. Getting set up
{: .step #introduction}

### Accounts and tools
{: #what-youll-need-to-follow-along .practice-anchor}

- A browser and a free [GitHub account](https://github.com/). GitHub stores your files. GitHub Pages turns those files into a website.
- A practice site. Use the starter’s sample material while you learn. The site and its files will be public.
- A chat tool that can read text for [the typography exercise](#step-3). Connecting it to GitHub is optional.

Keep two tabs open as you work. One will show your **repository**, the folder of site files on GitHub. The other will show the **published site**, the pages visitors see.

### Open a working starter site
{: #step-1 .practice-anchor}

1. Sign in to GitHub. Open [Xanthan’s starter sites](https://xanthan-web.github.io/docs/getting-started/templates), find **Portfolio**, and choose **Start with this one**. The template gives you sample pages you can edit.
2. Follow the link to the template repository. Choose **Use this template**, then **Create a new repository**. Select your own account as the owner, give it a name such as `my-portfolio`, choose **Public**, and finish creating it. Make your changes in this new copy.
3. In your repository’s **Code** tab, open `_config.yml` and click the pencil icon. This file holds settings for the whole site. Find `baseurl:` and set it to `baseurl: /my-portfolio`, using your repository’s actual name after the slash. If you chose the special name `YOUR-USERNAME.github.io`, leave `baseurl:` empty. Click **Commit changes…** and save the change directly to `main` in your practice repository. A *commit* is a saved change with a message explaining what you did.
4. Open **Settings → Pages**. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/(root)`, and save. A *branch* is a version of the files. Here, `main` is the version GitHub Pages will publish.
5. Open the **Actions** tab and wait for the Pages deployment to pass. Return to **Settings → Pages** and open the site address shown there. A site called `my-portfolio` under the account `your-username` will normally open at `https://your-username.github.io/my-portfolio/`. Try a navigation link and check that the page has its styles and images.

If the page opens but its links, styles, or images are broken, check the spelling of `baseurl` against your repository name, including the leading slash. If the page hasn’t appeared yet, check the **Actions** tab for a build still running or a failed build. [See Xanthan’s full setup guide](https://xanthan-web.github.io/docs/getting-started/).

## 2. Make the first edit yourself
{: .step #step-2}

1. Open your practice site in one tab and your repository’s **Code** tab in another. In the repository, click `index.md`, the file for the homepage, then click the pencil icon.
2. Scroll past the opening block between two lines of `---`. This block is called *front matter* and holds the page’s settings. In the text below, find the paragraph starting “This is your homepage”. Replace its first sentence with something you’ll recognize, such as “Welcome to my practice portfolio.”
3. Click **Commit changes…**, write a short message such as `Change the homepage introduction`, and commit to `main` in your practice repository. Once the build passes under **Actions**, reload the published site and look for your sentence. [See the GitHub file editor](https://docs.github.com/en/repositories/working-with-files/managing-files/editing-files).

You just changed what the page **says**. To see where the site controls how it **looks**, find `theme_css:` in `_config.yml`. It names the stylesheet the site uses. In the file list, open `assets`, then `css`, then `themes`, and find the file with that name and a `.css` ending. The workshop used `simple-theme.css`. If your practice site has that file and no theme is selected, set `theme_css: simple-theme` in `_config.yml` and commit. Open the theme file and look for a font or a color. [See how Xanthan selects a theme](https://xanthan-web.github.io/docs/reference/themes).

## 3. Ask for one type change
{: .step #step-3}

In GitHub, open your theme file and copy its text into a new chat, or download it and attach it. Choose a site whose type you like and describe one feature in your own words, such as serif headings or more space between lines. Give the AI your stylesheet and ask it to explain a change to that file. The request below is the one from the [recorded example](#see-a-real-ai-edit-proposal). Adapt the site address and file path if yours differ.

{% include prompt.html id="websites-copy-typography-example" %}

If you can see where the proposed lines go, edit those lines in your practice site. If you’d have to guess, ask for the complete file in the same chat.

{% include prompt.html id="websites-complete-file" %}

Open the same stylesheet in GitHub and click the pencil. If you paste a complete replacement, keep the original open in another tab so you can compare the two before you commit. Look for the requested font changes and check a setting you expected to keep, such as the background color. After the practice site rebuilds, compare the heading, body text, and navigation at desktop and phone widths. If a change has an unexpected effect, go back to the editor and restore the previous lines. GitHub’s **History** on the file page lets you find them. [Read the longer recorded typography exchange](extended-exercises.html#step-3).

## 4. Let the AI propose an edit in the repository
{: .step #step-4}

Once you can check an edit yourself, try putting the next change on a separate branch. A **pull request** is a page on GitHub where you can compare that proposal with `main` and decide whether to bring it in.

**In your browser** you can edit one file with the pencil as before. In the commit dialog, choose the option to create a new branch and start a pull request. Name the branch for the change, such as `try-new-heading-font`, and click **Propose changes**. Give the proposal a short title, click **Create pull request**, then open **Files changed** to see the comparison. [See GitHub’s pull request walkthrough](https://docs.github.com/en/pull-requests/get-started/pull-request-quickstart).

If you’re **using a connected tool** that can create branches and pull requests, give it the same small job and ask it to work on a separate branch. Use the prompt below and confirm that the pull request on GitHub contains the proposal.

{% include prompt.html id="websites-always-pr" %}

In **Files changed**, GitHub shows added and removed lines side by side or in a single list. That comparison is called a *diff*. Ask for a plain-language explanation of any file you weren’t expecting to see. [See the original workflow and explanation prompt](extended-exercises.html#step-4).

## 5. Set a palette and check it in context
{: .step #step-5}

Pick a mood or reference and ask for a background, a text color, and one accent color for things like links. If you’re working in a plain chat, paste the theme file as you did in Step 3 and ask for its proposed changes. Try one palette on your practice site. Read a paragraph, find a link and a button, and press Tab to see where the keyboard focus lands. Check that you can still read a long title at phone width.

{% include prompt.html id="websites-palette-example" %}

[Compare the prepared palette example](extended-exercises.html#step-5).

## 6. Add a project using the existing design
{: .step #step-6}

First change a card that’s already on the homepage. In GitHub, open the page the card links to, such as `research.md` in the portfolio starter. In its front matter, change the sentence after `summary:`. Commit the change to your practice site and reload after it builds. The page’s summary supplies the card’s text, so you can change the card by editing the page.

For a new card, use that page as the example you give to AI. Ask it to create a separate page called `fieldwork.md` with a title and summary of your choosing. Check for `homepage: true` in its front matter, which tells the portfolio to make a card from it. In a plain chat, ask for the complete contents, then use **Add file → Create new file** in your repository to paste them into `fieldwork.md`. If the example has a `permalink:`, that’s its custom address. Give the new page its own or leave the field out so it gets the address from its filename.

{% include prompt.html id="websites-new-card" %}

Check that the card points to the right page, its image has useful alt text and its title fits on a phone. If several cards duplicate the same structure, try the [reusable card exercise](extended-exercises.html#a-reusable-project-card). The [extended exercise](extended-exercises.html#step-6) also includes scroll and reduced-motion examples.

## 7. Write the site’s rules down once
{: .step #step-7}

Look for `AGENTS.md` in the main file list of the starter. It’s a plain-text page of instructions for people or tools working on the site. Add a few sentences in the part about your own site. Say who will read it, how you want it to sound, and which files the tool should ask about before editing. In a plain chat, paste those rules with your next request. Try a small change and see whether the suggestion follows them.

{% include prompt.html id="websites-agent-instructions" %}

[Compare with the prepared site instructions](extended-exercises.html#step-7).

## 8. Review before accepting changes
{: .step #step-8}

1. In your repository, open **Pull requests**, select the proposal, and click **Files changed**. Find the line you asked to change, then scan the remaining files. Ask for an explanation or a correction if something surprises you.
2. If your setup gives you a branch preview, use it to follow the new link, tab through the page, and check the phone layout. In the browser-only exercise, use the practice site to test changes. Its normal GitHub Pages address shows `main`, so keep a real site’s changes in review until you have a way to see them separately.
3. When you’re ready to keep the change on your practice site, click **Merge pull request** and **Confirm merge** on GitHub. Wait for the Pages build and reload the site to check the result. You can also close a pull request to set the proposal aside.

## 9. Decide what to delegate
{: .step #step-9}

Pick your next change. Write one acceptance criterion you can test, such as “this card opens the project and its title fits at phone width.” Decide whether to edit it by hand, ask for a proposal in chat or have the tool send a change for review.

## Takeaways
{: .step #takeaways}

Keep changes small enough to understand and verify. Start with the existing structure and keep a preview beside your diff. The [extended exercises](extended-exercises.html) preserve the instructions and examples for the larger changes.

{% include tutorials/earlier-bookmarks.html %}
