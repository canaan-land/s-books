# s-books

This repository contains detailed information about spiritual books, including:

- Book Titles
- Authors
- Publication Dates
- Tables of Contents
- Page Numbers

The aim is to systematically manage and reference book details.

## Structure

- `docs/`: Directory containing individual book details.

## Usage

Visit the [飛行書卷 - 精要索引](https://canaan-land.github.io/s-books).

## Local preview

Use Python 3.x (3.11 or later) and run these commands from the repository root.

```sh
python -m pip install -r requirements.txt
python prepare_print.py
zensical serve
```

Open http://localhost:8000/. Zensical watches the source pages. Run
`python prepare_print.py` again after editing books or changing the navigation
to refresh the combined print page. The generated Markdown is ignored by Git.

## Build and publish

```sh
python prepare_print.py
zensical build --clean --strict
```

The static site is written to `site/`. Pushes to `main` or `master` run the
same build in GitHub Actions and publish to the root of the `gh-pages` branch.
Keep GitHub Pages configured to deploy from that branch.

When adding a book, update both `docs/index.md` and the navigation in
`zensical.toml`. The navigation determines the print order.
