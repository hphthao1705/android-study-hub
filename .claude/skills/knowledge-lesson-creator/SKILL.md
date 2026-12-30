---
name: knowledge-lesson-creator
description: Distill large amounts of raw information (long notes, articles, docs, transcripts, chat answers, screenshots) into one concise Vietnamese lesson and add it to this site (Thao's Garden) as a lesson object in a js/courses/*.js course file. Use when the user pastes or sends a lot of content and asks to condense it or turn it into a lesson (e.g., "rút gọn thành lesson", "tạo lesson từ nội dung này", "lưu kiến thức này vào web", "thêm 1 lesson về ..."). Also use it whenever a lesson, course or category is added or renamed: its naming rules and check script apply to every new name.
---

# Knowledge Lesson Creator

Turn raw material from the user into **one** short, scannable Vietnamese lesson (2 to 5 minutes to read) and wire it into the site. The site is a zero-build static SPA: every lesson is an HTML string inside a course module, not a Markdown file.

## Where lessons live

- `js/courses/<course>.js`: one module per course. It exports a course object (`id`, `title`, `category`, `icon`, `badge`, `description`, `lessons: [...]`; `icon` is a [Lucide](https://lucide.dev/icons) icon name such as `database`, `badge` is the content-level tag on the card, and `category` decides the home page group) and defines local helpers at the top: `header`, `sectionTitle`, `card`, `text`, `code`, `inlineCode`.
- `js/data/courses-repository.js`: imports and lists every course. A new course must be added here.
- `images/<course-id>/`: screenshots for that course.
- `README.md`: the course table (one row per course, listing its topics) and the project-structure tree.

Current categories: Concurrency, Persistence, Media & Streaming, UI & Graphics, AI Tools, Monetization, Build & Release, Developer Tools. Reuse one when it fits. A new category must follow the rules below and get its own color in `js/data/category-theme.js`, plus a home page group in `CATEGORY_GROUPS`. Lesson and course `id`s are part of shared links (`#/<courseId>/<lessonId>`), so never change an existing one.

## Naming conventions

| Field | Rule | Example |
| :--- | :--- | :--- |
| Course `title` | English topic name, 2 to 6 words. Not a bare product name. | `Kotlin Coroutines & Flow`, `Google Play Build & Release` |
| Course `description` | One complete Vietnamese phrase of at most ~75 characters: that is what fits two lines on a 3-column home card without `...`. It must cover all lessons: update it whenever a lesson broadens the course. | `Mô hình kiếm tiền, đặt giá, test mua, refund, RTDN và Retention Offer.` |
| Course `badge` | Content level only: `Chuyên Sâu` (internals, deep dive), `Thực Chiến` (hands-on, console/ops), `Mẹo Hay` (quick tips). | |
| Course `status` | Optional. `"draft"` while a course has only placeholder lessons; the card then shows `Đang biên soạn`. Never use the badge for status. | |
| Category | English, 1 to 3 words, at most 18 characters, Title Case, `&` allowed. A broad field, not a product. Needs an entry in `CATEGORY_ACCENTS` with a hue no other category uses. | `Concurrency`, `Media & Streaming` |
| Lesson `title` | **Short name: at most 25 characters** (one line in the sidebar). Vietnamese by default; use the standard English term when Vietnamese has no natural equivalent. Sentence case: capitalize only the first word, proper nouns and technical terms. Exactly the same text in `title` and `header(...)`. See "Short lesson titles" below. | `Đặt giá khi test`, `Git revert` |
| Lesson `badge` | Always English, even when the title is Vietnamese: a group tag of 1 to 2 words (at most ~16 characters), identical to the tag in `header(...)`. A broader group than the title: never the title itself, a translation of it, the category, or a level word. | `QC Testing`, `Backend`, `Security` |
| Lesson `section` | Optional. Names a collapsible sidebar part, 1 to 3 words. Use it once a course has about 8 lessons: then every lesson in the course needs one, and lessons of a section must be next to each other. | `Flow`, `Giá & test mua` |
| Lesson order | The order a reader would do things in (e.g. name the build before uploading it). Renumber `num` and `header(...)` when reordering. | |

## Short lesson titles

A lesson title names the topic only. Everything else goes to the subtitle (the `subtitle` argument of `header(num, tag, title, subtitle)`) and `desc`.

- At most 25 characters. Aim for 2 to 4 words.
- Do not list contents with `&`, `vs`, commas: keep the one or two key terms.
- Do not repeat the course name ("Room Database: ...", "... trên Google Play", "HLS trên Android: ...").
- No implementation detail (`Integer.MIN_VALUE`, "debug theo response code"), no translation in parentheses, no question form, no `:` sub-title.
- Do not open with a generic verb ("Cấu hình & ...", "Cách ...", "Tìm hiểu ..."): start with the topic.
- The sidebar shows the badge under the title, so the title must not say the same thing as the badge.

| Too long | Short |
| :--- | :--- |
| Testing tracks: Internal, Closed, Open & Internal app sharing | Testing tracks |
| QC không mua được Non-consumable: debug theo response code | Lỗi mua Non-consumable |
| "Multi-quantity unavailable over USD 100" nghĩa là gì? | Cảnh báo Multi-quantity |
| Biến label & kỹ thuật bitmasking Integer.MIN_VALUE | Biến label & bitmasking |
| HLS trên Android: Media3 ExoPlayer & Adaptive Bitrate | ExoPlayer & ABR |
| Cấu hình & kiểm tra webhook RTDN | Webhook RTDN |
| Exception Transparency (minh bạch ngoại lệ) | Exception Transparency |
| Room Database: từ nền tảng đến kiến trúc Senior | Tổng quan Room & SQLite |

## Check names

Run this from the repo root after adding or renaming a lesson, course or category, and fix every `ERROR` before reporting the work as done (`WARN` lines are judgment calls: mention them to the user):

```bash
python .claude/skills/knowledge-lesson-creator/scripts/check_names.py
```

It checks lesson title length and form, badge overlap, course description length (home card), course badge level, that every category is short and has a color and a home page group, and that lesson sections are complete and not split.

If the script is missing or Python is not available (for example in a chat or sandbox without the repo), check the names by hand against the table above and tell the user the script was not run. The same goes for the preview in step 8: name every check you could not run, and never report it as passed.

## Steps

1. **Distill the input**
   - Read all of it. Keep only core concepts, mechanisms, rules, commands and takeaways; drop repetition and filler.
   - Stay faithful to the source. Do not add topics the user did not give. If something in the source looks wrong or outdated, say so to the user instead of silently changing it.

2. **Pick the course**
   - Add the lesson to the existing course that matches the topic. Read that file first and copy its helpers and markup style exactly.
   - Only create a new course when nothing fits. Then copy the helper block from a similar course, pick a Lucide `icon` name and reuse an existing `badge` where one fits; if the course introduces a new `category`, add its color to `CATEGORY_ACCENTS` in `js/data/category-theme.js` (otherwise it falls back to indigo) and put it in one of the `CATEGORY_GROUPS` there (otherwise it lands in "Khác"), register it in `courses-repository.js`, and add it to both README sections.

3. **Write the lesson object** (append to `lessons`, next `num`, zero-padded):
   ```js
   {
     id: "kebab-case-id",
     num: "03",
     section: "Flow",              // only if the course already uses sections
     badge: "Git",                 // English group tag, 1 to 2 words
     title: "Git revert",          // standard term, so English; otherwise Vietnamese. Sentence case
     desc: "One sentence: what the reader will be able to do.",
     content: `
       <div class="space-y-8">
         ${header("03", "Git", "Git revert", "One-line subtitle.")}
         <section class="space-y-4">
           ${sectionTitle(1, "...")}
           <div class="${card}"> ... </div>
         </section>
       </div>
     `
   }
   ```
   - **Title**: follow "Short lesson titles" above: at most 25 characters (examples: "Git revert", "Webhook RTDN", "Đặt giá khi test"). Use the same text in `title` and in `header(...)`.
   - **Sections**, numbered with `sectionTitle`, roughly:
     1. The problem or overview (1 to 2 sentences).
     2. The key ideas: bullets, numbered steps, or a comparison table.
     3. Example or code: the shortest working snippet, or the user's real case.
     4. Pitfalls / notes.
     5. Quick reference (`Ghi nhớ nhanh` or a command list), 2 to 5 bullets.
   - Keep technical terms in English (Coroutines, StateFlow, merge commit) and explain them in Vietnamese.
   - No paragraph longer than 3 to 4 lines: switch to bullets or a table.

4. **Markup building blocks** (copy from the course file; these are the ones in use):
   - The page itself renders the breadcrumb and the chips row (`Chuyên Đề <num>`, lesson `badge`, reading time) from the lesson object, so `header(...)` only outputs the title and subtitle. Never hard-code those chips in `content`.
   - Shared classes, styled in `css/styles.css` and `css/garden.css` with the course's category color (`--accent`): `lesson-header`, `lesson-title`, `lesson-subtitle`, `section-title`, `section-num`, `lesson-card` (glass card: use `${card}`). Do not use per-course Tailwind colours for these.
   - Text: `<p class="${text}">`, lists `<ul class="list-disc pl-5 space-y-1.5 ${text}">` / `<ol class="list-decimal ...">`.
   - Code block: `<pre class="${code}"><code>...</code></pre>`. The app wraps every `<pre>` in a frame with a label and a Copy button; the label is guessed (Terminal, PowerShell, Kotlin, Gradle, JSON, XML...). Override it with `<pre data-label="Kotlin · Room setup">`. Inline: `<code class="${inlineCode}">...</code>` (styled globally).
   - Link to another lesson: `<a class="lesson-link" href="#/<course-id>/<lesson-id>">bài 03, Đặt giá khi test</a>`. Never write a bare "Chuyên Đề 03". When lessons are reordered, update the numbers in these links.
   - Tip / warning callout:
     ```html
     <div class="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
       <p class="text-amber-700 dark:text-amber-300 text-sm"><i class="fa-solid fa-lightbulb mr-1"></i> <strong>Lưu ý:</strong> ...</p>
     </div>
     ```
   - Table: wrap in `<div class="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700/50">` with `<table class="w-full text-sm bg-white dark:bg-slate-800/30">`, `thead class="bg-slate-50 dark:bg-slate-800/60"`, rows `class="border-t border-slate-200 dark:border-slate-700/50"`, cells `class="p-3"`.

5. **Images**
   - Use the screenshots the user attached. Copy each into `images/<course-id>/` with a descriptive kebab-case name (the attachment path is shown in the conversation).
   - Place it right after the section it illustrates:
     ```html
     <figure class="space-y-2">
       <img src="images/<course-id>/<name>.png" alt="Vietnamese description of what is on screen" class="w-full rounded-xl border border-slate-200 dark:border-slate-700/50" loading="lazy">
       <figcaption class="text-xs text-slate-500 dark:text-slate-400 text-center">Short caption: where this is / what to notice</figcaption>
     </figure>
     ```
     Add `max-w-2xl mx-auto` to the img class for small or narrow screenshots.
   - Every image needs a meaningful Vietnamese `alt` and a `figcaption`.
   - With no screenshot, do not generate images. Add a diagram only when it really helps, as a small table or inline SVG using the same Tailwind colours.
   - Screenshots often show emails, names or internal URLs. See the checklist in step 9.

6. **Escaping inside the template literal**
   - Backslashes must be doubled (`D:\\`, `"$env:ProgramFiles\\GitHub CLI"`).
   - Write `<` and `>` in code as `&lt;` `&gt;`.
   - In text and code the reader sees, escape a literal `${` as `\${` and a backtick as `` \` `` (for example a Kotlin string template: `"Hello \${name}"`).
   - Do not escape the template's own interpolations: `${header(...)}`, `${sectionTitle(...)}`, `${card}`, `${text}`, `${code}`, `${inlineCode}` must stay as they are, or the page prints them as plain text.

7. **Update docs**
   - `README.md`: add the new topic to the course's row in the course table (short English phrase, key commands in backticks). Keep the row to about two lines: with several new lessons, or when the row is already long, merge related topics into one phrase instead of listing every lesson.
   - If the lesson broadens the course, update the course `description` too.

8. **Verify**
   - Run the name check (see "Check names") and fix every error.
   - Start the `static` preview (`.claude/launch.json`, port 5173). Open `http://localhost:5173/#/<course-id>/<lesson-id>`, check the URL stays on that lesson (a wrong id falls back to another page), there are no console errors, images load (`naturalWidth > 0`), and the lesson renders. Take a screenshot.

9. **Commit only when the user asks.** Use the repo style: `docs(<course-id>): add lesson on <topic>`, with a short bullet body. The site is public on Netlify, so check the new images and lesson text before `git add`:
   - [ ] No email addresses, real names, avatars or account IDs.
   - [ ] No internal URLs, project IDs, package names or order numbers that are not already public.
   - [ ] No tokens, keys or passwords, including in code samples and terminal output.

   Tell the user about anything you find and let them decide (crop, blur or replace) before committing.

## Gotchas

- One cohesive lesson, not several loosely related ones.
- Keep it short: if the draft is much longer than a nearby lesson, cut further.
- The user may paste an answer from another chat (sometimes duplicated in the paste); use its content, not its wording.
