# zagomattia.it

Personal website of **Mattia Zago**, Cyber Security Engineer, Ph.D. in Computer Science specializing in Cyber Security and Artificial Intelligence.

Live site: <https://www.zagomattia.it> · Agent-friendly version: [`llms.txt`](llms.txt) and [`site.md`](site.md)

## What’s here

A static site with no build step, cookies, analytics or external scripts, served by GitHub Pages.

| Path | Content |
|---|---|
| `index.html` | About, education, certifications, latest publications |
| `research.html` | Research areas, Ph.D. thesis, latest papers, datasets and code |
| `publications.html` | Full publication list by year |
| `privacy-policy.html` | Privacy policy |
| `papers/` | PDFs and `bibliography.bib` |
| `assets/css/`, `assets/js/` | Own stylesheet and scripts, with no libraries or framework |
| `assets/fonts/` | Play typeface and its licence |
| `assets/img/` | Profile photo, logos and background images |
| `llms.txt`, `site.md` | Markdown version for AI agents |

## Publications

`papers/bibliography.bib` is the single source. `assets/js/publications.js` reads it in the browser and builds every list, so adding a publication means committing the PDF and its BibTeX entry. See [HOW-TO-ADD.md](HOW-TO-ADD.md).

## Run locally

    python3 -m http.server

Then open <http://localhost:8000>. The publication lists don’t load from a `file://` address.

## Keeping the Markdown version current

Publications need nothing extra, because `site.md` points to the BibTeX file. When you change text in the HTML pages, make the same change in `site.md`.

## Rights

This repository is public, but it is **not** open source as a whole.

- Text, photo, logos and site-specific content: © Mattia Zago, all rights reserved.
- Papers and articles in `papers/`: rights remain with their authors and publishers. Each is subject to its own licence or self-archiving terms.
- The Play typeface is licensed under the SIL Open Font License 1.1 (see `assets/fonts/LICENSE-Play.txt`).
