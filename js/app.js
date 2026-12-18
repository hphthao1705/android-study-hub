import { coursesRepository } from './data/courses-repository.js';
import { accentFor } from './data/category-theme.js';

let currentCourseId = coursesRepository[0]?.id || "";
let currentLessonId = coursesRepository[0]?.lessons[0]?.id || "";
let searchQuery = "";
let activeBadge = ""; // "" = Tất cả

export function initApp() {
  setupEventListeners();
  updateThemeIcon();
  renderHomeView();
}

function setupEventListeners() {
  const searchInput = document.getElementById("search-input");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value.toLowerCase().trim();
      renderHomeView();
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
      if (document.getElementById("home-view")?.classList.contains("hidden")) navigateToHome();
      searchInput.focus();
      searchInput.select();
    } else if (e.key === "Escape" && document.activeElement === searchInput) {
      searchInput.blur();
    }
  });
  const hint = document.getElementById("search-shortcut-hint");
  if (hint && /Mac|iPhone|iPad/.test(navigator.platform)) hint.textContent = "⌘K";

  const logoBtn = document.getElementById("nav-logo-btn");
  if (logoBtn) {
    logoBtn.addEventListener("click", navigateToHome);
  }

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

  renderFilterTabs();

  const filteredCourses = coursesRepository.filter(c =>
    (!activeBadge || c.badge === activeBadge) && (
      c.title.toLowerCase().includes(searchQuery) ||
      c.description.toLowerCase().includes(searchQuery) ||
      c.category.toLowerCase().includes(searchQuery)
    )
  );

  if (filteredCourses.length === 0) {
    grid.innerHTML = `<p class="col-span-full text-sm text-slate-500 dark:text-zinc-500 py-10 text-center">Không có chủ đề nào khớp.</p>`;
    return;
  }

  grid.innerHTML = filteredCourses.map(course => {
    const num = String(coursesRepository.indexOf(course) + 1).padStart(2, "0");
    return `
    <div onclick="window.app.openCourse('${course.id}')" style="--accent: ${accentFor(course.category)}" class="group glass-card accent-card rounded-2xl p-5 cursor-pointer flex flex-col">
      <div class="flex items-start justify-between">
        <div class="icon-tile">
          <i data-lucide="${course.icon}" class="w-6 h-6" stroke-width="1.75"></i>
        </div>
        <i data-lucide="arrow-right" class="w-4 h-4 text-slate-300 dark:text-zinc-600 group-hover:text-[var(--accent)] group-hover:translate-x-1 transition-all duration-200" stroke-width="1.75"></i>
      </div>
      <div class="mt-5 flex-1">
        <span class="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-zinc-300"><span class="accent-text">${num}</span> · ${course.category}</span>
        <h3 class="text-base font-bold text-slate-900 dark:text-zinc-100 mt-1 leading-snug">${course.title}</h3>
        <p class="text-slate-500 dark:text-zinc-400 text-sm mt-2 line-clamp-2">${course.description}</p>
      </div>
      <div class="mt-4 font-mono text-[11px] text-slate-500 dark:text-zinc-400">${course.status === "draft"
        ? `<span class="accent-text">●</span> Đang biên soạn · ${course.badge}`
        : `${course.lessons.length} bài · ${course.badge}`}</div>
    </div>`;
  }).join('');

  window.lucide?.createIcons();
}

function renderFilterTabs() {
  const container = document.getElementById("course-filter-tabs");
  if (!container) return;

  // Dựng một lần; các lần sau chỉ đổi trạng thái để indicator trượt mượt
  if (!container.dataset.built) {
    // Tab lấy từ badge của các course, theo thứ tự xuất hiện
    const badges = [...new Set(coursesRepository.map(c => c.badge))];
    const tabs = [{ label: "Tất cả", value: "" }, ...badges.map(b => ({ label: b, value: b }))];

    container.innerHTML = `<span class="segmented-indicator" aria-hidden="true"></span>` + tabs.map(t => {
      const count = t.value ? coursesRepository.filter(c => c.badge === t.value).length : coursesRepository.length;
      return `<button role="tab" data-badge="${t.value}" class="px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors">${t.label}<span class="font-mono text-[10px] ml-1.5 opacity-50">${count}</span></button>`;
    }).join('');

    container.querySelectorAll("button").forEach(btn => {
      btn.addEventListener("click", () => {
        activeBadge = btn.dataset.badge;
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
    const active = btn.dataset.badge === activeBadge;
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

export function openCourse(courseId) {
  const course = coursesRepository.find(c => c.id === courseId);
  if (!course) return;

  currentCourseId = courseId;
  currentLessonId = course.lessons[0]?.id || "";

  document.getElementById("home-view")?.classList.add("hidden");
  document.getElementById("course-detail-view")?.classList.remove("hidden");

  renderSidebarLessons();
  selectLesson(currentLessonId);
}

export function renderSidebarLessons() {
  const course = coursesRepository.find(c => c.id === currentCourseId);
  const container = document.getElementById("sidebar-lessons-list");
  if (!course || !container) return;

  const titleElem = document.getElementById("sidebar-course-title");
  if (titleElem) titleElem.innerText = course.title;

  container.innerHTML = course.lessons.map(lesson => `
    <button onclick="window.app.selectLesson('${lesson.id}')" id="lesson-btn-${lesson.id}" class="w-full text-left p-3 rounded-xl transition-all flex items-start gap-3 border ${lesson.id === currentLessonId ? 'bg-indigo-600/10 border-indigo-500/30 text-indigo-700 dark:text-indigo-300' : 'border-transparent hover:bg-slate-100 dark:hover:bg-zinc-800/50 text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-200'}">
      <span class="text-xs font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 text-slate-600 dark:text-zinc-300 mt-0.5">${lesson.num}</span>
      <div class="flex-1 min-w-0">
        <p class="text-sm font-semibold truncate">${lesson.title}</p>
        <p class="text-xs text-slate-500 truncate mt-0.5">${lesson.badge}</p>
      </div>
    </button>
  `).join('');
}

export function selectLesson(lessonId) {
  currentLessonId = lessonId;
  const course = coursesRepository.find(c => c.id === currentCourseId);
  if (!course) return;

  const lesson = course.lessons.find(l => l.id === lessonId);
  const contentContainer = document.getElementById("lesson-content");
  if (!lesson || !contentContainer) return;

  renderSidebarLessons();
  contentContainer.innerHTML = lesson.content;
  contentContainer.parentElement?.scrollTo(0, 0);
  closeSidebarOnMobile();
}

export function navigateToHome() {
  renderHomeView();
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

// Bind các hàm điều hướng vào object window.app
window.app = {
  openCourse,
  selectLesson,
  navigateToHome,
  toggleTheme,
  toggleSidebar
};

// Khởi chạy khi DOM sẵn sàng
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}