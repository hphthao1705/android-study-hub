// Tìm kiếm trong tên chủ đề, tên bài và toàn bộ nội dung bài. Không phân biệt hoa/thường và dấu tiếng Việt.
import { coursesRepository } from './data/courses-repository.js';

const MAX_LESSONS = 40;
const SNIPPET_BEFORE = 50;
const SNIPPET_LENGTH = 180;

let index = null; // dựng ở lần tìm đầu tiên

const clean = s => (s || "").normalize("NFC").replace(/\s+/g, " ").trim();

// Bỏ dấu và viết thường, giữ nguyên độ dài để vị trí khớp dùng được cho chuỗi gốc
function fold(s) {
  let out = "";
  for (let i = 0; i < s.length; i++) {
    const c = s[i].normalize("NFD")[0];
    out += c === "đ" || c === "Đ" ? "d" : c.toLowerCase()[0];
  }
  return out;
}

// Từ ngắn (tối đa 3 ký tự) phải khớp trọn từ, riêng từ đang gõ dở ở cuối chỉ cần khớp đầu từ;
// nếu không "bo nho" sẽ khớp cả "Boolean". Từ dài khớp ở bất kỳ đâu, ví dụ "player" trong "ExoPlayer".
function toPattern(term, isLast) {
  const source = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  if (term.length > 3) return new RegExp(source, "g");
  return new RegExp(`(?<![a-z0-9])${source}${isLast ? "" : "(?![a-z0-9])"}`, "g");
}

const has = (text, re) => text.search(re) >= 0;
const count = (text, re) => (text.match(re) || []).length;

function htmlToText(html) {
  const tpl = document.createElement("template"); // không tải ảnh, không chạy script
  // Thêm khoảng trắng sau thẻ khối để chữ của hai ô/hai dòng không dính nhau
  tpl.innerHTML = html.replace(/<\/(p|li|td|th|h\d|div|pre|tr)>|<br\s*\/?>/gi, "$& ");
  tpl.content.querySelector("h1")?.remove(); // tên bài đã có sẵn trong kết quả
  return clean(tpl.content.textContent);
}

function buildIndex() {
  return coursesRepository.map(course => ({
    course,
    folded: fold(clean(`${course.title} ${course.description} ${course.category}`)),
    foldedTitle: fold(clean(course.title)),
    lessons: course.lessons.map(lesson => {
      const text = htmlToText(lesson.content);
      return { course, lesson, text, body: fold(text), title: fold(clean(lesson.title)), badge: fold(clean(lesson.badge)) };
    }),
  }));
}

function scoreLesson(entry, courseTitle, { terms, phrase }) {
  if (!terms.every(t => has(entry.title, t) || has(entry.badge, t) || has(entry.body, t) || has(courseTitle, t))) return 0;
  let score = 1;
  if (has(entry.title, phrase)) score += 100;
  for (const t of terms) {
    if (has(entry.title, t)) score += 30;
    if (has(entry.badge, t)) score += 15;
    score += Math.min(count(entry.body, t), 10);
  }
  if (terms.length > 1 && has(entry.body, phrase)) score += 20;
  return score;
}

function snippetFor(entry, { terms, phrase }) {
  const hit = [phrase, ...terms].map(re => entry.body.search(re)).find(i => i >= 0) ?? 0;
  let start = Math.max(0, hit - SNIPPET_BEFORE);
  if (start > 0) start = entry.text.indexOf(" ", start) + 1; // bắt đầu ở đầu một từ
  const end = start + SNIPPET_LENGTH;
  return (start > 0 ? "… " : "") + entry.text.slice(start, end).trim() + (end < entry.text.length ? " …" : "");
}

export function search(query, courseFilter = () => true) {
  const phrase = fold(clean(query));
  const words = [...new Set(phrase.split(" ").filter(Boolean))];
  if (!words.length) return { match: null, courses: [], lessons: [] };
  const match = { phrase: toPattern(phrase, true), terms: words.map((w, i) => toPattern(w, i === words.length - 1)) };

  index ??= buildIndex();
  const pool = index.filter(e => courseFilter(e.course));
  const lessons = pool
    .flatMap(e => e.lessons.map(l => ({ ...l, score: scoreLesson(l, e.foldedTitle, match) })))
    .filter(l => l.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, MAX_LESSONS)
    .map(l => ({ course: l.course, lesson: l.lesson, snippet: snippetFor(l, match) }));
  const courses = pool.filter(e => match.terms.every(t => has(e.folded, t))).map(e => e.course);
  return { match, courses, lessons };
}

export function escapeHtml(s) {
  return s.replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
}

// Trả về HTML đã escape, các đoạn khớp nằm trong <mark>
export function highlight(raw, { terms, phrase }) {
  const text = clean(raw);
  const folded = fold(text);
  const hit = new Uint8Array(text.length);
  // Có nguyên cụm thì chỉ tô cụm đó, không thì tô từng từ
  for (const re of has(folded, phrase) ? [phrase] : terms) {
    for (const m of folded.matchAll(re)) hit.fill(1, m.index, m.index + m[0].length);
  }
  let html = "";
  for (let i = 0; i < text.length;) {
    let j = i;
    while (j < text.length && hit[j] === hit[i]) j++;
    const part = escapeHtml(text.slice(i, j));
    html += hit[i] ? `<mark>${part}</mark>` : part;
    i = j;
  }
  return html;
}
