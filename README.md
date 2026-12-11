# oboneprotocol.github.io

Personal site and web resume at https://oboneprotocol.github.io/, served by GitHub Pages from `main`. Plain HTML, CSS and a
little JavaScript. There is no build step.

## Layout

- `index.html`: the home page
- `resume.html`: the web resume; `resume.pdf` is printed from it
- `404.html`: the not-found page
- `css/`, `js/`, `img/`: styles, the small script, images
- `data/resume.json`: `resume_updated`, the date `resume.html` last changed
- `data/stats.json`: dated fallback for the counters when the GitHub API is unavailable
- `scripts/check_site.py`: site checks

## Preview locally

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000/. The counters call the GitHub API from the browser, so
they need a network connection; without one they show the dated numbers in
`data/stats.json`.

## Before committing

```sh
python3 scripts/check_site.py
```

It checks that internal links and assets exist, that ids are unique, that `resume.pdf` was
printed on or after `resume_updated`, that no "in review" line names a pull request listed as
merged, that `data/stats.json` matches the merged list on the home page, and that
`sitemap.xml` only lists real pages. It exits non-zero on any problem. The checks have a
small test file: `python3 -m unittest`.

## Updating the resume PDF

After editing `resume.html`, print it again with headless Chrome:

```sh
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless \
  --no-pdf-header-footer --print-to-pdf=resume.pdf resume.html
```

Open the PDF and check it by eye before committing. Whenever you edit `resume.html`, set
`resume_updated` in `data/resume.json` to that day; the check fails if the PDF's creation date is earlier.

## When a pull request merges

Move its card into the merged list on `index.html`, update the open source line in
`resume.html`, then update `merged`, `repos` and `as_of` in `data/stats.json` and run the
check.
