// Icon System: mỗi category có một màu glow riêng (Ambient Glow / Glass).
// Course mới thuộc category chưa có ở đây sẽ dùng FALLBACK_ACCENT.
export const CATEGORY_ACCENTS = {
  "Concurrency": "#38BDF8",       // Cyan Glow
  "Persistence": "#FBBF24",       // Amber Glow
  "Media & Streaming": "#A78BFA", // Violet Glow
  "UI & Graphics": "#FB7185",     // Rose Glow
  "Developer Tools": "#34D399",   // Emerald Glow
  "Architecture & DI": "#818CF8", // Indigo Glow
  "AI Tools": "#FB923C",          // Orange Glow
  "Monetization": "#2DD4BF",      // Teal Glow
  "Build & Release": "#60A5FA",   // Blue Glow
};

export const FALLBACK_ACCENT = "#818CF8";

export function accentFor(category) {
  return CATEGORY_ACCENTS[category] || FALLBACK_ACCENT;
}
