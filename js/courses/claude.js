const header = (num, tag, title, subtitle) => `
  <div class="lesson-header">
    <h2 class="lesson-title">${title}</h2>
    <p class="lesson-subtitle">${subtitle}</p>
  </div>
`;

const card = "p-4 lesson-card space-y-3";
const text = "text-slate-700 dark:text-zinc-300 text-sm leading-relaxed";

export const claudeCourse = {
  id: "claude",
  title: "Claude AI & Dev Workflow",
  category: "AI Tools",
  icon: "bot",
  badge: "Thực Chiến",
  status: "draft", // đang biên soạn: card hiện nhãn "Đang biên soạn" thay cho số bài
  description: "Dùng Claude trong phát triển Android: prompt, review code, tự động hóa.",
  lessons: [
    {
      id: "claude-intro",
      num: "01",
      badge: "Intro",
      title: "Giới thiệu Claude",
      desc: "Nội dung đang được cập nhật.",
      content: `
        <div class="space-y-8">
          ${header("01", "Intro", "Giới thiệu Claude", "Nội dung bài học đang được cập nhật.")}

          <div class="${card}">
            <p class="${text}"><i class="fa-solid fa-pen-to-square mr-1"></i> Nội dung sẽ được bổ sung sau.</p>
          </div>
        </div>
      `
    }
  ]
};
