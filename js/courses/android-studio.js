const header = (num, tag, title, subtitle) => `
  <div class="border-b border-slate-200 dark:border-slate-800 pb-6">
    <div class="flex items-center gap-2 mb-3">
      <span class="px-2.5 py-1 rounded-md bg-green-500/10 text-green-600 dark:text-green-400 border border-green-500/20 text-xs font-mono font-bold">Chuyên Đề ${num}</span>
      <span class="px-2.5 py-1 rounded-md bg-lime-500/10 text-lime-600 dark:text-lime-400 border border-lime-500/20 text-xs font-mono font-bold">${tag}</span>
    </div>
    <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">${title}</h2>
    <p class="text-slate-600 dark:text-slate-400 text-sm mt-2 leading-relaxed">${subtitle}</p>
  </div>
`;

const sectionTitle = (num, title) => `
  <h3 class="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
    <span class="w-6 h-6 shrink-0 rounded-lg bg-green-500/10 text-green-500 flex items-center justify-center text-xs font-bold">${num}</span>
    ${title}
  </h3>
`;

const card = "p-4 rounded-xl bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/50 space-y-3";
const text = "text-slate-700 dark:text-slate-300 text-sm leading-relaxed";
const code = "p-3 rounded-lg bg-slate-900 text-slate-200 text-xs overflow-x-auto";
const inlineCode = "px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-green-600 dark:text-green-300 text-xs";

export const androidStudioCourse = {
  id: "android-studio",
  title: "Android Studio",
  category: "Developer Tools",
  icon: "fa-screwdriver-wrench",
  color: "from-green-500 to-lime-500",
  badge: "Mẹo Hay",
  description: "Mẹo và cấu hình Android Studio giúp làm việc hằng ngày gọn gàng hơn: Git (branch cleanup, revert), GitHub CLI, IDE settings, công cụ debug.",
  lessons: [
    {
      id: "git-branch-cleanup",
      num: "01",
      badge: "Git",
      title: "Clean up branches",
      desc: "Remote branch đã xóa trên GitHub/GitLab nhưng Android Studio vẫn hiển thị: bật fetch.prune và dọn branch local đã merge.",
      content: `
        <div class="space-y-8">
          ${header("01", "Git", "Clean up branches", "Giữ danh sách branch trong Android Studio khớp với server và xóa các branch local không còn dùng.")}

          <section class="space-y-4">
            ${sectionTitle(1, "Vấn đề")}
            <div class="${card}">
              <ul class="list-disc pl-5 space-y-1.5 ${text}">
                <li>Nhánh <strong>Remote</strong> trên GitHub/GitLab đã xóa (thường sau khi merge PR) nhưng Android Studio <strong>vẫn hiển thị</strong> trong danh sách branch.</li>
                <li>Các phiên bản Android Studio mới <strong>không còn checkbox Prune</strong> trực tiếp trong <code class="${inlineCode}">Settings &rarr; Version Control &rarr; Git</code>.</li>
              </ul>
            </div>
          </section>

          <section class="space-y-4">
            ${sectionTitle(2, "Giải pháp tốt nhất: Tự động Prune qua Git Config")}
            <div class="${card}">
              <p class="${text}">Chạy lệnh sau trong Terminal (<strong>chỉ cần cấu hình 1 lần duy nhất</strong>):</p>
              <pre class="${code}"><code>git config --global fetch.prune true</code></pre>
              <p class="${text}"><strong>Tác dụng:</strong> mỗi lần chọn <code class="${inlineCode}">Git &rarr; Fetch</code> trên thanh menu Android Studio, danh sách Remote Branch sẽ tự động đồng bộ sạch sẽ với server.</p>
            </div>
          </section>

          <section class="space-y-4">
            ${sectionTitle(3, "Dọn dẹp thủ công bằng lệnh (khi cần)")}
            <div class="${card}">
              <p class="${text}"><strong>Xóa tracking branch remote đã mất:</strong></p>
              <pre class="${code}"><code>git fetch -p</code></pre>
            </div>
            <div class="${card}">
              <p class="${text}"><strong>Xóa các branch Local đã merge vào main/master:</strong></p>
              <pre class="${code}"><code>git branch --merged | grep -v "\\*" | grep -v -E "(main|master|develop)" | xargs -n 1 git branch -d</code></pre>
            </div>
          </section>
        </div>
      `
    },
    {
      id: "gh-cli-clone-private-repo",
      num: "02",
      badge: "GitHub CLI",
      title: "Clone private repo",
      desc: "Cài gh trên Windows qua winget, đăng nhập bằng trình duyệt (không cần tự tạo PAT) và clone private repository.",
      content: `
        <div class="space-y-8">
          ${header("02", "GitHub CLI", "Clone private repo", "Quy trình cài đặt, xác thực và dùng gh để clone private repo trên Windows.")}

          <section class="space-y-4">
            ${sectionTitle(1, "Cài đặt GitHub CLI trên Windows")}
            <div class="${card}">
              <p class="${text}">Mở PowerShell và cài tự động qua <code class="${inlineCode}">winget</code>:</p>
              <pre class="${code}"><code>winget install GitHub.cli</code></pre>
              <p class="${text}"><strong>Lưu ý:</strong> cài xong cần <strong>tắt hẳn và mở lại</strong> Terminal (hoặc IDE như Android Studio / VS Code) để hệ thống cập nhật biến môi trường <code class="${inlineCode}">PATH</code>.</p>
              <p class="${text}"><strong>Kiểm tra cài đặt:</strong></p>
              <pre class="${code}"><code>gh --version</code></pre>
              <p class="${text}"><strong>Xử lý nhanh nếu terminal chưa nhận lệnh:</strong> thêm đường dẫn tạm thời vào phiên làm việc hiện tại:</p>
              <pre class="${code}"><code>$env:Path += ";$env:ProgramFiles\\GitHub CLI"</code></pre>
            </div>
          </section>

          <section class="space-y-4">
            ${sectionTitle(2, "Xác thực tài khoản GitHub (gh auth login)")}
            <div class="${card}">
              <p class="${text}">Đăng nhập nhanh qua trình duyệt, <strong>không cần tự tạo Personal Access Token (PAT)</strong> thủ công:</p>
              <pre class="${code}"><code>gh auth login -h github.com -p https -w</code></pre>
              <ul class="list-disc pl-5 space-y-1.5 ${text}">
                <li><code class="${inlineCode}">-h github.com</code>: chọn host GitHub.com.</li>
                <li><code class="${inlineCode}">-p https</code>: chọn giao thức HTTPS.</li>
                <li><code class="${inlineCode}">-w</code>: mở luồng đăng nhập qua Web Browser.</li>
              </ul>
            </div>
            <div class="${card}">
              <p class="${text}"><strong>Các bước thực hiện:</strong></p>
              <ol class="list-decimal pl-5 space-y-1.5 ${text}">
                <li>Terminal hiển thị mã xác thực 8 ký tự dạng <code class="${inlineCode}">XXXX-XXXX</code>. Copy mã này.</li>
                <li>Nhấn <strong>Enter</strong> để mở trang <code class="${inlineCode}">https://github.com/login/device</code> trên trình duyệt.</li>
                <li>Dán mã vào ô xác nhận &rarr; <strong>Continue</strong> &rarr; <strong>Authorize github</strong>.</li>
                <li>Kiểm tra trạng thái đăng nhập:</li>
              </ol>
              <pre class="${code}"><code>gh auth status</code></pre>
            </div>
          </section>

          <section class="space-y-4">
            ${sectionTitle(3, "Clone repository về máy")}
            <div class="${card}">
              <p class="${text}">Di chuyển terminal đến <strong>thư mục cha</strong> nơi muốn lưu dự án (ví dụ <code class="${inlineCode}">D:\\</code>), rồi chạy:</p>
              <pre class="${code}"><code>gh repo clone &lt;ten-to-chuc-hoac-username&gt;/&lt;ten-repo&gt;</code></pre>
              <p class="${text}"><strong>Ví dụ:</strong></p>
              <pre class="${code}"><code>gh repo clone Ganbaru-Method/dailystrong-android</code></pre>
            </div>
          </section>

          <section class="space-y-4">
            ${sectionTitle(4, "Mẹo & lưu ý quan trọng")}
            <div class="${card}">
              <ul class="list-disc pl-5 space-y-1.5 ${text}">
                <li><strong>Vị trí lưu thư mục:</strong> <code class="${inlineCode}">gh repo clone</code> tạo thư mục dự án mới ngay tại thư mục hiện hành của terminal. Tránh đứng bên trong một dự án Git khác khi chạy lệnh để không bị lồng repository (<em>nested repo</em>).</li>
                <li><strong>Lỡ clone nhầm chỗ?</strong> Di chuyển thư mục bằng PowerShell:</li>
              </ul>
              <pre class="${code}"><code>Move-Item -Path "ten-thu-muc-repo" -Destination "D:\\"</code></pre>
            </div>
          </section>
        </div>
      `
    },
    {
      id: "git-revert-merge-commit",
      num: "03",
      badge: "Git",
      title: "Git revert",
      desc: "Khác nhau giữa revert và reset, cách revert một commit thường và một merge commit (-m 1), ví dụ thực tế gỡ PR #224 khỏi develop.",
      content: `
        <div class="space-y-8">
          ${header("03", "Git", "Git revert", "Feature đã merge vào develop nhưng cần gỡ ra (chưa kịp release, phát hiện bug, đổi kế hoạch). Cách làm an toàn, không viết lại lịch sử chung của team.")}

          <section class="space-y-4">
            ${sectionTitle(1, "revert khác reset thế nào?")}
            <div class="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700/50">
              <table class="w-full text-sm bg-white dark:bg-slate-800/30">
                <thead class="bg-slate-50 dark:bg-slate-800/60">
                  <tr>
                    <th class="text-left p-3 font-semibold text-slate-900 dark:text-white"></th>
                    <th class="text-left p-3 font-semibold text-slate-900 dark:text-white"><code class="${inlineCode}">git revert</code></th>
                    <th class="text-left p-3 font-semibold text-slate-900 dark:text-white"><code class="${inlineCode}">git reset</code></th>
                  </tr>
                </thead>
                <tbody class="${text}">
                  <tr class="border-t border-slate-200 dark:border-slate-700/50">
                    <td class="p-3 font-semibold">Cách làm</td>
                    <td class="p-3">Tạo <strong>commit mới</strong> có nội dung ngược lại commit cũ</td>
                    <td class="p-3">Kéo con trỏ nhánh lùi về commit trước, bỏ các commit phía sau</td>
                  </tr>
                  <tr class="border-t border-slate-200 dark:border-slate-700/50">
                    <td class="p-3 font-semibold">Lịch sử</td>
                    <td class="p-3">Giữ nguyên, chỉ thêm 1 commit</td>
                    <td class="p-3">Bị viết lại, phải <code class="${inlineCode}">push --force</code></td>
                  </tr>
                  <tr class="border-t border-slate-200 dark:border-slate-700/50">
                    <td class="p-3 font-semibold">Dùng khi</td>
                    <td class="p-3">Nhánh <strong>đã push, người khác đã pull</strong> (develop, main)</td>
                    <td class="p-3">Commit chỉ nằm ở máy mình, chưa push</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div class="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
              <p class="text-amber-700 dark:text-amber-300 text-sm"><i class="fa-solid fa-lightbulb mr-1"></i> <strong>Quy tắc:</strong> với nhánh chung như <code class="${inlineCode}">develop</code>, luôn dùng <code class="${inlineCode}">revert</code>. Reset rồi force push sẽ làm lệch lịch sử của mọi người đang làm trên nhánh đó.</p>
            </div>
          </section>

          <section class="space-y-4">
            ${sectionTitle(2, "Revert một commit thường")}
            <div class="${card}">
              <p class="${text}">Commit thường chỉ có 1 commit cha, nên Git biết ngay phải "đảo ngược" so với cái gì:</p>
              <pre class="${code}"><code>git revert &lt;commit-hash&gt;</code></pre>
              <p class="${text}">Git mở trình soạn thảo với message mặc định <code class="${inlineCode}">Revert "..."</code>. Lưu và đóng là xong. Thêm <code class="${inlineCode}">--no-edit</code> để giữ message mặc định, không mở trình soạn thảo.</p>
            </div>
          </section>

          <section class="space-y-4">
            ${sectionTitle(3, "Revert một merge commit: vì sao cần -m 1")}
            <div class="${card}">
              <p class="${text}">Merge commit có <strong>2 commit cha</strong>, nên chạy <code class="${inlineCode}">git revert &lt;merge-hash&gt;</code> không kèm gì sẽ báo lỗi <em>"is a merge but no -m option was given"</em>. Phải chỉ cho Git biết cha nào là "dòng chính" cần quay về:</p>
              <ul class="list-disc pl-5 space-y-1.5 ${text}">
                <li><strong>Cha 1</strong>: nhánh đích lúc merge (ở đây là <code class="${inlineCode}">develop</code>).</li>
                <li><strong>Cha 2</strong>: đầu nhánh feature được merge vào.</li>
              </ul>
              <p class="${text}"><code class="${inlineCode}">-m 1</code> nghĩa là: "giữ develop như trước khi merge, bỏ toàn bộ thay đổi mà nhánh feature mang vào". Tất cả commit của feature được gỡ trong <strong>một commit revert duy nhất</strong>.</p>
              <p class="${text}">Kiểm tra thứ tự cha nếu không chắc:</p>
              <pre class="${code}"><code>git show --no-patch --format="%H%nParents: %P%n%s" &lt;merge-hash&gt;</code></pre>
            </div>
          </section>

          <section class="space-y-4">
            ${sectionTitle(4, "Ví dụ thực tế: gỡ PR #224 (GSP-1160 haptics) khỏi develop")}
            <div class="${card}">
              <p class="${text}">Mở tab <strong>Git</strong> &rarr; <strong>Log</strong> trong Android Studio, tìm đúng merge commit của PR cần gỡ. Ở đây là <code class="${inlineCode}">39352ad9</code> &mdash; <em>Merge pull request #224 from Ganbaru-Method/feat/gsp-1160-implement-haptics</em>. Nhánh feature có 2 commit bên dưới:</p>
              <ul class="list-disc pl-5 space-y-1.5 ${text}">
                <li><code class="${inlineCode}">feat: haptics for onboarding, sign-up and workouts (GSP-1160)</code></li>
                <li><code class="${inlineCode}">fix: buzz when a timed set reaches 0 (GSP-1160)</code></li>
              </ul>
            </div>
            <figure class="space-y-2">
              <img src="images/android-studio/git-revert-merge-commit.png" alt="Git Log trong Android Studio: dòng Merge pull request #224 from Ganbaru-Method/feat/gsp-1160-implement-haptics được chọn, bên dưới là 2 commit của nhánh feature; khung bên phải hiện No merged conflicts và chi tiết commit 39352ad9" class="w-full rounded-xl border border-slate-200 dark:border-slate-700/50" loading="lazy">
              <figcaption class="text-xs text-slate-500 dark:text-slate-400 text-center">Git &rarr; Log: chọn merge commit 39352ad9 của PR #224</figcaption>
            </figure>
            <div class="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
              <p class="text-amber-700 dark:text-amber-300 text-sm"><i class="fa-solid fa-lightbulb mr-1"></i> <strong>Khung bên phải báo "No merged conflicts"?</strong> Bình thường. Với merge commit, Android Studio mặc định chỉ hiện phần conflict đã giải quyết lúc merge; merge này không có conflict nên khung trống. Bấm <strong>Show changes to parents</strong> để xem toàn bộ thay đổi feature mang vào.</p>
            </div>
            <div class="${card}">
              <p class="${text}">Chạy trong Terminal:</p>
              <pre class="${code}"><code>git checkout develop
git pull origin develop
git revert -m 1 39352ad9</code></pre>
              <p class="${text}">Nếu trình soạn thảo commit message hiện lên thì lưu lại. Sau đó đẩy lên:</p>
              <pre class="${code}"><code>git push origin develop</code></pre>
              <p class="${text}">Nếu <code class="${inlineCode}">develop</code> có branch protection (không push thẳng được), tạo nhánh riêng rồi mở PR:</p>
              <pre class="${code}"><code>git checkout -b revert/gsp-1160-haptics
git revert -m 1 39352ad9
git push -u origin revert/gsp-1160-haptics</code></pre>
            </div>
          </section>

          <section class="space-y-4">
            ${sectionTitle(5, "Khi revert bị conflict")}
            <div class="${card}">
              <p class="${text}">Nếu sau khi merge feature đã có commit khác sửa cùng file, revert có thể dừng giữa chừng vì conflict:</p>
              <ol class="list-decimal pl-5 space-y-1.5 ${text}">
                <li>Mở file bị conflict, sửa (hoặc dùng cửa sổ <strong>Resolve Conflicts</strong> của Android Studio).</li>
                <li><code class="${inlineCode}">git add &lt;file&gt;</code></li>
                <li><code class="${inlineCode}">git revert --continue</code></li>
              </ol>
              <p class="${text}">Muốn bỏ ngang, quay về như chưa chạy revert:</p>
              <pre class="${code}"><code>git revert --abort</code></pre>
            </div>
          </section>

          <section class="space-y-4">
            ${sectionTitle(6, "Muốn đưa feature trở lại sau này")}
            <div class="${card}">
              <p class="${text}"><strong>Bẫy hay gặp:</strong> merge lại đúng nhánh <code class="${inlineCode}">feat/gsp-1160-implement-haptics</code> sẽ <strong>không</strong> mang code về. Git thấy các commit đó đã có trong lịch sử develop rồi, nên không áp dụng lại.</p>
              <p class="${text}">Cách đúng là <strong>revert chính commit revert</strong> (commit thường, không cần <code class="${inlineCode}">-m</code>):</p>
              <pre class="${code}"><code>git revert &lt;hash-cua-commit-revert&gt;</code></pre>
              <p class="${text}">Sau đó các commit sửa thêm cho feature có thể merge bình thường.</p>
            </div>
          </section>

          <section class="space-y-4">
            ${sectionTitle(7, "Lệnh tham khảo nhanh")}
            <div class="${card}">
              <ul class="list-disc pl-5 space-y-1.5 ${text}">
                <li><code class="${inlineCode}">git revert &lt;hash&gt;</code>: revert một commit thường.</li>
                <li><code class="${inlineCode}">git revert -m 1 &lt;merge-hash&gt;</code>: revert merge commit, giữ phía nhánh đích.</li>
                <li><code class="${inlineCode}">git revert --no-edit &lt;hash&gt;</code>: dùng message mặc định.</li>
                <li><code class="${inlineCode}">git revert --no-commit A^..B</code>: gom revert nhiều commit liên tiếp (A đến B) thành một commit, rồi <code class="${inlineCode}">git commit</code>.</li>
                <li><code class="${inlineCode}">git revert --continue</code> / <code class="${inlineCode}">--abort</code>: tiếp tục hoặc huỷ khi có conflict.</li>
              </ul>
            </div>
          </section>
        </div>
      `
    }
  ]
};
