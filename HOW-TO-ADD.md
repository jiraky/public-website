# Adding a publication

1. Copy the PDF into `papers/`, named `{Venue}-{FirstAuthorSurname}{year}-{First_five_title_words}.pdf`, without accents or apostrophes.
2. Add an entry to `papers/bibliography.bib`.
3. Commit and push both. The home, research and full bibliography pages update themselves.

Academic paper:

    @article{Zago2027-Example,
      author  = {Zago, Mattia and Gil Pérez, Manuel},
      title   = {{Title of the paper}},
      journal = {Journal name},
      volume  = {1},
      pages   = {1--10},
      year    = {2027},
      month   = {3},
      doi     = {10.0000/example},
      file    = {papers/JournalName-Zago2027-Title_of_the_paper.pdf}
    }

Notiziario article (recognised by the journal name):

    @article{Zago2027-Article,
      author   = {Mattia Zago},
      title    = {{Titolo dell'articolo}},
      journal  = {Notiziario Ordine degli Ingegneri di Verona e Provincia},
      number   = {167},
      year     = {2027},
      month    = {January--March},
      pages    = {11--13},
      abstract = {Short summary in English.},
      language = {italian},
      file     = {papers/NotiziarioIngVR-Zago2027-Titolo_dellarticolo.pdf}
    }

Notes:

- `month` sets the order within a year. Use a number (3) or a name (mar); for the Notiziario, the month range.
- Optional: `venue` (replaces the printed venue line), `filelabel` (e.g. Slides), `url` (repository link),
  `category` (`code`, `dataset` or `talk`).
- File names are case-sensitive on GitHub Pages.
- To preview on your computer, run `python3 -m http.server` in the site folder and open
  http://localhost:8000. Opening the HTML file directly will not load the lists.
