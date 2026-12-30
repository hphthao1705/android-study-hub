// Icon System: mỗi category có một màu riêng, dùng cho cả light và dark.
// Course mới thuộc category chưa có ở đây sẽ dùng FALLBACK_ACCENT.
export const CATEGORY_ACCENTS = {
  "Concurrency": "#5D96C9",
  "Persistence": "#F5B82E",
  "Media & Streaming": "#A47FC9",
  "UI & Graphics": "#EE6352",
  "Developer Tools": "#4E9A62",
  "Architecture & DI": "#6F7FC4",
  "AI Tools": "#EC8F3C",
  "Monetization": "#3F9C8F",
  "Build & Release": "#E58AA5",
};

export const FALLBACK_ACCENT = "#6F7FC4";

export function accentFor(category) {
  return CATEGORY_ACCENTS[category] || FALLBACK_ACCENT;
}

// Mảng kiến thức trên trang chủ (tab lọc và các nhóm thẻ), theo thứ tự hiển thị.
// Category chưa xếp vào mảng nào sẽ nằm ở "Khác".
export const CATEGORY_GROUPS = [
  { name: "Kotlin & Data", categories: ["Concurrency", "Persistence", "Architecture & DI"] },
  { name: "UI & Media", categories: ["UI & Graphics", "Media & Streaming"] },
  { name: "Google Play", categories: ["Monetization", "Build & Release"] },
  { name: "Tools & AI", categories: ["AI Tools", "Developer Tools"] },
];

const OTHER_GROUP = "Khác";
export const GROUP_NAMES = [...CATEGORY_GROUPS.map(g => g.name), OTHER_GROUP];

export function groupFor(category) {
  return CATEGORY_GROUPS.find(g => g.categories.includes(category))?.name || OTHER_GROUP;
}
