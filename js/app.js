import { coursesRepository } from './data/courses-repository.js';
import { accentFor, groupFor, GROUP_NAMES } from './data/category-theme.js';
import { search, highlight, escapeHtml } from './search.js';

const SITE_TITLE = "Thao's Garden";

let currentCourseId = "";
let currentLessonId = "";
let searchQuery = "";
let activeGroup = ""; // "" = Tất cả
let homeScroll = 0;
const sectionOpen = new Map(); // "<courseId>/<section>" -> true/false, chỉ lưu phần người đọc đã tự gập/mở
const COLLAPSE_FROM = 10; // chủ đề dài hơn số bài này thì mặc định chỉ mở phần đang đọc

// Nhóm theo mảng kiến thức; thứ tự này cũng quyết định số thứ tự trên thẻ
const courseGroups = GROUP_NAMES
  .map(name => ({ name, courses: coursesRepository.filter(c => groupFor(c.category) === name) }))
  .filter(g => g.courses.length);
const orderedCourses = courseGroups.flatMap(g => g.courses);

export function initApp() {
  setupEventListeners();
  updateThemeIcon();
  window.addEventListener("hashchange", renderRoute);
  renderRoute();
}

/* ===== Điều hướng: mỗi màn hình có link riêng =====
   #/                      trang chủ
   #/?q=flow               kết quả tìm kiếm
   #/<courseId>/<lessonId> bài học (thiếu lessonId thì mở bài đầu) */
const lessonHash = (course, lesson) => `#/${course.id}${lesson ? `/${lesson.id}` : ""}`;
const homeHash = (query = "") => query.trim() ? `#/?q=${encodeURIComponent(query.trim())}` : "#/";
const isHomeVisible = () => !document.getElementById("home-view")?.classList.contains("hidden");

function renderRoute() {
  const [path, params = ""] = location.hash.slice(1).split("?");
  const [courseId, lessonId] = path.split("/").filter(Boolean);
  const course = coursesRepository.find(c => c.id === courseId);

  if (course) {
    const lesson = course.lessons.find(l => l.id === lessonId) || course.lessons[0];
    const hash = lessonHash(course, lesson);
    if (location.hash !== hash) history.replaceState(null, "", hash);
    showLesson(course, lesson);
    return;
  }

  if (courseId) history.replaceState(null, "", "#/"); // link sai hoặc bài đã đổi id
  const query = new URLSearchParams(params).get("q") || "";
  const sameList = query === searchQuery.trim();
  const cameFromLesson = !isHomeVisible();
  if (!sameList) {
    searchQuery = query;
    const input = document.getElementById("search-input");
    if (input) input.value = query;
  }
  renderHomeView();
  document.getElementById("home-view")?.scrollTo(0, cameFromLesson && sameList ? homeScroll : 0);
}

function setSearchQuery(value) {
  const fromLesson = !isHomeVisible();
  searchQuery = value;
  activeGroup = ""; // từ khoá mới luôn tìm trên mọi mảng
  homeScroll = 0;
  // Gõ thêm ký tự không tạo thêm bước Back; rời bài học để tìm thì có
  history[fromLesson ? "pushState" : "replaceState"](null, "", homeHash(value));
  renderHomeView();
  document.getElementById("home-view")?.scrollTo(0, 0);
}

function setMobileSearchOpen(open) {
  document.querySelector(".site-header")?.classList.toggle("search-open", open);
  document.getElementById("search-open-btn")?.setAttribute("aria-expanded", String(open));
}

function setupEventListeners() {
  const searchInput = document.getElementById("search-input");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => setSearchQuery(e.target.value));
    searchInput.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" || e.isComposing || !searchQuery.trim()) return;
      const first = document.querySelector("#courses-grid .result");
      if (first && isHomeVisible()) location.hash = first.getAttribute("href");
    });
  }

  // Phím tắt "/" hoặc Ctrl/⌘K để nhảy vào ô tìm kiếm
  document.addEventListener("keydown", (e) => {
    if (!searchInput) return;
    const tag = document.activeElement?.tagName;
    const typing = tag === "INPUT" || tag === "TEXTAREA" || document.activeElement?.isContentEditable;
    const isCmdK = (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k";
    if (isCmdK || (e.key === "/" && !typing)) {
      e.preventDefault();
      setMobileSearchOpen(true);
      searchInput.focus();
      searchInput.select();
    } else if (e.key === "Escape" && document.activeElement === searchInput) {
      searchInput.blur();
    }
  });
  const hint = document.getElementById("search-shortcut-hint");
  if (hint && /Mac|iPhone|iPad/.test(navigator.platform)) hint.textContent = "⌘K";

  // Mobile: ô tìm kiếm mở ra từ nút kính lúp, bấm lần nữa để đóng
  document.getElementById("search-open-btn")?.addEventListener("click", () => {
    const open = !document.querySelector(".site-header")?.classList.contains("search-open");
    setMobileSearchOpen(open);
    if (open) {
      searchInput?.focus();
    } else if (isHomeVisible() && searchQuery) {
      if (searchInput) searchInput.value = "";
      setSearchQuery("");
    }
  });

  document.getElementById("nav-logo-btn")?.addEventListener("click", () => {
    activeGroup = "";
    homeScroll = 0;
    if (isHomeVisible() && !searchQuery) renderRoute(); // hash không đổi nên không có hashchange
  });

  const themeBtn = document.getElementById("theme-toggle-btn");
  if (themeBtn) {
    themeBtn.addEventListener("click", toggleTheme);
  }

  // Lắng nghe nút 3 gạch ở Header
  const toggleBtn = document.getElementById("toggle-sidebar-btn") || document.getElementById("mobile-sidebar-toggle");
  if (toggleBtn) {
    toggleBtn.addEventListener("click", toggleSidebar);
  }
}

export function renderHomeView() {
  const homeView = document.getElementById("home-view");
  const detailView = document.getElementById("course-detail-view");
  if (!homeView || !detailView) return;

  homeView.classList.remove("hidden");
  detailView.classList.add("hidden");

  const grid = document.getElementById("courses-grid");
  if (!grid) return;

  const searching = Boolean(searchQuery.trim());
  homeView.classList.toggle("is-searching", searching);
  renderFilterTabs();

  document.title = searching ? `${searchQuery.trim()} · ${SITE_TITLE}` : SITE_TITLE;
  if (searching) setMobileSearchOpen(true);

  grid.innerHTML = searching ? searchResultsHtml() : courseGroups
    .filter(g => !activeGroup || g.name === activeGroup)
    .map(g => `
    <section>
      <h3 class="group-title">${g.name}<span>${g.courses.length} chủ đề</span></h3>
      <div class="grid grid-cols-1 md:grid-cols-2 ${g.courses.length > 2 ? "xl:grid-cols-3" : ""} gap-4">${g.courses.map(courseCardHtml).join('')}</div>
    </section>`).join('');

  window.lucide?.createIcons();
}

function courseCardHtml(course) {
  const num = String(orderedCourses.indexOf(course) + 1).padStart(2, "0");
  return `
    <a href="${lessonHash(course)}" style="--accent: ${accentFor(course.category)}" class="group glass-card accent-card rounded-2xl p-5 flex flex-col">
      <div class="flex items-start justify-between">
        <div class="icon-tile">
          <i data-lucide="${course.icon}" class="w-6 h-6" stroke-width="1.75"></i>
        </div>
        <i data-lucide="arrow-right" class="w-4 h-4 text-slate-300 dark:text-zinc-600 group-hover:text-[var(--accent)] group-hover:translate-x-1 transition-all duration-200" stroke-width="1.75"></i>
      </div>
      <div class="mt-5 flex-1">
        <span class="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-zinc-300"><span class="accent-text">${num}</span> · ${course.category}</span>
        <h4>${course.title}</h4>
        <p class="line-clamp-2">${course.description}</p>
      </div>
      <div class="mt-4 flex items-center justify-between gap-3 text-xs text-slate-500 dark:text-zinc-400">
        <span>${course.status === "draft" ? `<span class="accent-text">●</span> Đang biên soạn` : `${course.lessons.length} bài`}</span>
        <span class="level-tag">${course.badge}</span>
      </div>
    </a>`;
}

function searchResultsHtml() {
  const query = escapeHtml(searchQuery.trim());
  const { match, courses, lessons } = search(searchQuery, c => !activeGroup || groupFor(c.category) === activeGroup);
  if (!courses.length && !lessons.length) {
    return `<p class="py-10 text-center text-slate-500 dark:text-zinc-400" role="status">Không tìm thấy “${query}”${activeGroup ? ` trong ${activeGroup}` : ""}. Thử từ khoá ngắn hơn hoặc tên tiếng Anh.</p>`;
  }

  const row = (course, lesson, title, meta, text) => `
    <a href="${lessonHash(course, lesson)}" class="result" style="--accent: ${accentFor(course.category)}">
      <span class="icon-tile icon-tile-sm shrink-0"><i data-lucide="${course.icon}" class="w-[18px] h-[18px]" stroke-width="1.75"></i></span>
      <span class="min-w-0">
        <span class="result-title">${highlight(title, match)}</span>
        <span class="result-meta">${meta}</span>
        <span class="result-text">${highlight(text, match)}</span>
      </span>
    </a>`;

  const section = (label, rows) => rows.length ? `
    <section>
      <h3 class="group-title">${label}<span>${rows.length} kết quả</span></h3>
      <div class="space-y-2.5">${rows.join('')}</div>
    </section>` : "";

  return section("Bài học", lessons.map(({ course, lesson, snippet }) =>
      row(course, lesson, lesson.title, `${course.title} · Bài ${lesson.num} · ${lesson.badge}`, snippet)))
    + section("Chủ đề", courses.map(c => row(c, null, c.title, `${c.category} · ${c.lessons.length} bài · ${c.badge}`, c.description)));
}

function renderFilterTabs() {
  const container = document.getElementById("course-filter-tabs");
  if (!container) return;

  // Dựng một lần; các lần sau chỉ đổi trạng thái để indicator trượt mượt
  if (!container.dataset.built) {
    const tabs = [{ label: "Tất cả", value: "", count: orderedCourses.length },
      ...courseGroups.map(g => ({ label: g.name, value: g.name, count: g.courses.length }))];

    container.innerHTML = `<span class="segmented-indicator" aria-hidden="true"></span>` + tabs.map(t => {
      return `<button role="tab" data-group="${t.value}" class="px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors">${t.label}<span class="font-mono text-[10px] ml-1.5 opacity-50">${t.count}</span></button>`;
    }).join('');

    container.querySelectorAll("button").forEach(btn => {
      btn.addEventListener("click", () => {
        activeGroup = btn.dataset.group;
        renderHomeView();
      });
    });
    window.addEventListener("resize", () => updateFilterIndicator(false));
    document.fonts?.ready.then(() => updateFilterIndicator(false));
    container.dataset.built = "1";
    updateFilterIndicator(false);
    return;
  }
  updateFilterIndicator(true);
}

function updateFilterIndicator(animate) {
  const container = document.getElementById("course-filter-tabs");
  if (!container) return;
  const indicator = container.querySelector(".segmented-indicator");
  let activeBtn = null;
  container.querySelectorAll("button").forEach(btn => {
    const active = btn.dataset.group === activeGroup;
    if (active) activeBtn = btn;
    btn.setAttribute("aria-selected", String(active));
    btn.classList.toggle("text-slate-900", active);
    btn.classList.toggle("dark:text-zinc-100", active);
    btn.classList.toggle("text-slate-500", !active);
    btn.classList.toggle("dark:text-zinc-400", !active);
    btn.classList.toggle("hover:text-slate-800", !active);
    btn.classList.toggle("dark:hover:text-zinc-200", !active);
  });
  if (!indicator || !activeBtn || !activeBtn.offsetWidth) return;
  if (!animate) indicator.style.transition = "none";
  indicator.style.width = `${activeBtn.offsetWidth}px`;
  indicator.style.transform = `translateX(${activeBtn.offsetLeft}px)`;
  if (!animate) { void indicator.offsetWidth; indicator.style.transition = ""; }
}

function showLesson(course, lesson) {
  const homeView = document.getElementById("home-view");
  if (isHomeVisible() && homeView) homeScroll = homeView.scrollTop;
  homeView?.classList.add("hidden");
  document.getElementById("course-detail-view")?.classList.remove("hidden");
  setMobileSearchOpen(false);
  document.getElementById("search-input")?.blur();

  // Nút trở về giữ lại kết quả tìm kiếm nếu có
  const back = document.getElementById("back-home-link");
  if (back) {
    back.href = homeHash(searchQuery);
    back.querySelector("span").textContent = searchQuery.trim() ? "Trở về kết quả tìm kiếm" : "Trở về Trang chủ";
  }

  currentCourseId = course.id;
  currentLessonId = lesson?.id || "";
  // Chuyển tới bài nằm trong phần đang gập thì mở phần đó ra
  if (lesson) sectionOpen.delete(`${course.id}/${lesson.section || "Khác"}`);
  document.title = `${lesson ? `${lesson.title} · ` : ""}${course.title} · ${SITE_TITLE}`;
  renderSidebarLessons();
  renderLesson(course, lesson);
}

export function renderSidebarLessons() {
  const course = coursesRepository.find(c => c.id === currentCourseId);
  const container = document.getElementById("sidebar-lessons-list");
  if (!course || !container) return;

  // Màu accent của category áp cho toàn bộ trang chi tiết
  document.getElementById("course-detail-view")?.style.setProperty("--accent", accentFor(course.category));

  const titleElem = document.getElementById("sidebar-course-title");
  if (titleElem) titleElem.innerText = course.title;
  const iconElem = document.getElementById("sidebar-course-icon");
  if (iconElem) iconElem.innerHTML = `<i data-lucide="${course.icon}" class="w-[18px] h-[18px]" stroke-width="1.75"></i>`;

  const sections = lessonSections(course);
  if (sections.length < 2) {
    container.innerHTML = course.lessons.map(l => lessonItemHtml(course, l)).join('');
  } else {
    container.innerHTML = sections.map(({ name, lessons }) => {
      const key = `${course.id}/${name}`;
      const isCurrent = lessons.some(l => l.id === currentLessonId);
      const open = sectionOpen.get(key) ?? (isCurrent || course.lessons.length <= COLLAPSE_FROM);
      return `
      <details class="lesson-section" data-key="${escapeHtml(key)}" ${open ? 'open' : ''}>
        <summary><i data-lucide="chevron-right" class="w-4 h-4"></i>${name}<span>${lessons.length} bài</span></summary>
        <div class="space-y-1">${lessons.map(l => lessonItemHtml(course, l)).join('')}</div>
      </details>`;
    }).join('');
    container.querySelectorAll("summary").forEach(summary => {
      const details = summary.parentElement;
      // click chạy trước khi <details> đổi trạng thái
      summary.addEventListener("click", () => sectionOpen.set(details.dataset.key, !details.open));
    });
  }

  window.lucide?.createIcons();

  // Danh sách dài: cuộn sidebar tới bài đang đọc
  const item = container.querySelector(".is-active");
  if (item) {
    const list = container.getBoundingClientRect();
    const box = item.getBoundingClientRect();
    if (box.top < list.top || box.bottom > list.bottom) container.scrollTop += box.top - list.top - list.height / 3;
  }
}

// Gom các bài liền nhau có cùng `section` (không bắt buộc) thành một phần
function lessonSections(course) {
  const sections = [];
  for (const lesson of course.lessons) {
    const name = lesson.section || "Khác";
    if (sections.at(-1)?.name !== name) sections.push({ name, lessons: [] });
    sections.at(-1).lessons.push(lesson);
  }
  return sections;
}

function lessonItemHtml(course, lesson) {
  const active = lesson.id === currentLessonId;
  return `
    <a href="${lessonHash(course, lesson)}" id="lesson-btn-${lesson.id}" ${active ? 'aria-current="page"' : ''} class="lesson-item ${active ? 'is-active' : ''}">
      <span class="lesson-num">${lesson.num}</span>
      <div class="flex-1 min-w-0">
        <p class="text-sm font-semibold leading-snug ${active ? 'text-slate-900 dark:text-zinc-50' : 'text-slate-700 dark:text-zinc-300'}">${lesson.title}</p>
        <p class="text-xs text-slate-500 dark:text-zinc-500 truncate mt-1">${lesson.badge}</p>
      </div>
    </a>`;
}

// Nút bài trước / bài sau ở cuối bài
function renderLessonPager(course, lesson) {
  const pager = document.getElementById("lesson-pager");
  if (!pager) return;
  const at = course.lessons.indexOf(lesson);
  const link = (target, label, icon, cls) => target ? `
    <a href="${lessonHash(course, target)}" class="pager-link ${cls}">
      <i data-lucide="${icon}" class="w-5 h-5 shrink-0" stroke-width="1.75"></i>
      <span class="min-w-0"><span class="pager-label">${label}</span><span class="pager-title">${target.title}</span></span>
    </a>` : "";
  pager.innerHTML = lesson
    ? link(course.lessons[at - 1], "Bài trước", "arrow-left", "is-prev") + link(course.lessons[at + 1], "Bài sau", "arrow-right", "is-next")
    : "";
  pager.classList.toggle("hidden", !pager.innerHTML);
}

function renderLesson(course, lesson) {
  const contentContainer = document.getElementById("lesson-content");
  if (!contentContainer) return;
  renderLessonPager(course, lesson);
  if (!lesson) { // chủ đề chưa có bài nào
    document.getElementById("lesson-breadcrumb")?.replaceChildren();
    document.getElementById("lesson-meta")?.replaceChildren();
    contentContainer.innerHTML = `<p class="text-slate-500 dark:text-zinc-400">Chủ đề này đang được biên soạn.</p>`;
    return;
  }

  contentContainer.innerHTML = lesson.content;
  renderLessonChrome(course, lesson, contentContainer);
  enhanceCodeBlocks(contentContainer);
  window.lucide?.createIcons();
  document.getElementById("lesson-scroll")?.scrollTo(0, 0);
  closeSidebarOnMobile();
}

function renderLessonChrome(course, lesson, contentContainer) {
  const crumb = document.getElementById("lesson-breadcrumb");
  if (crumb) {
    const sep = `<span class="text-slate-300 dark:text-zinc-700">/</span>`;
    const link = "hover:text-slate-900 dark:hover:text-zinc-200";
    crumb.innerHTML = `
      <a href="#/" class="${link}">Trang chủ</a>${sep}
      <a href="${lessonHash(course, course.lessons[0])}" class="${link}">${course.title}</a>${sep}
      <span class="text-slate-700 dark:text-zinc-300 truncate max-w-[60vw]">${lesson.title}</span>`;
  }

  // Thời gian đọc ước tính: ~200 từ/phút
  const words = contentContainer.innerText.trim().split(/\s+/).length;
  const minutes = Math.max(1, Math.round(words / 200));
  const meta = document.getElementById("lesson-meta");
  if (meta) {
    meta.innerHTML = `
      <span class="chip chip-accent">Chuyên Đề ${lesson.num}</span>
      <span class="chip">${lesson.badge}</span>
      <span class="font-mono text-xs text-slate-500 dark:text-zinc-500 ml-1">${minutes} phút đọc</span>`;
  }
}

// Bọc mọi <pre> trong khung có nhãn (Terminal / Kotlin / ...) và nút Copy
function enhanceCodeBlocks(root) {
  root.querySelectorAll("pre").forEach(pre => {
    if (pre.parentElement?.classList.contains("code-frame")) return;
    const label = pre.dataset.label || guessCodeLabel(pre.innerText);
    const frame = document.createElement("div");
    frame.className = "code-frame";
    frame.innerHTML = `
      <div class="code-frame-head">
        <span>${label}</span>
        <button type="button" class="code-copy" aria-label="Copy code"><i data-lucide="copy" class="w-3.5 h-3.5"></i><span>Copy</span></button>
      </div>`;
    pre.replaceWith(frame);
    frame.appendChild(pre);
    const btn = frame.querySelector(".code-copy");
    btn.addEventListener("click", async () => {
      try {
        await copyText(pre.innerText);
        btn.classList.add("copied");
        btn.querySelector("span").textContent = "Đã copy";
        setTimeout(() => { btn.classList.remove("copied"); btn.querySelector("span").textContent = "Copy"; }, 1500);
      } catch (e) {
        btn.querySelector("span").textContent = "Không copy được";
      }
    });
  });
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch (e) {
    // Dự phòng khi Clipboard API bị chặn
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.cssText = "position:fixed;opacity:0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    if (!ok) throw e;
  }
}

function guessCodeLabel(code) {
  const lines = code.trim().split("\n").map(l => l.trim());
  const first = lines.find(l => l && !l.startsWith("//")) || "";
  if (/^\$env:|^(Move|Get|Set|New|Remove)-Item\b|^winget\b/.test(first)) return "PowerShell";
  if (/^(\$\s*)?(git|gh|npm|npx|adb|cd|curl|brew|pip|python|ffmpeg|\.?\/?gradlew|keytool|bundletool|echo|export|mkdir|cat|ls|netlify)\b/.test(first)) return "Terminal";
  if (first.startsWith("#EXT")) return "M3U8";
  if (/[├└]─/.test(code)) return "Cấu trúc thư mục";
  if (/^[{[]/.test(first)) return "JSON";
  if (first.startsWith("<")) return "XML";
  if (/^(android|dependencies|plugins)\s*\{/.test(first)) return "Gradle";
  if (/^(public|private|final)\b/.test(first) || /\bextends\b/.test(first)) return "Java";
  if (/\b(fun|val|var|class|object|suspend|import|package)\b|\.\w+\s*[{(]/.test(code) || /^[A-Z]\w*\(/.test(first)) return "Kotlin";
  return "Code";
}

export function toggleTheme() {
  const isDark = document.documentElement.classList.toggle("dark");
  try {
    localStorage.setItem("theme", isDark ? "dark" : "light");
  } catch (e) {}
  updateThemeIcon();
}

function updateThemeIcon() {
  const icon = document.querySelector("#theme-toggle-btn i");
  if (!icon) return;
  const isDark = document.documentElement.classList.contains("dark");
  icon.classList.toggle("fa-moon", isDark);
  icon.classList.toggle("fa-sun", !isDark);
}

export function toggleSidebar() {
  const sidebar = document.getElementById("course-sidebar");
  if (!sidebar) return;

  // Sidebar trên mobile được ẩn bằng -translate-x-full (desktop luôn hiện nhờ md:translate-x-0)
  sidebar.classList.toggle("-translate-x-full");
}

function closeSidebarOnMobile() {
  if (window.matchMedia("(min-width: 768px)").matches) return;
  document.getElementById("course-sidebar")?.classList.add("-translate-x-full");
}

// Khởi chạy khi DOM sẵn sàng
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}