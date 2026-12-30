"""Check course, category and lesson names against the naming rules in SKILL.md.

Usage (from the repo root):
    python .claude/skills/knowledge-lesson-creator/scripts/check_names.py

Exit code 1 when a rule is broken, so it can gate a commit.
"""
import glob
import io
import re
import sys
import unicodedata

sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding="utf-8")

LESSON_TITLE_MAX = 25
COURSE_DESC_MAX = 75
COURSE_TITLE_MAX_WORDS = 6
CATEGORY_MAX_CHARS = 18
CATEGORY_MAX_WORDS = 3
BADGE_MAX_CHARS = 16
LEVELS = {"Chuyên Sâu", "Thực Chiến", "Mẹo Hay"}
# Generic openers that make a lesson title long without saying more
WEAK_OPENERS = ("cấu hình &", "cấu hình và", "cách ", "giới thiệu về", "tìm hiểu")

FIELD = re.compile(r'^\s*(id|num|section|badge|title|description|category|status):\s*"((?:[^"\\]|\\.)*)"', re.M)


def norm(text):
    text = unicodedata.normalize("NFD", text.lower())
    text = "".join(ch for ch in text if unicodedata.category(ch) != "Mn")
    return re.sub(r"[^a-z0-9]+", " ", text).strip()


def parse(path):
    """Return records in file order: each id: starts a new record."""
    records, cur = [], None
    for key, value in FIELD.findall(open(path, encoding="utf-8").read()):
        value = value.replace('\\"', '"')
        if key == "id":
            cur = {"id": value, "file": path}
            records.append(cur)
        elif cur is not None and key not in cur:
            cur[key] = value
    courses = [r for r in records if "category" in r]
    lessons = [r for r in records if "num" in r]
    return courses, lessons


def main():
    theme = open("js/data/category-theme.js", encoding="utf-8").read()
    accents = set(re.findall(r'^\s*"([^"]+)":\s*"#', theme, re.M))
    grouped = set(re.findall(r'"([^"]+)"', theme.split("CATEGORY_GROUPS = [")[1].split("];")[0]))

    errors, warnings = [], []
    for path in sorted(glob.glob("js/courses/*.js")):
        courses, lessons = parse(path)
        for c in courses:
            where = f"{path} · course {c['id']}"
            cat = c["category"]
            if cat not in accents:
                errors.append(f"{where}: category '{cat}' has no color in CATEGORY_ACCENTS")
            if cat not in grouped:
                errors.append(f"{where}: category '{cat}' is not in any CATEGORY_GROUPS group (it would land in 'Khác')")
            if len(cat) > CATEGORY_MAX_CHARS or len(cat.split()) > CATEGORY_MAX_WORDS:
                errors.append(f"{where}: category '{cat}' is longer than {CATEGORY_MAX_WORDS} words / {CATEGORY_MAX_CHARS} chars")
            if len(c.get("title", "").split()) > COURSE_TITLE_MAX_WORDS:
                warnings.append(f"{where}: course title '{c['title']}' has more than {COURSE_TITLE_MAX_WORDS} words")
            desc = c.get("description", "")
            if len(desc) > COURSE_DESC_MAX:
                errors.append(f"{where}: description is {len(desc)} chars (max {COURSE_DESC_MAX}, it would be cut on the home card)")
            if c.get("badge") not in LEVELS:
                errors.append(f"{where}: course badge '{c.get('badge')}' must be one of {sorted(LEVELS)}")
            course_title_words = set(norm(c.get("title", "")).split()) - {"and", "google", "play"}

        names = [l.get("section") for l in lessons]
        if any(names):
            if not all(names):
                errors.append(f"{path}: some lessons have a section and some do not; give every lesson one")
            starts = [n for i, n in enumerate(names) if i == 0 or n != names[i - 1]]
            for n in sorted({n for n in starts if n and starts.count(n) > 1}):
                errors.append(f"{path}: section '{n}' is split; keep its lessons next to each other")

        for l in lessons:
            title, badge = l.get("title", ""), l.get("badge", "")
            where = f"{path} · lesson {l.get('num')} '{title}'"
            if len(title) > LESSON_TITLE_MAX:
                errors.append(f"{where}: title is {len(title)} chars (max {LESSON_TITLE_MAX}); move details to the subtitle or desc")
            if title.endswith("?"):
                errors.append(f"{where}: title is a question; name the topic instead")
            if "(" in title:
                errors.append(f"{where}: title has a parenthesis; drop the translation or aside")
            if ":" in title:
                warnings.append(f"{where}: title has ':'; usually a sign it lists details")
            if norm(title).startswith(WEAK_OPENERS) or any(norm(title).startswith(norm(w)) for w in WEAK_OPENERS):
                warnings.append(f"{where}: title opens with a generic verb; start with the topic")
            if badge in LEVELS:
                errors.append(f"{where}: lesson badge '{badge}' is a course level word")
            if len(badge) > BADGE_MAX_CHARS:
                warnings.append(f"{where}: badge '{badge}' is longer than {BADGE_MAX_CHARS} chars")
            nb, nt = norm(badge), norm(title)
            if nb and (nb == nt or nt in nb):
                errors.append(f"{where}: badge '{badge}' repeats the title; use a broader group")
            elif nb and len(nb.split()) >= 2 and nb in nt:
                errors.append(f"{where}: badge '{badge}' is part of the title; use a broader group")
            if courses and len(course_title_words) >= 2 and course_title_words <= set(nt.split()):
                warnings.append(f"{where}: title repeats the course name")

    for e in errors:
        print("ERROR  ", e)
    for w in warnings:
        print("WARN   ", w)
    total = sum(len(parse(p)[1]) for p in glob.glob("js/courses/*.js"))
    print(f"\nChecked {total} lessons: {len(errors)} errors, {len(warnings)} warnings.")
    sys.exit(1 if errors else 0)


if __name__ == "__main__":
    main()
