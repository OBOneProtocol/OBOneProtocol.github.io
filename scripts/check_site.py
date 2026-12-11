#!/usr/bin/env python3
"""Basic checks for the static site. Standard library only.

Run from anywhere:  python3 scripts/check_site.py
Exits 1 if any problem is found, 0 otherwise.

Checks:
  - every internal href/src points at a file that exists
  - every same-page #fragment link has a matching id, and ids are unique
  - resume.pdf was printed on or after resume_updated in data/resume.json
  - no "in review" line names a pull request the site also lists as merged
  - data/stats.json matches the merged list on index.html
  - sitemap.xml only lists pages that exist
"""
import json
import os
import re
import sys
from html.parser import HTMLParser
from urllib.parse import urlsplit, unquote

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PAGES = ["index.html", "resume.html", "404.html"]
SITE = "https://oboneprotocol.github.io/"
PR_URL = re.compile(r"github\.com/([\w.-]+)/([\w.-]+)/pull/(\d+)")

problems = []


def problem(msg):
    problems.append(msg)


class Page(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.base = None
        self.refs = []          # (line, attr value)
        self.ids = []           # (line, id)
        self.sections = []      # (heading text, [pr keys]) for index.html
        self._in_sub3 = False
        self._h3_text = ""
        self.cards = []         # (section heading, card h3 text)
        self._in_h3 = False
        self._card_h3 = ""

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        line = self.getpos()[0]
        if tag == "base" and a.get("href"):
            self.base = a["href"]
        if a.get("id"):
            self.ids.append((line, a["id"]))
        for key in ("href", "src"):
            if a.get(key) and not (tag == "base" and key == "href"):
                self.refs.append((line, a[key]))
        if tag == "h3":
            if "sub3" in (a.get("class") or "").split():
                self._in_sub3 = True
                self._h3_text = ""
            else:
                self._in_h3 = True
                self._card_h3 = ""
        if tag == "a" and a.get("href") and self.sections:
            m = PR_URL.search(a["href"])
            if m:
                key = (m.group(2).lower(), int(m.group(3)))
                if key not in self.sections[-1][1]:
                    self.sections[-1][1].append(key)

    def handle_endtag(self, tag):
        if tag == "h3" and self._in_sub3:
            self._in_sub3 = False
            self.sections.append((self._h3_text.strip().lower(), []))
        elif tag == "h3" and self._in_h3:
            self._in_h3 = False
            if self.sections:
                self.cards.append((self.sections[-1][0], self._card_h3.strip()))

    def handle_data(self, data):
        if self._in_sub3:
            self._h3_text += data
        if self._in_h3:
            self._card_h3 += data


def parse(name):
    p = Page()
    with open(os.path.join(ROOT, name), encoding="utf-8") as f:
        text = f.read()
    p.feed(text)
    return p, text


def is_external(ref):
    s = urlsplit(ref)
    return bool(s.scheme or s.netloc) and not ref.startswith(SITE)


def check_links(name, page):
    seen = {}
    for line, i in page.ids:
        if i in seen:
            problem(f"{name}:{line}: duplicate id '{i}' (first at line {seen[i]})")
        else:
            seen[i] = line
    for line, ref in page.refs:
        if ref.startswith(("mailto:", "tel:", "data:", "javascript:")) or is_external(ref):
            continue
        if ref.startswith(SITE):
            ref = "/" + ref[len(SITE):]
        s = urlsplit(ref)
        if not s.path:
            if s.fragment and s.fragment not in seen:
                problem(f"{name}:{line}: link '#{s.fragment}' has no matching id")
            continue
        path = unquote(s.path)
        if path.startswith("/"):
            target = os.path.join(ROOT, path.lstrip("/"))
        elif page.base == "/":
            target = os.path.join(ROOT, path)
        else:
            target = os.path.join(ROOT, os.path.dirname(name), path)
        if os.path.isdir(target):
            target = os.path.join(target, "index.html")
        if not os.path.isfile(target):
            problem(f"{name}:{line}: '{ref}' points at a missing file")


def pdf_created(path):
    """Date the PDF was printed, from its /CreationDate entry (YYYY-MM-DD), or None."""
    with open(path, "rb") as f:
        m = re.search(rb"/CreationDate\s*\(D:(\d{4})(\d{2})(\d{2})", f.read())
    return "-".join(g.decode() for g in m.groups()) if m else None


def check_resume_pdf():
    """resume.pdf must be printed on or after data/resume.json's resume_updated,
    the date resume.html last changed. Both dates are committed or embedded in the
    file, so the result does not depend on file times or git history."""
    pdf = os.path.join(ROOT, "resume.pdf")
    meta = os.path.join(ROOT, "data", "resume.json")
    if not os.path.isfile(pdf):
        problem("resume.pdf is missing")
        return
    if not os.path.isfile(meta):
        problem("data/resume.json is missing")
        return
    with open(meta, encoding="utf-8") as f:
        updated = str(json.load(f).get("resume_updated", ""))
    if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", updated):
        problem("data/resume.json: 'resume_updated' must be a YYYY-MM-DD date")
        return
    created = pdf_created(pdf)
    if created is None:
        problem("resume.pdf has no creation date")
    elif created < updated:
        problem(f"resume.pdf was printed {created}, before resume.html changed "
                f"({updated}): print it again from resume.html")


def check_review_lines(index, texts):
    merged, review = set(), set()
    for heading, keys in index.sections:
        if "merged" in heading:
            merged.update(keys)
        elif "review" in heading:
            review.update(keys)
    for key in sorted(merged & review):
        problem(f"index.html: {key[0]} #{key[1]} is listed both as merged and in review")
    repos = {}
    for repo, num in merged | review:
        repos.setdefault(repo, set()).add(num)
    for name, text in texts.items():
        for n, line in enumerate(text.splitlines(), 1):
            m = re.search(r"in review", line, re.I)
            if not m:
                continue
            # Only look at what follows "in review", up to the end of that sentence.
            tail = re.split(r"[.;](?:\s|<|$)", line[m.end():], maxsplit=1)[0]
            low = tail.lower()
            for repo, nums in repos.items():
                if not re.search(r"(?<![\w-])" + re.escape(repo) + r"(?![\w-])", low):
                    continue
                done = merged_nums(merged, repo)
                named = {int(x) for x in re.findall(re.escape(repo) + r"[^#\d]{0,20}#(\d+)", low)}
                named |= {int(u.group(3)) for u in PR_URL.finditer(tail)
                          if u.group(2).lower() == repo}
                # Without a PR number, flag the project only if every one of its
                # pull requests on the site is merged.
                hits = named & done if named else (nums if nums <= done else set())
                for num in sorted(hits):
                    problem(f"{name}:{n}: 'in review' line mentions {repo} #{num}, "
                            "which the site lists as merged")


def merged_nums(merged, repo):
    return {num for r, num in merged if r == repo}


def check_stats(index):
    path = os.path.join(ROOT, "data", "stats.json")
    if not os.path.isfile(path):
        problem("data/stats.json is missing")
        return
    with open(path, encoding="utf-8") as f:
        data = json.load(f)
    if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", str(data.get("as_of", ""))):
        problem("data/stats.json: 'as_of' must be a YYYY-MM-DD date")
    # Count only pull requests opened by me: co-authored cards are listed but not counted.
    mine = set()
    for heading, keys in index.sections:
        if "merged" in heading:
            mine.update(keys)
    coauthored = set()
    for heading, title in index.cards:
        if "merged" in heading and "co-author" in title.lower():
            m = re.match(r"([\w.-]+) #(\d+)", title)
            if m:
                coauthored.add((m.group(1).lower(), int(m.group(2))))
    mine -= coauthored
    want = {"merged": len(mine), "repos": len({r for r, _ in mine})}
    for k, v in want.items():
        if data.get(k) != v:
            problem(f"data/stats.json: '{k}' is {data.get(k)!r} but the merged list "
                    f"on index.html gives {v}")


def check_sitemap():
    path = os.path.join(ROOT, "sitemap.xml")
    if not os.path.isfile(path):
        problem("sitemap.xml is missing")
        return
    with open(path, encoding="utf-8") as f:
        for loc in re.findall(r"<loc>([^<]+)</loc>", f.read()):
            rel = loc[len(SITE):] if loc.startswith(SITE) else None
            if rel is None:
                problem(f"sitemap.xml: {loc} is not on {SITE}")
                continue
            target = os.path.join(ROOT, rel or "index.html")
            if not os.path.isfile(target):
                problem(f"sitemap.xml: {loc} has no matching file")


def main():
    texts, parsed = {}, {}
    for name in PAGES:
        parsed[name], texts[name] = parse(name)
        check_links(name, parsed[name])
    check_resume_pdf()
    check_review_lines(parsed["index.html"], texts)
    check_stats(parsed["index.html"])
    check_sitemap()
    for p in problems:
        print("FAIL", p)
    print(f"{len(problems)} problem(s) in {len(PAGES)} pages")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
