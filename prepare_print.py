"""Combine the books in navigation order for the existing /print_page/ URL."""

import re
import tomllib
from pathlib import Path

docs = Path("docs")
project = tomllib.loads(Path("zensical.toml").read_text(encoding="utf-8"))["project"]
parts = ["---\nsearch:\n  exclude: true\nhide: [navigation, toc]\n---", "# 全站列印"]

for entry in project["nav"]:
    group, books = next(iter(entry.items()))
    if isinstance(books, str):
        continue
    parts.append(f"## {group}")
    for book in books:
        source = Path(next(iter(book.values())))
        text = (docs / source).read_text(encoding="utf-8").strip()
        # The print source sits one directory below docs, like each book.
        text = re.sub(r"\]\(([^/()]+\.md)\)", rf"](../{source.parent.as_posix()}/\1)", text)
        parts.append(text)

output = docs / "print_page" / "index.md"
output.parent.mkdir(exist_ok=True)
output.write_text("\n\n".join(parts) + "\n", encoding="utf-8")
