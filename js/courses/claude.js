const header = (num, tag, title, subtitle) => `
  <div class="lesson-header">
    <h2 class="lesson-title">${title}</h2>
    <p class="lesson-subtitle">${subtitle}</p>
  </div>
`;

const sectionTitle = (num, title) => `
  <h3 class="section-title">
    <span class="section-num">${num}</span>
    ${title}
  </h3>
`;

const card = "p-4 lesson-card space-y-3";
const text = "text-slate-700 dark:text-zinc-300 text-sm leading-relaxed";

export const claudeCourse = {
  id: "claude",
  title: "Claude AI & Dev Workflow",
  category: "AI Tools",
  icon: "bot",
  badge: "Thực Chiến",
  description: "Dùng Claude Code trong dự án Android: viết skill, hook và giữ kiến trúc.",
  lessons: [
    {
      id: "clean-arch-skill",
      num: "01",
      badge: "Claude Code",
      title: "Tổ chức skill Android",
      desc: "Viết skill cho Claude Code giữ đúng Dependency Rule khi tạo feature và fix bug, kèm Konsist và hook để chặn vi phạm.",
      content: `
        <div class="space-y-8">
          ${header("01", "Claude Code", "Tổ chức skill Android", "Đặt quy tắc ở file nào, chia file skill ra sao để AI giữ đúng Clean Architecture.")}

          <section class="space-y-4">
            ${sectionTitle(1, "Vấn đề")}
            <div class="${card}">
              <p class="${text}">AI dễ phá kiến trúc khi <strong>fix bug gấp</strong> hoặc <strong>quên convention trong session dài</strong>. Skill cần xoay quanh một bất biến: <strong>Dependency Rule</strong>, tức dependency luôn trỏ vào trong.</p>
              <ul class="list-disc pl-5 space-y-1.5 ${text}">
                <li><strong>UI</strong> (Composable, <code>ViewModel</code>) và <strong>Data</strong> (<code>RepositoryImpl</code>, API, Room) phụ thuộc vào <strong>Domain</strong>, không có chiều ngược lại.</li>
                <li><code>Repository</code> tách đôi: interface ở Domain, implementation ở Data. Nhờ vậy dữ liệu vẫn đi qua ranh giới mà Domain không biết đến Data.</li>
              </ul>
            </div>
          </section>

          <section class="space-y-4">
            ${sectionTitle(2, "Đặt quy tắc đúng chỗ")}
            <div class="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700/50">
              <table class="w-full text-sm bg-white dark:bg-slate-800/30">
                <thead class="bg-slate-50 dark:bg-slate-800/60">
                  <tr>
                    <th class="p-3 text-left">Thành phần</th>
                    <th class="p-3 text-left">Dùng cho</th>
                    <th class="p-3 text-left">Khi nào chạy</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="border-t border-slate-200 dark:border-slate-700/50">
                    <td class="p-3"><code>CLAUDE.md</code></td>
                    <td class="p-3">Lệnh build/test, tech stack, cấu trúc module. Giữ dưới 100–150 dòng</td>
                    <td class="p-3">Đầu mỗi session</td>
                  </tr>
                  <tr class="border-t border-slate-200 dark:border-slate-700/50">
                    <td class="p-3"><code>.claude/rules/</code></td>
                    <td class="p-3">Quy tắc theo đường dẫn, ví dụ <code>**/domain/**</code></td>
                    <td class="p-3">Khi chạm file khớp <code>paths:</code></td>
                  </tr>
                  <tr class="border-t border-slate-200 dark:border-slate-700/50">
                    <td class="p-3"><code>.claude/skills/</code></td>
                    <td class="p-3">Quy trình từng bước: tạo feature, fix bug, audit</td>
                    <td class="p-3">Khi skill được trigger</td>
                  </tr>
                  <tr class="border-t border-slate-200 dark:border-slate-700/50">
                    <td class="p-3"><code>.claude/agents/</code></td>
                    <td class="p-3">Review kiến trúc trong context riêng</td>
                    <td class="p-3">Khi được gọi</td>
                  </tr>
                  <tr class="border-t border-slate-200 dark:border-slate-700/50">
                    <td class="p-3"><strong>Hook &amp; Konsist</strong></td>
                    <td class="p-3"><strong>Chặn cứng</strong> vi phạm layer bằng code</td>
                    <td class="p-3">Theo sự kiện hoặc Gradle test</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p class="${text}">Bốn dòng đầu chỉ là hướng dẫn, AI vẫn có thể bỏ sót. Chỉ dòng cuối cho kết quả chắc chắn.</p>
            <div class="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
              <p class="text-amber-700 dark:text-amber-300 text-sm"><i class="fa-solid fa-lightbulb mr-1"></i> <strong>Lưu ý:</strong> rule có <code>paths:</code> thường chỉ nạp khi Claude <strong>đọc</strong> file có sẵn, có thể không nạp khi <strong>tạo file mới</strong>. Vì vậy hãy đặt quy ước tạo file (package, layer, naming) trong skill.</p>
            </div>
          </section>

          <section class="space-y-4">
            ${sectionTitle(3, "Cấu trúc skill")}
            <div class="${card}">
              <pre data-label="Cấu trúc thư mục"><code>.claude/skills/android-clean-arch/
├── SKILL.md                 # Bản đồ điều hướng, dưới 500 dòng
├── references/
│   ├── layer-rules.md       # Dependency, package, naming
│   ├── feature-workflow.md  # Quy trình tạo feature
│   ├── bugfix-workflow.md   # Quy trình fix bug
│   └── bad-vs-good.md       # Ví dụ đúng/sai từ repo thật
└── scripts/                 # Tùy chọn: check import nhanh</code></pre>
              <p class="${text}"><code>description</code> quyết định skill có tự trigger hay không: viết ở ngôi thứ ba, nêu cả <strong>làm gì</strong> lẫn <strong>khi nào dùng</strong>, tối đa 1.024 ký tự.</p>
              <pre data-label="SKILL.md"><code>---
name: android-clean-arch
description: Enforces Clean Architecture in this Android app. Use when
  adding a feature, screen, API or Room table, and when fixing a bug,
  crash or wrong logic in the data, domain or UI layer. Not for
  styling-only changes such as colors or padding.
---</code></pre>
              <p class="${text}">Viết chặt từng bước ở chỗ dễ vỡ (ranh giới layer, Hilt, mapper, migration). Chỗ linh hoạt như tách Composable con thì chỉ cần định hướng.</p>
            </div>
          </section>

          <section class="space-y-4">
            ${sectionTitle(4, "Hai quy trình tách riêng")}
            <div class="${card}">
              <p class="${text}"><strong>Tạo feature: Domain &rarr; Data &rarr; UI</strong></p>
              <ol class="list-decimal pl-5 space-y-1.5 ${text}">
                <li><strong>Quyết định có cần <code>UseCase</code> không.</strong> Ví dụ quy ước: cần khi gộp nhiều Repository hoặc có business rule dùng lại; CRUD đơn giản thì gọi thẳng <code>Repository</code> interface.</li>
                <li><strong>Liệt kê file</strong> sẽ tạo/sửa theo từng layer và chờ duyệt.</li>
                <li><strong>Code từ trong ra ngoài:</strong> model và interface, rồi DTO/Entity, mapper, <code>RepositoryImpl</code>, Hilt module, cuối cùng là <code>ViewModel</code>, <code>UiState</code>, Composable.</li>
                <li><strong>Viết test</strong> cho <code>ViewModel</code> và <code>Repository</code>.</li>
              </ol>
            </div>
            <div class="${card}">
              <p class="${text}"><strong>Fix bug: tìm đúng tầng rồi mới sửa</strong></p>
              <ol class="list-decimal pl-5 space-y-1.5 ${text}">
                <li><strong>Xác định tầng gây lỗi:</strong> UI (hiển thị, state), Domain (nghiệp vụ) hay Data (API, cache, mapping).</li>
                <li><strong>Sửa tối thiểu</strong> đúng tầng đó, không tiện tay refactor sang feature khác.</li>
                <li><strong>Thêm regression test</strong> ở chính tầng vừa sửa.</li>
              </ol>
            </div>
          </section>

          <section class="space-y-4">
            ${sectionTitle(5, "Luật cần có ví dụ đúng/sai")}
            <div class="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700/50">
              <table class="w-full text-sm bg-white dark:bg-slate-800/30">
                <thead class="bg-slate-50 dark:bg-slate-800/60">
                  <tr>
                    <th class="p-3 text-left">Cấm</th>
                    <th class="p-3 text-left">Thay bằng</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="border-t border-slate-200 dark:border-slate-700/50">
                    <td class="p-3">Domain import <code>android.*</code>, Compose, Retrofit, Room, Gson/Moshi</td>
                    <td class="p-3">Kotlin thuần</td>
                  </tr>
                  <tr class="border-t border-slate-200 dark:border-slate-700/50">
                    <td class="p-3">Inject API service/DAO vào <code>ViewModel</code></td>
                    <td class="p-3"><code>UseCase</code> hoặc <code>Repository</code> interface</td>
                  </tr>
                  <tr class="border-t border-slate-200 dark:border-slate-700/50">
                    <td class="p-3">Đưa DTO/Room Entity lên <code>UiState</code></td>
                    <td class="p-3">Map sang domain model ở Data</td>
                  </tr>
                  <tr class="border-t border-slate-200 dark:border-slate-700/50">
                    <td class="p-3">Nghiệp vụ hoặc gọi mạng trong Composable</td>
                    <td class="p-3">State đi xuống, event đi lên <code>ViewModel</code></td>
                  </tr>
                  <tr class="border-t border-slate-200 dark:border-slate-700/50">
                    <td class="p-3"><code>ViewModel</code> giữ <code>Activity</code>/<code>Context</code></td>
                    <td class="p-3">UI collect <code>StateFlow</code> theo lifecycle</td>
                  </tr>
                  <tr class="border-t border-slate-200 dark:border-slate-700/50">
                    <td class="p-3">Nuốt <code>CancellationException</code> trong <code>suspend fun</code></td>
                    <td class="p-3">Ném lại, và dùng một cơ chế lỗi duy nhất cho cả project</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section class="space-y-4">
            ${sectionTitle(6, "Chặn tự động")}
            <div class="${card}">
              <p class="${text}"><strong>Konsist</strong> biến luật kiến trúc thành unit test, vi phạm là test fail:</p>
              <pre data-label="Kotlin · Konsist"><code>class ArchitectureTest {
    @Test
    fun layersFollowDependencyRule() {
        Konsist.scopeFromProduction().assertArchitecture {
            val domain = Layer("Domain", "com.example.domain..")
            val data = Layer("Data", "com.example.data..")
            val ui = Layer("UI", "com.example.ui..")

            domain.dependsOnNothing()
            data.dependsOn(domain)
            ui.dependsOn(domain)
        }
    }

    @Test
    fun domainIsPureKotlin() {
        val banned = listOf("android.", "androidx.", "retrofit2.", "com.google.gson.", "com.squareup.moshi.")
        Konsist.scopeFromPackage("com.example.domain..")
            .imports
            .assertFalse { import -&gt; banned.any { import.name.startsWith(it) } }
    }
}</code></pre>
              <ul class="list-disc pl-5 space-y-1.5 ${text}">
                <li><strong>Hook <code>PreToolUse</code>/<code>PostToolUse</code>:</strong> chỉ check nhẹ, khoảng dưới 200ms.</li>
                <li><strong>Hook <code>Stop</code> hoặc bước verify cuối:</strong> dành cho việc nặng như Konsist, lint.</li>
                <li><strong>Review:</strong> giao cho subagent hoặc session mới, vì AI dễ thiên vị code nó vừa viết.</li>
              </ul>
            </div>
          </section>

          <section class="space-y-4">
            ${sectionTitle(7, "Ghi nhớ nhanh")}
            <div class="${card}">
              <ul class="list-disc pl-5 space-y-1.5 ${text}">
                <li>Skill để <strong>hướng dẫn</strong>, Konsist và hook để <strong>chặn</strong>.</li>
                <li>Feature đi từ Domain ra ngoài; bug thì tìm đúng tầng trước khi sửa.</li>
                <li>Thử skill bằng 10–20 prompt: tạo feature, báo bug cộc lốc và cả prompt không liên quan. Mốc tham khảo: tự trigger khoảng 90% ca liên quan.</li>
                <li>Mỗi lần AI phá luật, thêm đúng ca đó vào <code>bad-vs-good.md</code>.</li>
              </ul>
            </div>
          </section>
        </div>
      `
    }
  ]
};
