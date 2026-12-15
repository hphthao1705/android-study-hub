const header = (num, tag, title, subtitle) => `
  <div class="border-b border-slate-200 dark:border-slate-800 pb-6">
    <div class="flex items-center gap-2 mb-3">
      <span class="px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-xs font-mono font-bold">Chuyên Đề ${num}</span>
      <span class="px-2.5 py-1 rounded-md bg-teal-500/10 text-teal-600 dark:text-teal-400 border border-teal-500/20 text-xs font-mono font-bold">${tag}</span>
    </div>
    <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">${title}</h2>
    <p class="text-slate-600 dark:text-slate-400 text-sm mt-2 leading-relaxed">${subtitle}</p>
  </div>
`;

const sectionTitle = (num, title) => `
  <h3 class="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
    <span class="w-6 h-6 shrink-0 rounded-lg bg-emerald-500/10 text-emerald-500 flex items-center justify-center text-xs font-bold">${num}</span>
    ${title}
  </h3>
`;

const card = "p-4 rounded-xl bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/50 space-y-3";
const text = "text-slate-700 dark:text-slate-300 text-sm leading-relaxed";
const code = "p-3 rounded-lg bg-slate-900 text-slate-200 text-xs overflow-x-auto";
const inlineCode = "px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-emerald-600 dark:text-emerald-300 text-xs";
const th = "p-3 text-left font-semibold text-slate-900 dark:text-slate-100 border-b border-slate-200 dark:border-slate-700";
const td = "p-3 align-top text-slate-700 dark:text-slate-300 border-b border-slate-200 dark:border-slate-800";

export const playMonetizationCourse = {
  id: "google-play-monetization",
  title: "Google Play Monetization",
  category: "Monetization",
  icon: "fa-sack-dollar",
  color: "from-emerald-500 to-teal-500",
  badge: "Thực Chiến",
  description: "Thiết lập giá tiền và mô hình kiếm tiền trên Google Play Console: Paid App, In-app Products, Subscriptions và Play Billing Library.",
  lessons: [
    {
      id: "monetization-models",
      num: "01",
      badge: "Pricing",
      title: "3 Mô Hình Kiếm Tiền Trên Google Play",
      desc: "App Pricing (Paid App), One-time Products (Consumable / Non-consumable) và Subscriptions: bản chất, cơ chế và ràng buộc kỹ thuật.",
      content: `
        <div class="space-y-8">
          ${header("01", "Pricing Models", "3 Mô Hình Kiếm Tiền Trên Google Play", "Hiểu rõ bản chất, cơ chế hoạt động và các ràng buộc kỹ thuật của từng loại hình trước khi thiết lập giá trên Google Play Console.")}

          <section class="space-y-4">
            ${sectionTitle(1, "App Pricing (Giá ứng dụng / Paid App)")}
            <div class="${card}">
              <p class="${text}"><strong>Bản chất:</strong> Người dùng phải trả tiền <strong>ngay trước khi tải ứng dụng</strong> về thiết bị từ Google Play Store.</p>
              <p class="${text}"><strong>Cơ chế hoạt động:</strong></p>
              <ul class="list-disc pl-5 space-y-1.5 ${text}">
                <li>Người dùng thanh toán <strong>một lần duy nhất</strong> qua tài khoản Google Play để có quyền cài đặt và sở hữu giấy phép (license) sử dụng ứng dụng.</li>
                <li>Việc xác thực quyền sở hữu được Google Play xử lý tự động thông qua dịch vụ cấp phép (<em>Google Play Licensing / LVL</em>).</li>
              </ul>
            </div>
            <div class="p-4 rounded-xl bg-red-500/10 border border-red-500/20 space-y-2">
              <p class="text-red-700 dark:text-red-300 text-sm font-bold"><i class="fa-solid fa-triangle-exclamation mr-1"></i> Ràng buộc quan trọng: Quy tắc một chiều</p>
              <ul class="list-disc pl-5 space-y-1.5 text-red-700 dark:text-red-300 text-sm">
                <li>Nếu ứng dụng khởi tạo là <strong>Free</strong> khi xuất bản, bạn <strong>vĩnh viễn không thể chuyển thành Paid</strong>.</li>
                <li>Muốn thu phí tải, ứng dụng bắt buộc phải đặt là <strong>Paid ngay từ lần phát hành đầu tiên</strong>.</li>
                <li>Có thể đổi <strong>Paid &rarr; Free</strong> bất kỳ lúc nào, nhưng một khi đã sang Free thì <strong>không thể quay lại Paid</strong>.</li>
              </ul>
            </div>
          </section>

          <section class="space-y-4">
            ${sectionTitle(2, "One-Time Products (In-App Products / Sản phẩm mua một lần)")}
            <div class="${card}">
              <p class="${text}"><strong>Bản chất:</strong> Vật phẩm, tính năng hoặc nội dung số được mua <strong>bên trong ứng dụng</strong> thông qua <strong>Google Play Billing Library</strong>. Người dùng thanh toán một lần cho mỗi lượt mua.</p>
              <p class="${text}"><strong>Quy tắc phân loại:</strong> bất kỳ gói nào <strong>trả tiền một lần và không tự động gia hạn</strong> (non-recurring) đều được tạo ở mục <strong>One-time products</strong> trên Play Console. Việc nó là Consumable hay Non-consumable <strong>không cấu hình trên Console</strong> mà do <strong>code trong app quyết định</strong> (có gọi consume hay không).</p>
              <p class="${text}">Được chia thành 2 nhóm kỹ thuật chính:</p>
            </div>
            <div class="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700/50">
              <table class="w-full text-sm bg-white dark:bg-slate-800/30">
                <thead class="bg-slate-50 dark:bg-slate-800/60">
                  <tr>
                    <th class="${th}">Loại</th>
                    <th class="${th}">Đặc điểm</th>
                    <th class="${th}">Trường hợp sử dụng thực tế</th>
                    <th class="${th}">Xử lý trong Code</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td class="${td}"><strong>Consumable</strong><br/><em>Sản phẩm tiêu hao</em></td>
                    <td class="${td}">Có thể mua <strong>nhiều lần</strong>. Mua xong, app phải gọi lệnh tiêu thụ để người dùng có thể mua tiếp lượt sau.</td>
                    <td class="${td}">Coin, kim cương, mạng chơi game, lượt gọi API, lượt tạo ảnh, lượt spin/quay thưởng, gói dùng 30 ngày dạng mua đứt trả trước (app tự quản lý hạn dùng).</td>
                    <td class="${td}">Gọi <code class="${inlineCode}">consumeAsync()</code> sau khi xác nhận thanh toán thành công &rarr; báo Google Play vật phẩm đã tiêu thụ, cho phép tài khoản đó mua lại.</td>
                  </tr>
                  <tr>
                    <td class="${td}"><strong>Non-Consumable</strong><br/><em>Sản phẩm vĩnh viễn</em></td>
                    <td class="${td}">Chỉ mua <strong>một lần duy nhất</strong> cho mỗi tài khoản Google Play. Đổi máy hoặc cài lại app &rarr; <strong>Restore Purchase</strong> (<code class="${inlineCode}">queryPurchasesAsync()</code>) là Google Play trả lại quyền sở hữu, không bắt mua lại.</td>
                    <td class="${td}">Gói Lifetime, mở khóa Pro/Premium trọn đời, gỡ quảng cáo (Remove Ads), mở khóa toàn bộ bài học.</td>
                    <td class="${td}">Chỉ gọi <code class="${inlineCode}">acknowledgePurchase()</code> để ghi nhận quyền sở hữu vĩnh viễn. <strong>Tuyệt đối không consume</strong> &mdash; consume sẽ làm mất quyền sở hữu, không restore được.</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div class="${card}">
              <p class="${text}"><strong>Ví dụ:</strong> xử lý purchase theo từng loại sản phẩm.</p>
              <pre class="${code}"><code>fun handlePurchase(purchase: Purchase) {
    if (purchase.purchaseState != Purchase.PurchaseState.PURCHASED) return

    if (isConsumable(purchase.products.first())) {
        // Consumable: consume để user mua lại được (consume cũng tự acknowledge)
        val params = ConsumeParams.newBuilder()
            .setPurchaseToken(purchase.purchaseToken)
            .build()
        billingClient.consumeAsync(params) { result, _ ->
            if (result.responseCode == BillingResponseCode.OK) grantCoins()
        }
    } else if (!purchase.isAcknowledged) {
        // Non-consumable: chỉ acknowledge, quyền sở hữu giữ vĩnh viễn
        val params = AcknowledgePurchaseParams.newBuilder()
            .setPurchaseToken(purchase.purchaseToken)
            .build()
        billingClient.acknowledgePurchase(params) { result ->
            if (result.responseCode == BillingResponseCode.OK) unlockPremium()
        }
    }
}</code></pre>
            </div>
            <div class="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
              <p class="text-amber-700 dark:text-amber-300 text-sm"><i class="fa-solid fa-lightbulb mr-1"></i> <strong>Lưu ý:</strong> Purchase không được acknowledge (hoặc consume) trong vòng <strong>3 ngày</strong> sẽ bị Google Play <strong>tự động hoàn tiền</strong> và thu hồi quyền.</p>
            </div>
            <div class="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
              <p class="text-emerald-700 dark:text-emerald-300 text-sm"><i class="fa-solid fa-circle-check mr-1"></i> <strong>Tóm lại:</strong> gói trả tiền một lần để <strong>dùng mãi mãi</strong>, không trừ tiền định kỳ &rarr; tạo ở <strong>One-time products</strong> và xử lý dạng <strong>Non-consumable</strong> (chỉ acknowledge, không consume).</p>
            </div>
          </section>

          <section class="space-y-4">
            ${sectionTitle(3, "Subscriptions (Gói đăng ký / Gói thuê bao)")}
            <div class="${card}">
              <p class="${text}"><strong>Bản chất:</strong> Mô hình tính phí <strong>lặp lại định kỳ</strong> (tuần, tháng, quý hoặc năm) cho quyền truy cập liên tục vào nội dung, dịch vụ đám mây hoặc tính năng cao cấp.</p>
              <p class="${text}"><strong>Cơ chế hoạt động:</strong></p>
              <ul class="list-disc pl-5 space-y-1.5 ${text}">
                <li>Google Play tự động trừ tiền theo chu kỳ đã chọn cho đến khi người dùng chủ động hủy.</li>
                <li>Cấu trúc trên Google Play Console:</li>
              </ul>
              <div class="flex flex-wrap items-center gap-2 text-xs font-mono">
                <span class="px-2.5 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">Subscription ID</span>
                <i class="fa-solid fa-arrow-right text-slate-400"></i>
                <span class="px-2.5 py-1.5 rounded-lg bg-teal-500/10 text-teal-700 dark:text-teal-300 border border-teal-500/20">Base Plan <span class="opacity-70">(chu kỳ, giá cố định)</span></span>
                <i class="fa-solid fa-arrow-right text-slate-400"></i>
                <span class="px-2.5 py-1.5 rounded-lg bg-sky-500/10 text-sky-700 dark:text-sky-300 border border-sky-500/20">Offers <span class="opacity-70">(giảm giá đợt đầu, Free Trial)</span></span>
              </div>
            </div>
            <div class="grid gap-3 sm:grid-cols-3">
              <div class="${card}">
                <p class="text-sm font-bold text-slate-900 dark:text-white"><i class="fa-solid fa-gift text-emerald-500 mr-1"></i> Free trial</p>
                <p class="${text}">Dùng đầy đủ tính năng trong 3, 7 hoặc 14 ngày trước khi bắt đầu tính chu kỳ đầu tiên.</p>
              </div>
              <div class="${card}">
                <p class="text-sm font-bold text-slate-900 dark:text-white"><i class="fa-solid fa-hourglass-half text-amber-500 mr-1"></i> Grace period</p>
                <p class="${text}">Thẻ hết tiền hoặc lỗi thanh toán: Google Play gia hạn vài ngày để người dùng cập nhật thẻ, <strong>vẫn giữ quyền truy cập</strong>.</p>
              </div>
              <div class="${card}">
                <p class="text-sm font-bold text-slate-900 dark:text-white"><i class="fa-solid fa-pause text-red-500 mr-1"></i> Account hold</p>
                <p class="${text}">Trạng thái chờ xử lý thanh toán khi hết thời gian ân hạn. Người dùng <strong>mất quyền truy cập</strong> cho tới khi thanh toán thành công.</p>
              </div>
            </div>
          </section>

          <section class="space-y-4">
            ${sectionTitle(4, "Product ID: không thể xóa, chỉ có thể Deactivate")}
            <div class="${card}">
              <p class="${text}">Áp dụng cho cả <strong>One-time products</strong> và <strong>Subscriptions</strong>. Một khi Product ID đã được lưu, nó tồn tại <strong>vĩnh viễn</strong> trong dữ liệu của ứng dụng đó:</p>
              <ul class="list-disc pl-5 space-y-1.5 ${text}">
                <li><strong>Không có nút Delete:</strong> không thể xóa vĩnh viễn Product ID khỏi Play Console.</li>
                <li><strong>Không tái sử dụng được:</strong> kể cả khi bỏ sản phẩm, cũng không thể tạo sản phẩm mới trùng lại ID cũ.</li>
                <li><strong>Không sửa được ID:</strong> chỉ sửa được tên hiển thị (Name), mô tả (Description), giá (Price); Product ID là cố định tuyệt đối.</li>
              </ul>
            </div>
            <div class="${card}">
              <p class="${text}"><strong>Cách xử lý khi tạo nhầm hoặc muốn bỏ sản phẩm:</strong> Hủy kích hoạt (Deactivate).</p>
              <ol class="list-decimal pl-5 space-y-1.5 ${text}">
                <li>Vào <strong>Monetize with Play</strong> &rarr; chọn <strong>One-time products</strong> (hoặc <strong>Subscriptions</strong>).</li>
                <li>Nhấp vào sản phẩm muốn bỏ.</li>
                <li>Chuyển trạng thái từ <strong>Active</strong> sang <strong>Inactive</strong> rồi lưu lại.</li>
              </ol>
              <p class="${text}"><strong>Kết quả khi chuyển sang Inactive:</strong></p>
              <ul class="list-disc pl-5 space-y-1.5 ${text}">
                <li>Người dùng <strong>không còn thấy và không thể mua</strong> sản phẩm này qua Google Play Billing.</li>
                <li>Người đã mua trước đó (gói trọn đời / non-consumable) <strong>vẫn giữ nguyên quyền lợi</strong> và restore purchase bình thường.</li>
                <li>Muốn dùng mã khác thì tạo một sản phẩm <strong>hoàn toàn mới</strong> với Product ID mới.</li>
              </ul>
            </div>
            <div class="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
              <p class="text-amber-700 dark:text-amber-300 text-sm"><i class="fa-solid fa-lightbulb mr-1"></i> <strong>Lưu ý:</strong> vì Product ID là vĩnh viễn, hãy đặt tên có quy ước rõ ràng ngay từ đầu (ví dụ <code class="${inlineCode}">premium_lifetime</code>, <code class="${inlineCode}">coins_100</code>) trước khi bấm lưu.</p>
            </div>
          </section>

          <section class="space-y-4">
            ${sectionTitle(5, "Bảng so sánh tổng quan")}
            <div class="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700/50">
              <table class="w-full text-sm bg-white dark:bg-slate-800/30">
                <thead class="bg-slate-50 dark:bg-slate-800/60">
                  <tr>
                    <th class="${th}">Tiêu chí</th>
                    <th class="${th}">App Pricing (Paid App)</th>
                    <th class="${th}">One-time Products</th>
                    <th class="${th}">Subscriptions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td class="${td}"><strong>Thời điểm thanh toán</strong></td>
                    <td class="${td}">Trước khi cài đặt app</td>
                    <td class="${td}">Sau khi vào trong app</td>
                    <td class="${td}">Sau khi vào trong app</td>
                  </tr>
                  <tr>
                    <td class="${td}"><strong>Tần suất thu phí</strong></td>
                    <td class="${td}">1 lần duy nhất</td>
                    <td class="${td}">1 lần / nhiều lần tùy loại</td>
                    <td class="${td}">Định kỳ (tuần/tháng/năm)</td>
                  </tr>
                  <tr>
                    <td class="${td}"><strong>Dòng tiền cho Developer</strong></td>
                    <td class="${td}">Một lần ban đầu</td>
                    <td class="${td}">Theo nhu cầu người dùng</td>
                    <td class="${td}">Ổn định, tái diễn (MRR/ARR)</td>
                  </tr>
                  <tr>
                    <td class="${td}"><strong>Tỷ lệ phí nền tảng</strong></td>
                    <td class="${td}">15% (cho 1 triệu USD đầu tiên/năm)</td>
                    <td class="${td}">15% (cho 1 triệu USD đầu tiên/năm)</td>
                    <td class="${td}">15% ngay từ ngày đầu</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        </div>
      `
    },
    {
      id: "play-console-vs-gcp",
      num: "02",
      badge: "Setup",
      title: "Google Play Console vs Google Cloud",
      desc: "Phân định vai trò giữa Google Play Console và Google Cloud Platform (GCP), và khi nào mới cần đụng đến GCP (Server-side Receipt Validation).",
      content: `
        <div class="space-y-8">
          ${header("02", "Console Setup", "Google Play Console vs Google Cloud", "Hai nền tảng, hai vai trò tách biệt: Play Console lo sản phẩm &amp; thương mại, Google Cloud lo hạ tầng API &amp; backend.")}

          <div class="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
            <p class="text-emerald-700 dark:text-emerald-300 text-sm"><i class="fa-solid fa-circle-check mr-1"></i> <strong>Ý chính:</strong> Toàn bộ việc cấu hình giá bán, tiền tệ và gói sản phẩm được thực hiện trực tiếp trên <strong>Google Play Console</strong>. Google Cloud chỉ là hạ tầng kỹ thuật phía backend.</p>
          </div>

          <section class="space-y-4">
            ${sectionTitle(1, "Phân định vai trò giữa Google Play Console và Google Cloud")}
            <div class="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700/50">
              <table class="w-full text-sm bg-white dark:bg-slate-800/30">
                <thead class="bg-slate-50 dark:bg-slate-800/60">
                  <tr>
                    <th class="${th}">Nền tảng</th>
                    <th class="${th}">Vai trò chính</th>
                    <th class="${th}">Những việc thực hiện tại đây</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td class="${td}"><strong>Google Play Console</strong><br/><em>Nơi bạn thiết lập giá</em></td>
                    <td class="${td}">Quản lý sản phẩm, thương mại và phân phối app</td>
                    <td class="${td}">
                      <ul class="list-disc pl-5 space-y-1">
                        <li>Đặt giá ứng dụng (Paid App)</li>
                        <li>Tạo In-app Products &amp; Subscriptions</li>
                        <li>Cấu hình thuế, tiền tệ theo từng quốc gia</li>
                        <li>Quản lý Merchant Profile &amp; tài khoản ngân hàng nhận tiền</li>
                      </ul>
                    </td>
                  </tr>
                  <tr>
                    <td class="${td}"><strong>Google Cloud Platform (GCP)</strong><br/><em>Hạ tầng kỹ thuật</em></td>
                    <td class="${td}">Quản lý API, xác thực backend và tài nguyên server</td>
                    <td class="${td}">
                      <ul class="list-disc pl-5 space-y-1">
                        <li>Bật <strong>Google Play Android Developer API</strong></li>
                        <li>Tạo Service Account (<code class="${inlineCode}">.json</code>) để backend xác thực đơn hàng tự động</li>
                        <li>Cấu hình <strong>Pub/Sub</strong> nhận Real-time Developer Notifications (RTDN) khi user gia hạn/hủy subscription</li>
                      </ul>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section class="space-y-4">
            ${sectionTitle(2, "Khi nào mới cần đụng đến Google Cloud?")}
            <div class="${card}">
              <p class="${text}">Chỉ khi triển khai <strong>Server-side Receipt Validation</strong>: xác thực biên lai mua hàng từ server backend của bạn.</p>
              <ol class="list-decimal pl-5 space-y-2 ${text}">
                <li><strong>Tạo Service Account trên GCP:</strong> cấp quyền để backend gọi sang API của Google Play kiểm tra đơn hàng có hợp lệ không (<code class="${inlineCode}">purchases.products.get</code> hoặc <code class="${inlineCode}">purchases.subscriptions.get</code>).</li>
                <li><strong>Liên kết với Play Console:</strong> vào <strong>Play Console &rarr; API access</strong>, liên kết dự án Google Cloud đó và cấp quyền quản trị tài chính/đơn hàng cho Service Account.</li>
              </ol>
            </div>
            <div class="${card}">
              <p class="${text}"><strong>Luồng xác thực đơn hàng:</strong></p>
              <div class="flex flex-wrap items-center gap-2 text-xs font-mono">
                <span class="px-2.5 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">App nhận purchaseToken</span>
                <i class="fa-solid fa-arrow-right text-slate-400"></i>
                <span class="px-2.5 py-1.5 rounded-lg bg-teal-500/10 text-teal-700 dark:text-teal-300 border border-teal-500/20">Gửi lên Backend</span>
                <i class="fa-solid fa-arrow-right text-slate-400"></i>
                <span class="px-2.5 py-1.5 rounded-lg bg-sky-500/10 text-sky-700 dark:text-sky-300 border border-sky-500/20">Backend gọi Play Developer API (Service Account)</span>
                <i class="fa-solid fa-arrow-right text-slate-400"></i>
                <span class="px-2.5 py-1.5 rounded-lg bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-500/20">Hợp lệ &rarr; cấp quyền</span>
              </div>
            </div>
            <div class="p-4 rounded-xl bg-sky-500/10 border border-sky-500/20">
              <p class="text-sky-700 dark:text-sky-300 text-sm"><i class="fa-solid fa-circle-info mr-1"></i> <strong>Cập nhật:</strong> Play Console hiện không còn bắt buộc liên kết dự án GCP ở trang API access. Chỉ cần bật API trên GCP, rồi mời email của Service Account vào <strong>Users and permissions</strong> và cấp quyền (xem dữ liệu tài chính, quản lý đơn hàng &amp; subscription). Với subscription, nên dùng endpoint mới <code class="${inlineCode}">purchases.subscriptionsv2.get</code>.</p>
            </div>
          </section>

          <section class="space-y-4">
            ${sectionTitle(3, "Khi nào thực sự cần Google Cloud?")}
            <div class="${card}">
              <p class="${text}"><strong>Google Cloud không bắt buộc.</strong> Một app vẫn có thể publish lên Google Play, bán Paid App, In-app Products hay Subscriptions mà không cần mở GCP. Nhưng khi app có backend hoặc dùng các dịch vụ của Google, gần như chắc chắn bạn sẽ cần nó.</p>
            </div>

            <div class="grid gap-3 sm:grid-cols-2">
              <div class="p-4 rounded-xl bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/50 space-y-3">
                <p class="text-sm font-bold text-slate-900 dark:text-white"><i class="fa-solid fa-circle-xmark text-slate-400 mr-1"></i> Không cần GCP khi</p>
                <ul class="list-disc pl-5 space-y-1.5 ${text}">
                  <li>App chạy hoàn toàn offline, hoặc chỉ dùng backend riêng không liên quan đến Google (AWS, VPS…).</li>
                  <li>Chỉ bán Paid App, hoặc bán IAP/Subscription và <strong>xác thực ngay trên app</strong> (client-side): Billing Library vẫn chạy bình thường.</li>
                  <li>Không dùng Firebase, Google Maps, Google Sign-In hay API nào khác của Google.</li>
                </ul>
              </div>
              <div class="p-4 rounded-xl bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/50 space-y-3">
                <p class="text-sm font-bold text-slate-900 dark:text-white"><i class="fa-solid fa-circle-check text-emerald-500 mr-1"></i> Cần GCP khi</p>
                <ul class="list-disc pl-5 space-y-1.5 ${text}">
                  <li>Có backend xác thực đơn hàng (Server-side Receipt Validation).</li>
                  <li>Bán Subscription và cần backend biết trạng thái gia hạn/hủy (RTDN).</li>
                  <li>Dùng Play Integrity, Firebase, Google Sign-In, Maps…</li>
                  <li>Tự động publish bản build qua CI/CD.</li>
                </ul>
              </div>
            </div>

            <div class="p-4 rounded-xl bg-red-500/10 border border-red-500/20">
              <p class="text-red-700 dark:text-red-300 text-sm"><i class="fa-solid fa-triangle-exclamation mr-1"></i> <strong>Rủi ro:</strong> Chỉ xác thực trên client thì dễ bị crack hoặc giả giao dịch. Cách này chỉ chấp nhận được với app nhỏ hoặc sản phẩm giá trị thấp.</p>
            </div>

            <div class="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700/50">
              <table class="w-full text-sm bg-white dark:bg-slate-800/30">
                <thead class="bg-slate-50 dark:bg-slate-800/60">
                  <tr>
                    <th class="${th}">Tình huống</th>
                    <th class="${th}">Vì sao cần GCP</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td class="${td}"><strong>Server-side Receipt Validation</strong></td>
                    <td class="${td}">Cần Service Account để backend gọi Play Developer API kiểm tra <code class="${inlineCode}">purchaseToken</code>.</td>
                  </tr>
                  <tr>
                    <td class="${td}"><strong>Subscription thực tế</strong></td>
                    <td class="${td}">Cần <strong>Pub/Sub</strong> để nhận RTDN khi user gia hạn, hủy, rơi vào grace period hoặc account hold. Không có thì backend không biết trạng thái subscription.</td>
                  </tr>
                  <tr>
                    <td class="${td}"><strong>Play Integrity API</strong></td>
                    <td class="${td}">Phải gắn với một Cloud project để giải mã và kiểm tra token chống gian lận.</td>
                  </tr>
                  <tr>
                    <td class="${td}"><strong>Firebase</strong><br/><em>FCM, Crashlytics, Analytics, Remote Config…</em></td>
                    <td class="${td}">Mỗi Firebase project thực chất là một GCP project. Dùng Firebase tức là bạn đã có GCP, chỉ là chưa mở console GCP ra xem.</td>
                  </tr>
                  <tr>
                    <td class="${td}"><strong>Google Sign-In, Maps SDK, Places, YouTube API…</strong></td>
                    <td class="${td}">API key và OAuth Client ID được tạo trong GCP project.</td>
                  </tr>
                  <tr>
                    <td class="${td}"><strong>Tự động hóa publish</strong><br/><em>Fastlane, Gradle Play Publisher, CI/CD</em></td>
                    <td class="${td}">Cần Service Account có quyền trên Play Console để upload bản build.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div class="${card}">
              <p class="${text}"><strong>Quy tắc dễ nhớ:</strong></p>
              <ul class="list-disc pl-5 space-y-1.5 ${text}">
                <li><strong>Có server, hoặc có subscription &rarr; cần GCP.</strong></li>
                <li><strong>Dùng bất kỳ dịch vụ nào của Google ngoài Billing &rarr; đã có GCP</strong>, thường thông qua Firebase.</li>
                <li><strong>App thuần client, không dùng dịch vụ của Google &rarr; không cần.</strong></li>
              </ul>
              <p class="${text}">Thực tế, hầu hết app thương mại đều dùng Firebase nên lúc nào cũng có sẵn một GCP project. Câu hỏi thường không phải "có cần GCP không" mà là "có cần mở GCP console để cấu hình thêm không": cần khi làm server validation, RTDN, Play Integrity hoặc CI publish.</p>
            </div>
          </section>

          <div class="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
            <p class="text-amber-700 dark:text-amber-300 text-sm"><i class="fa-solid fa-lightbulb mr-1"></i> <strong>Tóm lại:</strong> Định giá bao nhiêu tiền (USD, VND...), hiển thị trên Store bao nhiêu, bạn <strong>chỉ thao tác duy nhất tại Google Play Console</strong> (mục <strong>Monetize &rarr; Products</strong>).</p>
          </div>
        </div>
      `
    },
    {
      id: "pricing-during-testing",
      num: "03",
      badge: "Testing",
      title: "Đặt Giá Khi Test: One-time vs Subscription",
      desc: "Có nên đặt giá tạm cho QC test rồi sửa lại trước Go-live? One-time product thì được, Subscription thì không nên. License Testing và cách làm chuẩn.",
      content: `
        <div class="space-y-8">
          ${header("03", "QC Testing", "Đặt Giá Khi Test: One-time vs Subscription", "Client chưa chốt giá nhưng QC cần test luồng mua: đặt giá tạm rồi sửa sau có an toàn không? Câu trả lời khác nhau hoàn toàn giữa One-time product và Subscription.")}

          <div class="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
            <p class="text-emerald-700 dark:text-emerald-300 text-sm"><i class="fa-solid fa-circle-check mr-1"></i> <strong>Ý chính:</strong> <strong>One-time product</strong> &rarr; đặt giá tạm rồi sửa sau hoàn toàn an toàn. <strong>Subscription</strong> &rarr; không nên sửa giá trên cùng một Base Plan; hãy đặt giá chính thức ngay từ đầu hoặc tạo Base Plan mới khi chốt giá.</p>
          </div>

          <section class="space-y-4">
            ${sectionTitle(1, "Không cần \"giá test\": License Testing không trừ tiền thật")}
            <div class="${card}">
              <p class="${text}">Tài khoản nằm trong danh sách <strong>License testing</strong> khi bấm mua sẽ thấy phương thức thanh toán giả lập <strong>"Test card, always approves"</strong>. Tài khoản test <strong>không bao giờ bị trừ tiền</strong>, dù sản phẩm đặt giá 1.000 VNĐ hay 10.000.000 VNĐ.</p>
              <p class="${text}"><strong>Cách thêm tester:</strong></p>
              <ol class="list-decimal pl-5 space-y-1.5 ${text}">
                <li>Vào <strong>Google Play Console</strong> (cấp tài khoản developer, không phải trong từng app) &rarr; <strong>Settings</strong> &rarr; <strong>License testing</strong>.</li>
                <li>Thêm email Google của QC/Dev (hoặc một email list) rồi lưu.</li>
                <li>Tester cài app từ một testing track (Internal / Closed testing) bằng đúng tài khoản đó.</li>
              </ol>
            </div>
            <div class="${card}">
              <p class="${text}"><strong>Chu kỳ subscription được rút ngắn tự động</strong> cho License tester, để QC kiểm tra luồng gia hạn, hủy gói, grace period nhanh chóng:</p>
              <div class="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700/50">
                <table class="w-full text-sm">
                  <thead class="bg-slate-50 dark:bg-slate-800/60">
                    <tr>
                      <th class="${th}">Chu kỳ thật</th>
                      <th class="${th}">Chu kỳ khi test</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td class="${td}">1 tuần</td><td class="${td}">5 phút</td></tr>
                    <tr><td class="${td}">1 tháng</td><td class="${td}">5 phút</td></tr>
                    <tr><td class="${td}">3 tháng</td><td class="${td}">10 phút</td></tr>
                    <tr><td class="${td}">6 tháng</td><td class="${td}">15 phút</td></tr>
                    <tr><td class="${td}">1 năm</td><td class="${td}">30 phút</td></tr>
                  </tbody>
                </table>
              </div>
              <p class="${text}">Gói test tự gia hạn tối đa <strong>6 lần</strong> rồi tự hủy.</p>
            </div>
          </section>

          <section class="space-y-4">
            ${sectionTitle(2, "One-time product: đặt giá tạm rồi sửa sau là an toàn")}
            <div class="${card}">
              <p class="${text}"><strong>Vì sao được:</strong></p>
              <ul class="list-disc pl-5 space-y-1.5 ${text}">
                <li><strong>Không có gia hạn tự động, không có nhóm giá cũ:</strong> giao dịch kết thúc ngay tại thời điểm thanh toán.</li>
                <li><strong>Đổi giá không cần build lại:</strong> vào <strong>One-time products</strong> &rarr; chọn sản phẩm &rarr; sửa giá. Giá mới có hiệu lực sau vài phút đến vài giờ.</li>
                <li><strong>Không đụng code:</strong> <code class="${inlineCode}">productId</code> giữ nguyên; <code class="${inlineCode}">queryProductDetailsAsync()</code> luôn lấy giá mới nhất từ Google Play để hiển thị.</li>
              </ul>
            </div>
            <div class="${card}">
              <p class="${text}"><strong>Nên nhập giá nào?</strong></p>
              <ul class="list-disc pl-5 space-y-1.5 ${text}">
                <li><strong>Client đã có giá dự kiến:</strong> nhập luôn giá đó. QC vừa test luồng mua miễn phí, vừa kiểm tra được định dạng tiền tệ có làm vỡ UI không (ví dụ <code class="${inlineCode}">10.000.000 ₫</code> dài hơn nhiều so với <code class="${inlineCode}">$0.99</code>).</li>
                <li><strong>Client chưa chốt giá:</strong> nhập một con số bất kỳ để kích hoạt Product ID cho QC. Khi client chốt thì sửa lại giá là xong.</li>
              </ul>
            </div>
          </section>

          <section class="space-y-4">
            ${sectionTitle(3, "Subscription: không nên đặt giá tạm rồi sửa trên cùng Base Plan")}
            <div class="${card}">
              <p class="${text}">Khi đổi giá một Base Plan đã có người đăng ký, Google Play không đơn giản áp giá mới cho tất cả. Người đăng ký cũ được giữ ở <strong>giá cũ (legacy price cohort)</strong>, và bạn phải chọn:</p>
              <ul class="list-disc pl-5 space-y-1.5 ${text}">
                <li><strong>Chỉ áp dụng cho người đăng ký mới:</strong> người cũ tiếp tục gia hạn với giá cũ &rarr; app có nhiều nhóm người dùng trả giá khác nhau.</li>
                <li><strong>Chuyển cả người cũ sang giá mới:</strong> với tăng giá, thường phải là <strong>opt-in</strong>, người dùng phải chủ động đồng ý; nếu không bấm xác nhận trước kỳ gia hạn, gói <strong>tự động bị hủy</strong>. (Opt-out price increase chỉ được dùng trong giới hạn Google cho phép về mức tăng, tần suất và quốc gia.)</li>
              </ul>
              <p class="${text}">Các nhóm giá (price cohorts) này rất khó quản lý về sau, và người dùng thật đăng ký sớm có thể bị ảnh hưởng.</p>
            </div>
            <div class="p-4 rounded-xl bg-red-500/10 border border-red-500/20">
              <p class="text-red-700 dark:text-red-300 text-sm"><i class="fa-solid fa-triangle-exclamation mr-1"></i> <strong>Rủi ro:</strong> Base Plan đã Active với giá tạm, sau đó lên production và có người dùng thật đăng ký trước khi kịp sửa giá &rarr; những người này bị kẹt ở giá tạm, hoặc bị hủy gói nếu không đồng ý tăng giá.</p>
            </div>
          </section>

          <section class="space-y-4">
            ${sectionTitle(4, "Cách làm chuẩn cho Subscription")}
            <div class="grid gap-3 sm:grid-cols-2">
              <div class="${card}">
                <p class="text-sm font-bold text-slate-900 dark:text-white"><i class="fa-solid fa-star text-emerald-500 mr-1"></i> Cách 1: Đặt luôn giá chính thức (khuyên dùng)</p>
                <ol class="list-decimal pl-5 space-y-1.5 ${text}">
                  <li>Xin client mức giá dự kiến ngay từ giai đoạn chuẩn bị test.</li>
                  <li>Tạo Subscription và Base Plan với đúng giá đó.</li>
                  <li>Thêm email QC/Dev vào <strong>License testing</strong>.</li>
                </ol>
                <p class="${text}"><strong>Kết quả:</strong> QC thấy đúng giá thật, bấm mua thì hiện thẻ test (không trừ tiền). Go-live không phải sửa gì về giá.</p>
              </div>
              <div class="${card}">
                <p class="text-sm font-bold text-slate-900 dark:text-white"><i class="fa-solid fa-code-branch text-teal-500 mr-1"></i> Cách 2: Base Plan riêng cho giai đoạn test</p>
                <p class="${text}">Dùng khi client hoàn toàn chưa biết bán giá bao nhiêu:</p>
                <ol class="list-decimal pl-5 space-y-1.5 ${text}">
                  <li>Tạo Subscription ID như bình thường, Base Plan với giá ước chừng.</li>
                  <li>Khi client chốt giá: tạo <strong>Base Plan mới</strong> với giá chính thức và <strong>Activate</strong>.</li>
                  <li><strong>Deactivate</strong> Base Plan cũ dùng lúc test.</li>
                  <li>Cập nhật <code class="${inlineCode}">basePlanId</code> trong app (hoặc backend trả về ID động) trỏ sang Base Plan mới.</li>
                </ol>
                <p class="${text}"><strong>Kết quả:</strong> không dính cohort/giá cũ nào từ giai đoạn thử nghiệm.</p>
              </div>
            </div>
            <div class="${card}">
              <p class="${text}"><strong>Ví dụ:</strong> chọn offer theo <code class="${inlineCode}">basePlanId</code> thay vì lấy phần tử đầu tiên, để đổi Base Plan chỉ cần đổi một hằng số (hoặc giá trị từ Remote Config / backend).</p>
              <pre class="${code}"><code>const val PREMIUM_BASE_PLAN_ID = "monthly-v2" // đổi từ "monthly" khi client chốt giá

val offer = productDetails.subscriptionOfferDetails
    ?.firstOrNull { it.basePlanId == PREMIUM_BASE_PLAN_ID &amp;&amp; it.offerId == null }
    ?: return

val params = BillingFlowParams.ProductDetailsParams.newBuilder()
    .setProductDetails(productDetails)
    .setOfferToken(offer.offerToken)
    .build()</code></pre>
            </div>
            <div class="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
              <p class="text-amber-700 dark:text-amber-300 text-sm"><i class="fa-solid fa-lightbulb mr-1"></i> <strong>Lưu ý:</strong> Base Plan ID cũng giống Product ID: đã Activate thì không xóa và không tái sử dụng được, chỉ Deactivate. Deactivate chỉ chặn đăng ký mới; ai đang đăng ký Base Plan cũ vẫn tiếp tục gia hạn bình thường.</p>
            </div>
          </section>

          <section class="space-y-4">
            ${sectionTitle(5, "Checklist test lại One-time product nhiều lần")}
            <div class="${card}">
              <p class="${text}">Để QC mua đi mua lại mà không bị lỗi <strong>"You already own this item"</strong> (<code class="${inlineCode}">ITEM_ALREADY_OWNED</code>):</p>
              <ul class="list-disc pl-5 space-y-1.5 ${text}">
                <li><strong>Consumable:</strong> code app bắt buộc phải gọi <code class="${inlineCode}">consumeAsync()</code> sau khi mua thành công. Nếu QC vẫn bị "already owned" thì đó là bug thật cần báo.</li>
                <li><strong>Non-consumable:</strong> sau khi test mua thành công, dev vào <strong>Play Console &rarr; Order management</strong> để <strong>refund và revoke</strong> đơn test, hoặc thêm một nút <strong>consume tạm</strong> chỉ có trong build debug để giải phóng item cho lần test sau.</li>
              </ul>
            </div>
            <div class="p-4 rounded-xl bg-red-500/10 border border-red-500/20">
              <p class="text-red-700 dark:text-red-300 text-sm"><i class="fa-solid fa-triangle-exclamation mr-1"></i> <strong>Cẩn thận:</strong> code consume non-consumable phải được bọc trong <code class="${inlineCode}">BuildConfig.DEBUG</code>. Lọt lên bản release sẽ làm người dùng thật mất quyền sở hữu gói trọn đời.</p>
            </div>
          </section>

          <section class="space-y-4">
            ${sectionTitle(6, "Bảng so sánh")}
            <div class="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700/50">
              <table class="w-full text-sm bg-white dark:bg-slate-800/30">
                <thead class="bg-slate-50 dark:bg-slate-800/60">
                  <tr>
                    <th class="${th}">Tiêu chí</th>
                    <th class="${th}">One-time Product</th>
                    <th class="${th}">Subscription</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td class="${td}"><strong>Đặt giá tạm rồi sửa sau</strong></td>
                    <td class="${td}">An toàn</td>
                    <td class="${td}">Không nên (trên cùng Base Plan)</td>
                  </tr>
                  <tr>
                    <td class="${td}"><strong>Đổi giá ảnh hưởng người mua cũ</strong></td>
                    <td class="${td}">Không</td>
                    <td class="${td}">Có: legacy cohort hoặc opt-in tăng giá</td>
                  </tr>
                  <tr>
                    <td class="${td}"><strong>Cần sửa code khi đổi giá</strong></td>
                    <td class="${td}">Không</td>
                    <td class="${td}">Không, nếu sửa giá; có (đổi <code class="${inlineCode}">basePlanId</code>) nếu tạo Base Plan mới</td>
                  </tr>
                  <tr>
                    <td class="${td}"><strong>Khuyến nghị</strong></td>
                    <td class="${td}">Nhập giá dự kiến, sửa thoải mái trước Go-live</td>
                    <td class="${td}">Đặt giá chính thức ngay, hoặc Base Plan mới khi chốt giá</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        </div>
      `
    },
    {
      id: "multi-quantity-limit",
      num: "04",
      badge: "Pricing",
      title: "\"Multi-quantity unavailable over USD 100\" Nghĩa Là Gì?",
      desc: "Thông báo trong bảng Availability and pricing không giới hạn số lần mua, mà chỉ tắt ô chọn số lượng (x2, x5) trong một lần thanh toán khi đơn giá vượt ngưỡng ~100 USD.",
      content: `
        <div class="space-y-8">
          ${header("04", "Pricing", "\"Multi-quantity unavailable over USD 100\" Nghĩa Là Gì?", "Đặt giá gói coin hơn 100 USD rồi thấy cảnh báo này ở cột cuối bảng Availability and pricing: người dùng có còn mua được nhiều lần không? Có, chỉ là không chọn được số lượng trong cùng một lần bấm mua.")}

          <div class="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
            <p class="text-emerald-700 dark:text-emerald-300 text-sm"><i class="fa-solid fa-circle-check mr-1"></i> <strong>Ý chính:</strong> đây <strong>không phải</strong> giới hạn số lần giao dịch. Nó chỉ cho biết tính năng <strong>Multi-quantity</strong> (chọn x2, x5... ngay trên pop-up thanh toán) bị tắt với sản phẩm có <strong>đơn giá</strong> vượt ngưỡng. Người dùng vẫn mua được, mỗi lượt checkout đúng <code class="${inlineCode}">quantity = 1</code>.</p>
          </div>

          <section class="space-y-4">
            ${sectionTitle(1, "Thông báo xuất hiện ở đâu")}
            <div class="${card}">
              <p class="${text}">Trong <strong>Play Console &rarr; One-time products &rarr; chọn sản phẩm &rarr; Availability and pricing</strong>, mỗi quốc gia có thêm một cột thông tin, ví dụ:</p>
              <div class="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700/50">
                <table class="w-full text-sm">
                  <thead class="bg-slate-50 dark:bg-slate-800/60">
                    <tr>
                      <th class="${th}">Quốc gia</th>
                      <th class="${th}">Giá</th>
                      <th class="${th}">Thông báo</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td class="${td}">Albania</td><td class="${td}">USD 130.11</td><td class="${td}">Multi-quantity unavailable over USD 100.00</td></tr>
                    <tr><td class="${td}">Australia</td><td class="${td}">AUD 199.99</td><td class="${td}">Multi-quantity unavailable over AUD 155.00</td></tr>
                    <tr><td class="${td}">Austria</td><td class="${td}">EUR 144.99</td><td class="${td}">Multi-quantity unavailable over EUR 94.00</td></tr>
                    <tr><td class="${td}">Argentina</td><td class="${td}">ARS 194,514.45</td><td class="${td}">Multi-quantity unavailable over ARS 149,498.50</td></tr>
                  </tbody>
                </table>
              </div>
              <p class="${text}">Ngưỡng khoảng <strong>100 USD</strong>, quy đổi sang tiền tệ địa phương nên mỗi nước một con số khác nhau. Cột <strong>Availability</strong> vẫn là <strong>Available</strong>: sản phẩm vẫn bán bình thường.</p>
            </div>
          </section>

          <section class="space-y-4">
            ${sectionTitle(2, "Multi-quantity là gì")}
            <div class="${card}">
              <p class="${text}"><strong>Multi-quantity</strong> cho phép người dùng mua nhiều đơn vị của cùng một sản phẩm trong <strong>một lần thanh toán</strong>: trên màn hình checkout của Google Play có ô chọn số lượng để tăng lên x2, x5 gói coin rồi trả tiền một lần.</p>
              <ul class="list-disc pl-5 space-y-1.5 ${text}">
                <li>Bật theo từng sản phẩm trên Play Console (tùy chọn cho phép mua nhiều hơn 1 đơn vị trong một giao dịch).</li>
                <li>Chỉ có ý nghĩa với <strong>Consumable</strong>: app đọc số lượng từ <code class="${inlineCode}">purchase.quantity</code> và cộng đúng số vật phẩm.</li>
                <li>Google đặt <strong>hạn mức trần ~100 USD cho đơn giá</strong>: nếu giá của <strong>1 item</strong> vượt ngưỡng, Google Play <strong>vô hiệu hóa ô chọn số lượng</strong>, người dùng chỉ mua được 1 đơn vị trong lượt checkout đó.</li>
              </ul>
              <pre class="${code}"><code>// Luôn nhân theo quantity, kể cả khi đa số đơn hàng chỉ có quantity = 1
val coins = coinsPerPack(purchase.products.first()) * purchase.quantity
grantCoins(userId, coins)

val params = ConsumeParams.newBuilder()
    .setPurchaseToken(purchase.purchaseToken)
    .build()
billingClient.consumeAsync(params) { result, _ -&gt; /* ... */ }</code></pre>
            </div>
            <div class="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
              <p class="text-amber-700 dark:text-amber-300 text-sm"><i class="fa-solid fa-lightbulb mr-1"></i> <strong>Lưu ý:</strong> code cộng vật phẩm nên luôn dùng <code class="${inlineCode}">quantity</code>. Nếu gói rẻ hơn bật Multi-quantity mà code mặc định cộng 1 gói, người mua x5 chỉ nhận được 1 gói.</p>
            </div>
          </section>

          <section class="space-y-4">
            ${sectionTitle(3, "Một lần bấm mua vs mua nhiều lần")}
            <div class="${card}">
              <p class="text-sm font-bold text-slate-900 dark:text-white"><i class="fa-solid fa-cart-shopping text-emerald-500 mr-1"></i> Trong 1 lần bấm mua (Single Transaction)</p>
              <p class="${text}">Giá item vượt ngưỡng (ví dụ &gt; 100 USD) &rarr; màn hình thanh toán của Google Play <strong>không hiển thị tùy chọn số lượng</strong>. Người dùng chỉ mua đúng <code class="${inlineCode}">1</code> gói cho mỗi giao dịch.</p>
            </div>
            <div class="grid gap-3 sm:grid-cols-2">
              <div class="${card}">
                <p class="text-sm font-bold text-slate-900 dark:text-white"><i class="fa-solid fa-coins text-amber-500 mr-1"></i> Consumable (vàng, gem, điểm, token...)</p>
                <p class="${text}">Người dùng mua gói 100+ USD lần thứ nhất; sau khi hệ thống <strong>consume thành công</strong>, họ bấm mua tiếp lần 2, 3, 4... trong các <strong>lượt thanh toán riêng biệt</strong>.</p>
              </div>
              <div class="${card}">
                <p class="text-sm font-bold text-slate-900 dark:text-white"><i class="fa-solid fa-lock-open text-teal-500 mr-1"></i> Non-consumable (mở khóa vĩnh viễn, remove ads)</p>
                <p class="${text}">App chỉ gọi <code class="${inlineCode}">acknowledgePurchase()</code>, không gọi <code class="${inlineCode}">consumeAsync()</code> &rarr; người dùng chỉ mua được <strong>duy nhất 1 lần</strong> cho tài khoản Google Play đó; các lần sau bị Google Play chặn (<code class="${inlineCode}">ITEM_ALREADY_OWNED</code>).</p>
              </div>
            </div>
            <div class="p-4 rounded-xl bg-red-500/10 border border-red-500/20">
              <p class="text-red-700 dark:text-red-300 text-sm"><i class="fa-solid fa-triangle-exclamation mr-1"></i> <strong>Lỗi hay gặp:</strong> gói coin 100+ USD mà người dùng không mua lại được thì nguyên nhân thường là app <strong>chưa consume</strong> giao dịch trước, không phải do thông báo Multi-quantity.</p>
            </div>
          </section>

          <section class="space-y-4">
            ${sectionTitle(4, "Tóm tắt")}
            <div class="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700/50">
              <table class="w-full text-sm bg-white dark:bg-slate-800/30">
                <thead class="bg-slate-50 dark:bg-slate-800/60">
                  <tr>
                    <th class="${th}">Tình huống</th>
                    <th class="${th}">Đơn giá &le; ~100 USD</th>
                    <th class="${th}">Đơn giá &gt; ~100 USD</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td class="${td}"><strong>Chọn số lượng trong 1 lần checkout</strong></td>
                    <td class="${td}">Được (nếu bật Multi-quantity)</td>
                    <td class="${td}">Không, luôn <code class="${inlineCode}">quantity = 1</code></td>
                  </tr>
                  <tr>
                    <td class="${td}"><strong>Consumable mua lại nhiều lần</strong></td>
                    <td class="${td}">Được, sau mỗi lần consume</td>
                    <td class="${td}">Được, sau mỗi lần consume</td>
                  </tr>
                  <tr>
                    <td class="${td}"><strong>Non-consumable mua lại</strong></td>
                    <td class="${td}">Không, 1 lần / tài khoản</td>
                    <td class="${td}">Không, 1 lần / tài khoản</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        </div>
      `
    },
    {
      id: "non-consumable-test-errors",
      num: "05",
      badge: "Testing",
      title: "QC Không Mua Được Non-consumable: Debug Theo Response Code",
      desc: "ITEM_ALREADY_OWNED (7), ITEM_UNAVAILABLE (4), DEVELOPER_ERROR (5): nguyên nhân thường gặp khi test gói mua 1 lần trên Internal/Closed testing và cách xử lý từng lỗi.",
      content: `
        <div class="space-y-8">
          ${header("05", "QC Testing", "QC Không Mua Được Non-consumable: Debug Theo Response Code", "Gói mua 1 lần (Non-consumable) không mua được trên môi trường test thường không phải bug thanh toán, mà do cơ chế quản lý quyền sở hữu và cấu hình testing track của Google Play. Đọc response code trước, sửa sau.")}

          <div class="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
            <p class="text-emerald-700 dark:text-emerald-300 text-sm"><i class="fa-solid fa-circle-check mr-1"></i> <strong>Ý chính:</strong> log <code class="${inlineCode}">billingResult.responseCode</code> và <code class="${inlineCode}">debugMessage</code> ở mọi callback. Ba mã hay gặp nhất khi test non-consumable: <strong>7</strong> (đã sở hữu), <strong>4</strong> (sản phẩm/track chưa sẵn sàng), <strong>5</strong> (code gọi sai).</p>
          </div>

          <section class="space-y-4">
            ${sectionTitle(1, "Log response code trước khi đoán")}
            <div class="${card}">
              <p class="${text}">Gửi QC build có log (hoặc hiện mã lỗi ra Toast trong build debug) để biết chính xác Google Play trả về gì:</p>
              <pre class="${code}"><code>override fun onPurchasesUpdated(result: BillingResult, purchases: List&lt;Purchase&gt;?) {
    Log.d("Billing", "code=\${result.responseCode} msg=\${result.debugMessage}")
    when (result.responseCode) {
        BillingResponseCode.OK -&gt; purchases?.forEach(::handlePurchase)
        BillingResponseCode.ITEM_ALREADY_OWNED -&gt; restorePurchases()   // 7
        BillingResponseCode.ITEM_UNAVAILABLE -&gt; { /* 4: kiểm tra track, opt-in, Active */ }
        BillingResponseCode.DEVELOPER_ERROR -&gt; { /* 5: kiểm tra productId, type, params */ }
        BillingResponseCode.USER_CANCELED -&gt; Unit
        else -&gt; { /* SERVICE_DISCONNECTED, ERROR...: retry */ }
    }
}</code></pre>
            </div>
          </section>

          <section class="space-y-4">
            ${sectionTitle(2, "ITEM_ALREADY_OWNED (code 7): tài khoản đã sở hữu gói")}
            <div class="${card}">
              <p class="${text}"><strong>Lý do:</strong> tài khoản Google của QC đã mua thành công sản phẩm này ở lần test trước. Vì là non-consumable (không consume), Google Play coi tài khoản tester đó <strong>sở hữu vĩnh viễn</strong> và chặn mọi lần mua tiếp theo. Đây là hành vi đúng, không phải bug.</p>
              <p class="${text}"><strong>Cách xử lý để QC mua lại:</strong></p>
              <ol class="list-decimal pl-5 space-y-1.5 ${text}">
                <li>Vào <strong>Google Play Console &rarr; Order management</strong>.</li>
                <li>Tìm đơn hàng test gần nhất của tài khoản QC (lọc theo email).</li>
                <li>Chọn <strong>Refund</strong> và tích <strong>Remove entitlement</strong> để thu hồi quyền sở hữu. Sau đó tài khoản QC mua lại được ngay (chi tiết ở <strong>Chuyên Đề 06</strong>).</li>
                <li>Hoặc dùng một Gmail test mới nằm trong danh sách <strong>License testing</strong>.</li>
              </ol>
            </div>
            <div class="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
              <p class="text-amber-700 dark:text-amber-300 text-sm"><i class="fa-solid fa-lightbulb mr-1"></i> <strong>Lưu ý cho dev:</strong> khi nhận code 7, app nên gọi <code class="${inlineCode}">queryPurchasesAsync()</code> và mở khóa tính năng cho người dùng (restore), thay vì chỉ báo lỗi. Người dùng thật cài lại app hoặc đổi máy cũng sẽ gặp đúng mã này. Cách consume tạm trong build debug đã nói ở <strong>Chuyên Đề 03</strong>.</p>
            </div>
          </section>

          <section class="space-y-4">
            ${sectionTitle(3, "ITEM_UNAVAILABLE (code 4): sản phẩm hoặc testing track chưa sẵn sàng")}
            <div class="${card}">
              <p class="${text}"><strong>Lý do thường gặp:</strong></p>
              <ul class="list-disc pl-5 space-y-1.5 ${text}">
                <li>App trên máy QC có <code class="${inlineCode}">applicationId</code> hoặc <code class="${inlineCode}">versionCode</code> không khớp với bản build đang có trên track (Internal / Closed testing) của Play Console.</li>
                <li>Tài khoản Google trên máy QC <strong>chưa chấp nhận lời mời test</strong> (chưa bấm link opt-in <code class="${inlineCode}">https://play.google.com/apps/testing/&lt;package_name&gt;</code>).</li>
                <li>Sản phẩm trên Play Console đang <strong>Inactive</strong>, hoặc vừa tạo/chỉnh sửa và Google chưa đồng bộ xong (có thể mất từ vài phút đến vài tiếng).</li>
              </ul>
              <p class="${text}"><strong>Checklist xử lý:</strong></p>
              <ol class="list-decimal pl-5 space-y-1.5 ${text}">
                <li>Email của QC có trong danh sách testers của track <strong>và</strong> trong <strong>License testing</strong>.</li>
                <li>QC đã mở link opt-in bằng đúng tài khoản đang đăng nhập Play Store trên máy.</li>
                <li>QC cài app từ Play Store qua testing track (cùng <code class="${inlineCode}">applicationId</code>, cùng chữ ký với bản upload).</li>
                <li>Sản phẩm hiển thị <strong>Active</strong>; <code class="${inlineCode}">productId</code> trong code trùng khớp từng ký tự.</li>
              </ol>
            </div>
          </section>

          <section class="space-y-4">
            ${sectionTitle(4, "DEVELOPER_ERROR (code 5): code gọi API sai")}
            <div class="${card}">
              <p class="${text}"><strong>Lý do:</strong> lỗi nằm ở phía app, không phải Play Console. Hay gặp nhất:</p>
              <ul class="list-disc pl-5 space-y-1.5 ${text}">
                <li>Truyền sai <code class="${inlineCode}">ProductType</code>: non-consumable phải query với <code class="${inlineCode}">ProductType.INAPP</code>, không phải <code class="${inlineCode}">SUBS</code> (và ngược lại với subscription).</li>
                <li><code class="${inlineCode}">ProductDetails</code> truyền vào <code class="${inlineCode}">BillingFlowParams</code> không lấy từ kết quả <code class="${inlineCode}">queryProductDetailsAsync()</code>, hoặc truyền sai ID.</li>
              </ul>
              <p class="${text}"><strong>Cách xử lý:</strong> xem logcat (<code class="${inlineCode}">debugMessage</code> thường nói rõ tham số nào sai), kiểm tra lại params truyền vào <code class="${inlineCode}">BillingFlowParams</code>.</p>
              <pre class="${code}"><code>val params = QueryProductDetailsParams.newBuilder()
    .setProductList(listOf(
        QueryProductDetailsParams.Product.newBuilder()
            .setProductId("remove_ads_lifetime")
            .setProductType(BillingClient.ProductType.INAPP) // non-consumable = INAPP
            .build()
    ))
    .build()</code></pre>
            </div>
            <div class="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
              <p class="text-amber-700 dark:text-amber-300 text-sm"><i class="fa-solid fa-lightbulb mr-1"></i> <strong>Lưu ý:</strong> nhớ chờ <code class="${inlineCode}">onBillingSetupFinished()</code> trả về <code class="${inlineCode}">OK</code> rồi mới query/launch. Gọi khi <code class="${inlineCode}">BillingClient</code> chưa kết nối xong thường trả về <code class="${inlineCode}">SERVICE_DISCONNECTED</code> (-1) hoặc lỗi khác; cần reconnect rồi thử lại.</p>
            </div>
          </section>

          <section class="space-y-4">
            ${sectionTitle(5, "Bảng tra nhanh")}
            <div class="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700/50">
              <table class="w-full text-sm bg-white dark:bg-slate-800/30">
                <thead class="bg-slate-50 dark:bg-slate-800/60">
                  <tr>
                    <th class="${th}">Response code</th>
                    <th class="${th}">Nguyên nhân chính</th>
                    <th class="${th}">Ai sửa / sửa ở đâu</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td class="${td}"><strong>7</strong> ITEM_ALREADY_OWNED</td>
                    <td class="${td}">Tài khoản test đã mua non-consumable trước đó</td>
                    <td class="${td}">Dev: Refund + revoke trong Order management, hoặc đổi tài khoản test</td>
                  </tr>
                  <tr>
                    <td class="${td}"><strong>4</strong> ITEM_UNAVAILABLE</td>
                    <td class="${td}">Chưa opt-in, build không khớp track, sản phẩm Inactive/chưa đồng bộ</td>
                    <td class="${td}">QC + Dev: kiểm tra Play Console, link opt-in, cài từ Play Store</td>
                  </tr>
                  <tr>
                    <td class="${td}"><strong>5</strong> DEVELOPER_ERROR</td>
                    <td class="${td}">Sai <code class="${inlineCode}">ProductType</code>, ID hoặc params</td>
                    <td class="${td}">Dev: sửa code, đọc <code class="${inlineCode}">debugMessage</code> trong logcat</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        </div>
      `
    },
    {
      id: "refund-test-order",
      num: "06",
      badge: "Testing",
      title: "Refund Đơn Test & Remove Entitlement",
      desc: "Refund đơn License testing có mất tiền không? Ý nghĩa từng trường trên màn hình Refund order, vì sao phải tích Remove entitlement, và khi nào refund mà không thu hồi quyền.",
      content: `
        <div class="space-y-8">
          ${header("06", "QC Testing", "Refund Đơn Test & Remove Entitlement", "QC đã mua gói Lifetime và bị chặn ITEM_ALREADY_OWNED. Cách reset là Refund đơn test trong Order management, nhưng phải tích đúng một ô thì tài khoản mới mua lại được.")}

          <div class="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
            <p class="text-emerald-700 dark:text-emerald-300 text-sm"><i class="fa-solid fa-circle-check mr-1"></i> <strong>Ý chính:</strong> refund đơn của License tester <strong>không mất đồng nào</strong>. Khi test nội bộ, luôn tích <strong>Remove entitlement</strong>: chỉ refund mà không tích thì tài khoản test vẫn sở hữu gói và vẫn không mua lại được.</p>
          </div>

          <section class="space-y-4">
            ${sectionTitle(1, "Nhận diện đơn test trước khi bấm Refund")}
            <div class="${card}">
              <p class="${text}">Mở <strong>Order management &rarr; chọn đơn</strong>. Một đơn mua bằng tài khoản License testing có các dấu hiệu:</p>
              <div class="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700/50">
                <table class="w-full text-sm">
                  <thead class="bg-slate-50 dark:bg-slate-800/60">
                    <tr>
                      <th class="${th}">Trường</th>
                      <th class="${th}">Ví dụ</th>
                      <th class="${th}">Ý nghĩa</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td class="${td}">Product</td><td class="${td}"><code class="${inlineCode}">Test: Lifetime (com.daily.strong ...)</code></td><td class="${td}">Tiền tố <strong>Test:</strong> &rarr; mua bằng thẻ giả lập "Test card, always approves", thẻ thật của tester không bị trừ.</td></tr>
                    <tr><td class="${td}">Estimated revenue</td><td class="${td}">AUD 0.00</td><td class="${td}">Google ghi nhận doanh thu 0, không có dòng tiền thật vào tài khoản merchant.</td></tr>
                    <tr><td class="${td}">List price / Total</td><td class="${td}">VND 1,300,000 / VND 1,274,000</td><td class="${td}">Chỉ là dữ liệu giao dịch mẫu theo giá sản phẩm, không phải tiền thật.</td></tr>
                    <tr><td class="${td}">Order status</td><td class="${td}">Processed</td><td class="${td}">Giao dịch đã hoàn tất &rarr; tài khoản đang sở hữu gói.</td></tr>
                  </tbody>
                </table>
              </div>
              <p class="${text}">Vì không có tiền thật nạp vào hay rút ra, refund đơn test <strong>không phát sinh phí giao dịch hay phí phạt</strong>. Tác dụng duy nhất (khi tích Remove entitlement) là làm sạch trạng thái sở hữu của tài khoản test.</p>
            </div>
            <div class="p-4 rounded-xl bg-red-500/10 border border-red-500/20">
              <p class="text-red-700 dark:text-red-300 text-sm"><i class="fa-solid fa-triangle-exclamation mr-1"></i> <strong>Cẩn thận:</strong> đơn <strong>không</strong> có tiền tố <strong>Test:</strong> và có Estimated revenue khác 0 là đơn của người dùng thật. Refund đơn đó là hoàn tiền thật. Luôn kiểm tra hai trường này trước khi bấm.</p>
            </div>
          </section>

          <section class="space-y-4">
            ${sectionTitle(2, "Các trường trên màn hình Refund order")}
            <div class="${card}">
              <ul class="list-disc pl-5 space-y-1.5 ${text}">
                <li><strong>Entitlement &rarr; Remove entitlement</strong> (quan trọng nhất khi test): thu hồi quyền sở hữu sản phẩm khỏi tài khoản Google. <strong>Bắt buộc tích</strong> khi reset cho QC.</li>
                <li><strong>Refund percentage / Refund amount</strong> (ví dụ <code class="${inlineCode}">100%</code> / <code class="${inlineCode}">VND 1,274,000</code>): tỷ lệ và số tiền hoàn theo đơn gốc. Với đơn test chỉ mang tính hiển thị.</li>
                <li><strong>Refund reason</strong> (ví dụ <code class="${inlineCode}">Buyer's remorse</code>): lý do hoàn tiền. Với đơn test chọn lý do nào cũng được.</li>
              </ul>
              <p class="${text}">Tích <strong>Remove entitlement</strong> rồi bấm nút <strong>Refund</strong> ở góc dưới bên phải để hoàn tất.</p>
            </div>
          </section>

          <section class="space-y-4">
            ${sectionTitle(3, "Sau khi Refund + Remove entitlement")}
            <div class="${card}">
              <p class="${text}">Google Play thu hồi quyền sở hữu, tài khoản trở về trạng thái như người dùng chưa từng mua <code class="${inlineCode}">productId</code> đó:</p>
              <ul class="list-disc pl-5 space-y-1.5 ${text}">
                <li>Lỗi <code class="${inlineCode}">ITEM_ALREADY_OWNED</code> không còn; QC mở luồng thanh toán và mua lại gói Lifetime được ngay.</li>
                <li>Nếu app vẫn hiển thị đã mở khóa: tắt hẳn app rồi mở lại để <code class="${inlineCode}">queryPurchasesAsync()</code> chạy lại và lấy danh sách quyền sở hữu mới. Nếu app tự lưu trạng thái premium (SharedPreferences, DataStore, DB) thì cần xóa dữ liệu app.</li>
              </ul>
            </div>
            <div class="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
              <p class="text-amber-700 dark:text-amber-300 text-sm"><i class="fa-solid fa-lightbulb mr-1"></i> <strong>Gợi ý cho dev:</strong> app nên coi kết quả <code class="${inlineCode}">queryPurchasesAsync()</code> (hoặc backend) là nguồn sự thật mỗi lần khởi động, thay vì chỉ tin cờ premium lưu local. Như vậy gói bị thu hồi (refund, chargeback) sẽ tự khóa lại đúng.</p>
            </div>
          </section>

          <section class="space-y-4">
            ${sectionTitle(4, "Refund mà không tích Remove entitlement")}
            <div class="${card}">
              <ul class="list-disc pl-5 space-y-1.5 ${text}">
                <li><strong>Người dùng:</strong> được hoàn tiền, nhưng Google Play <strong>không thu hồi</strong> quyền sở hữu sản phẩm.</li>
                <li><strong>App:</strong> <code class="${inlineCode}">queryPurchasesAsync(ProductType.INAPP)</code> vẫn trả về purchase đó, nên app vẫn mở khóa premium bình thường.</li>
                <li><strong>Khi test:</strong> tài khoản QC vẫn bị <code class="${inlineCode}">ITEM_ALREADY_OWNED</code>, không mua lại được.</li>
              </ul>
              <p class="${text}"><strong>Google tạo tùy chọn này để làm gì?</strong> Chủ yếu cho Customer Service trên production (<strong>goodwill refund</strong>):</p>
              <ul class="list-disc pl-5 space-y-1.5 ${text}">
                <li>Khách gặp lỗi trải nghiệm nghiêm trọng, công ty bồi thường bằng cách hoàn tiền nhưng vẫn để khách dùng tiếp gói trọn đời.</li>
                <li>Khách bị tính phí nhầm do lỗi kỹ thuật; hoàn tiền nhưng không muốn tước quyền truy cập.</li>
              </ul>
            </div>
            <div class="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
              <p class="text-amber-700 dark:text-amber-300 text-sm"><i class="fa-solid fa-lightbulb mr-1"></i> <strong>Lưu ý nếu có backend:</strong> nếu server theo dõi <strong>Voided Purchases API</strong> hoặc Real-time developer notifications và tự khóa quyền khi có refund, thì logic đó của bạn quyết định kết quả cuối cùng. Kiểm tra backend trước khi hứa với khách "hoàn tiền nhưng vẫn giữ gói".</p>
            </div>
          </section>

          <section class="space-y-4">
            ${sectionTitle(5, "Tóm tắt")}
            <div class="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700/50">
              <table class="w-full text-sm bg-white dark:bg-slate-800/30">
                <thead class="bg-slate-50 dark:bg-slate-800/60">
                  <tr>
                    <th class="${th}">Tùy chọn</th>
                    <th class="${th}">Tiền</th>
                    <th class="${th}">Quyền sở hữu</th>
                    <th class="${th}">Dùng khi</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td class="${td}"><strong>Refund + Remove entitlement</strong></td>
                    <td class="${td}">Hoàn lại</td>
                    <td class="${td}">Bị thu hồi, mua lại được</td>
                    <td class="${td}">Reset tài khoản QC; refund thông thường trên production</td>
                  </tr>
                  <tr>
                    <td class="${td}"><strong>Chỉ Refund</strong></td>
                    <td class="${td}">Hoàn lại</td>
                    <td class="${td}">Giữ nguyên</td>
                    <td class="${td}">Goodwill refund cho khách thật</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        </div>
      `
    },
    {
      id: "rtdn-webhook-setup",
      num: "07",
      badge: "Backend",
      title: "Cấu Hình & Kiểm Tra Webhook RTDN",
      desc: "Real-time Developer Notifications: Google Play đẩy sự kiện mua / gia hạn / hủy / refund qua Cloud Pub/Sub về webhook backend. Cách setup Topic, Push Subscription, liên kết Play Console và checklist kiểm tra.",
      content: `
        <div class="space-y-8">
          ${header("07", "RTDN / Webhook", "Cấu Hình & Kiểm Tra Webhook RTDN", "Thay vì backend liên tục gọi API hỏi Google user đã gia hạn chưa, hãy để Google Play chủ động báo cho backend mỗi khi trạng thái gói thay đổi.")}

          <div class="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
            <p class="text-emerald-700 dark:text-emerald-300 text-sm"><i class="fa-solid fa-circle-check mr-1"></i> <strong>Ý chính:</strong> RTDN cần đúng <strong>3 mắt xích</strong>: Topic Pub/Sub có quyền <strong>Pub/Sub Publisher</strong> cho tài khoản dịch vụ của Google Play &rarr; Push Subscription trỏ về URL webhook &rarr; Topic được khai báo trong Play Console. Thiếu một mắt xích là sự kiện không tới backend.</p>
          </div>

          <section class="space-y-4">
            ${sectionTitle(1, "Webhook và RTDN là gì?")}
            <div class="${card}">
              <ul class="list-disc pl-5 space-y-1.5 ${text}">
                <li><strong>Webhook:</strong> cơ chế giao tiếp theo sự kiện qua HTTP. Thay vì backend <em>polling</em> (hỏi liên tục), hệ thống nguồn chủ động gửi một request <code class="${inlineCode}">POST</code> chứa dữ liệu sự kiện tới một URL cố định của backend ngay khi có thay đổi.</li>
                <li><strong>RTDN (Real-time Developer Notifications):</strong> dịch vụ thông báo thời gian thực của Google Play. Khi có sự kiện (mua mới, gia hạn, hủy gia hạn, hết hạn, hoàn tiền...), Google Play đẩy thông báo vào <strong>Google Cloud Pub/Sub</strong>; Pub/Sub chuyển tiếp (push) về webhook để backend cập nhật quyền sử dụng (<em>entitlement</em>) của user.</li>
              </ul>
              <p class="${text}"><strong>Luồng dữ liệu:</strong></p>
              <div class="flex flex-wrap items-center gap-2 text-xs font-mono">
                <span class="px-2.5 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">Google Play Billing</span>
                <i class="fa-solid fa-arrow-right text-slate-400"></i>
                <span class="px-2.5 py-1.5 rounded-lg bg-sky-500/10 text-sky-700 dark:text-sky-300 border border-sky-500/20">Pub/Sub Topic</span>
                <i class="fa-solid fa-arrow-right text-slate-400"></i>
                <span class="px-2.5 py-1.5 rounded-lg bg-sky-500/10 text-sky-700 dark:text-sky-300 border border-sky-500/20">Push Subscription</span>
                <i class="fa-solid fa-arrow-right text-slate-400"></i>
                <span class="px-2.5 py-1.5 rounded-lg bg-violet-500/10 text-violet-700 dark:text-violet-300 border border-violet-500/20">Backend Webhook (HTTP POST)</span>
              </div>
            </div>
            <div class="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
              <p class="text-amber-700 dark:text-amber-300 text-sm"><i class="fa-solid fa-lightbulb mr-1"></i> <strong>RTDN chỉ là "chuông báo":</strong> thông báo chỉ chứa <code class="${inlineCode}">purchaseToken</code> và loại sự kiện, <strong>không</strong> chứa trạng thái đầy đủ của gói. Khi nhận được, backend phải gọi Google Play Developer API (ví dụ <code class="${inlineCode}">purchases.subscriptionsv2.get</code>) để lấy trạng thái thật rồi mới cập nhật DB.</p>
            </div>
          </section>

          <section class="space-y-4">
            ${sectionTitle(2, "Bước 1: Tạo Topic & cấp quyền trên Google Cloud Console")}
            <div class="${card}">
              <ol class="list-decimal pl-5 space-y-1.5 ${text}">
                <li>Mở <strong>Google Cloud Console</strong>, chọn đúng Project liên kết với ứng dụng.</li>
                <li>Vào <strong>Pub/Sub &rarr; Topics &rarr; Create topic</strong>.</li>
                <li>Đặt <strong>Topic ID</strong> (ví dụ <code class="${inlineCode}">android-webhook</code>), giữ mặc định các tùy chọn khác, bấm <strong>Create</strong>. Tên đầy đủ của topic có dạng:
                  <pre class="${code} mt-2"><code>projects/{project-id}/topics/{topic-id}</code></pre>
                </li>
                <li>Trong trang chi tiết Topic, mở bảng <strong>Permissions</strong> (bên phải) &rarr; <strong>Add principal</strong>:
                  <ul class="list-disc pl-5 mt-1.5 space-y-1">
                    <li><strong>New principals:</strong> <code class="${inlineCode}">google-play-developer-notifications@system.gserviceaccount.com</code></li>
                    <li><strong>Role:</strong> <strong>Pub/Sub Publisher</strong></li>
                    <li>Bấm <strong>Save</strong>.</li>
                  </ul>
                </li>
              </ol>
            </div>
            <div class="p-4 rounded-xl bg-red-500/10 border border-red-500/20">
              <p class="text-red-700 dark:text-red-300 text-sm"><i class="fa-solid fa-triangle-exclamation mr-1"></i> <strong>Không thêm được principal?</strong> Nếu tổ chức bật Organization Policy <strong>Domain restricted sharing</strong> (<code class="${inlineCode}">iam.allowedPolicyMemberDomains</code>), GCP sẽ chặn thêm tài khoản ngoài domain công ty, kể cả tài khoản dịch vụ của Google Play. Cần nhờ admin tổ chức tạo ngoại lệ cho project này.</p>
            </div>
          </section>

          <section class="space-y-4">
            ${sectionTitle(3, "Bước 2: Tạo Push Subscription trỏ về webhook")}
            <div class="${card}">
              <p class="${text}">Trong trang chi tiết Topic, tab <strong>Subscriptions &rarr; Create subscription</strong> (hoặc <strong>Pub/Sub &rarr; Subscriptions &rarr; Create subscription</strong>):</p>
              <div class="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700/50">
                <table class="w-full text-sm">
                  <thead class="bg-slate-50 dark:bg-slate-800/60">
                    <tr>
                      <th class="${th}">Trường</th>
                      <th class="${th}">Giá trị khuyến nghị</th>
                      <th class="${th}">Ghi chú</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td class="${td}">Subscription ID</td><td class="${td}"><code class="${inlineCode}">android-webhook-prod-sub</code></td><td class="${td}">Đặt tên phân biệt môi trường (stage / prod).</td></tr>
                    <tr><td class="${td}">Cloud Pub/Sub topic</td><td class="${td}">Topic ở Bước 1</td><td class="${td}"><code class="${inlineCode}">projects/{project-id}/topics/{topic-id}</code></td></tr>
                    <tr><td class="${td}">Delivery type</td><td class="${td}"><strong>Push</strong></td><td class="${td}">Pub/Sub chủ động gọi vào backend.</td></tr>
                    <tr><td class="${td}">Endpoint URL</td><td class="${td}"><code class="${inlineCode}">https://api.example.com/webhook/v1/google-play</code></td><td class="${td}">Bắt buộc HTTPS, đúng route và đúng môi trường.</td></tr>
                    <tr><td class="${td}">Payload unwrapping</td><td class="${td}">Tắt (mặc định)</td><td class="${td}">Tắt: body là JSON chuẩn của Pub/Sub, dữ liệu nằm trong <code class="${inlineCode}">message.data</code> dạng Base64. Bật: body là dữ liệu thô. Chọn theo cách backend parse.</td></tr>
                    <tr><td class="${td}">Acknowledgement deadline</td><td class="${td}">30 giây</td><td class="${td}">Đủ thời gian cho backend gọi Play Developer API trước khi trả <code class="${inlineCode}">2xx</code>. Quá hạn, Pub/Sub coi như lỗi và gửi lại.</td></tr>
                    <tr><td class="${td}">Message retention duration</td><td class="${td}">7 ngày (mặc định)</td><td class="${td}">Server bảo trì vài giờ vẫn không mất sự kiện; Pub/Sub tự retry.</td></tr>
                    <tr><td class="${td}">Expiration period</td><td class="${td}"><strong>Never expire</strong></td><td class="${td}">Mặc định subscription <strong>tự bị xóa sau 31 ngày không hoạt động</strong>. Với app ít giao dịch, đây là lỗi "đột nhiên mất webhook" kinh điển.</td></tr>
                  </tbody>
                </table>
              </div>
              <p class="${text}">Bấm <strong>Create</strong> (hoặc <strong>Update</strong> nếu đang sửa).</p>
            </div>
            <div class="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
              <p class="text-amber-700 dark:text-amber-300 text-sm"><i class="fa-solid fa-lightbulb mr-1"></i> <strong>Bảo mật endpoint:</strong> URL webhook là public, ai biết URL cũng gọi được. Nên bật <strong>Enable authentication</strong> trong Push Subscription (gắn một service account) để Pub/Sub gửi kèm OIDC token trong header <code class="${inlineCode}">Authorization: Bearer ...</code>; backend xác thực token này trước khi xử lý.</p>
            </div>
          </section>

          <section class="space-y-4">
            ${sectionTitle(4, "Bước 3: Liên kết Topic vào Google Play Console")}
            <div class="${card}">
              <ol class="list-decimal pl-5 space-y-1.5 ${text}">
                <li>Mở <strong>Google Play Console</strong>, chọn ứng dụng.</li>
                <li>Vào <strong>Monetize with Play &rarr; Monetization setup</strong>.</li>
                <li>Ở phần <strong>Real-time developer notifications</strong>:
                  <ul class="list-disc pl-5 mt-1.5 space-y-1">
                    <li>Tích <strong>Enable real-time notifications</strong>.</li>
                    <li><strong>Topic name:</strong> dán chính xác <code class="${inlineCode}">projects/{project-id}/topics/{topic-id}</code>.</li>
                    <li><strong>Notification content:</strong>
                      <ul class="list-disc pl-5 mt-1 space-y-1">
                        <li><em>Subscriptions and voided purchases only</em>: app chỉ bán gói định kỳ và cần theo dõi hoàn tiền.</li>
                        <li><em>Subscriptions, voided purchases, and all one-time products</em>: app có bán cả gói mua một lần (Lifetime / In-app product).</li>
                      </ul>
                    </li>
                  </ul>
                </li>
                <li>Bấm <strong>Save changes</strong> (góc dưới bên phải).</li>
              </ol>
            </div>
          </section>

          <section class="space-y-4">
            ${sectionTitle(5, "Payload backend nhận được")}
            <div class="${card}">
              <p class="${text}">Với Payload unwrapping tắt, body request có dạng:</p>
              <pre class="${code}"><code>{
  "message": {
    "data": "eyJ2ZXJzaW9uIjoiMS4wIiwicGFja2FnZU5hbWUiOi...",  // Base64
    "messageId": "136969346945",
    "publishTime": "2026-12-04T03:12:45.123Z"
  },
  "subscription": "projects/{project-id}/subscriptions/android-webhook-prod-sub"
}</code></pre>
              <p class="${text}">Giải mã Base64 <code class="${inlineCode}">message.data</code> sẽ ra một trong các dạng sau:</p>
              <pre class="${code}"><code>// Khi bấm "Send test notification"
{ "version": "1.0", "packageName": "com.example.app",
  "eventTimeMillis": "1764817965123",
  "testNotification": { "version": "1.0" } }

// Sự kiện subscription (gia hạn, hủy, hết hạn...)
{ "version": "1.0", "packageName": "com.example.app",
  "eventTimeMillis": "1764817965123",
  "subscriptionNotification": {
    "version": "1.0", "notificationType": 2,   // 2 = SUBSCRIPTION_RENEWED
    "purchaseToken": "abcd...", "subscriptionId": "premium_monthly" } }

// Có thể gặp thêm: oneTimeProductNotification, voidedPurchaseNotification</code></pre>
              <p class="${text}">Xử lý xong (kể cả khi bỏ qua thông báo test) thì trả <code class="${inlineCode}">200</code> / <code class="${inlineCode}">204</code>. Mọi mã khác <code class="${inlineCode}">2xx</code> hoặc timeout đều khiến Pub/Sub gửi lại, nên logic xử lý phải <strong>idempotent</strong> (nhận trùng một sự kiện không gây sai dữ liệu).</p>
            </div>
          </section>

          <section class="space-y-4">
            ${sectionTitle(6, "Checklist kiểm tra hệ thống đã setup đúng")}
            <div class="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700/50">
              <table class="w-full text-sm bg-white dark:bg-slate-800/30">
                <thead class="bg-slate-50 dark:bg-slate-800/60">
                  <tr>
                    <th class="${th}">Hạng mục</th>
                    <th class="${th}">Vị trí kiểm tra</th>
                    <th class="${th}">Dấu hiệu đạt (Pass)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td class="${td}"><strong>1. Quyền Publisher của Google Play</strong></td><td class="${td}">GCP &rarr; Pub/Sub &rarr; Topics &rarr; chọn Topic &rarr; <strong>Permissions</strong></td><td class="${td}">Có principal <code class="${inlineCode}">google-play-developer-notifications@system.gserviceaccount.com</code> với role <strong>Pub/Sub Publisher</strong>.</td></tr>
                  <tr><td class="${td}"><strong>2. Endpoint URL</strong></td><td class="${td}">GCP &rarr; Pub/Sub &rarr; Subscriptions &rarr; mở Subscription &rarr; <strong>Details</strong></td><td class="${td}">Delivery type là <code class="${inlineCode}">Push</code>; Push endpoint khớp từng ký tự với URL backend đúng môi trường; Expiration là <em>Never</em>.</td></tr>
                  <tr><td class="${td}"><strong>3. Kết nối từ Play Console</strong></td><td class="${td}">Play Console &rarr; Monetization setup &rarr; <strong>Send test notification</strong></td><td class="${td}">Hiện thông báo gửi thành công, không báo lỗi quyền truy cập Topic.</td></tr>
                  <tr><td class="${td}"><strong>4. Backend tiếp nhận & phản hồi</strong></td><td class="${td}">Log backend + tab <strong>Metrics</strong> của Subscription</td><td class="${td}">Backend nhận <code class="${inlineCode}">POST</code> chứa <code class="${inlineCode}">testNotification</code> và trả <code class="${inlineCode}">200</code>; biểu đồ <strong>Unacked messages</strong> không tăng tồn đọng.</td></tr>
                </tbody>
              </table>
            </div>
          </section>

          <section class="space-y-4">
            ${sectionTitle(7, "Lưu ý vận hành & lỗi thường gặp")}
            <div class="${card}">
              <p class="${text}"><strong>Tách Staging và Production</strong></p>
              <ul class="list-disc pl-5 space-y-1.5 ${text}">
                <li>Một package name chỉ khai báo được <strong>một</strong> Topic trong Play Console.</li>
                <li>Muốn cả Staging và Production cùng nhận sự kiện: tạo <strong>2 Push Subscription</strong> (một trỏ URL stage, một trỏ URL prod) cùng gắn vào <strong>một</strong> Topic. Mỗi subscription nhận một bản sao của mọi thông báo.</li>
                <li>Hệ quả: backend Staging sẽ nhận cả sự kiện của user thật. Staging chỉ được đọc / ghi log, không được thay đổi dữ liệu production.</li>
              </ul>
            </div>
            <div class="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700/50">
              <table class="w-full text-sm bg-white dark:bg-slate-800/30">
                <thead class="bg-slate-50 dark:bg-slate-800/60">
                  <tr>
                    <th class="${th}">Triệu chứng</th>
                    <th class="${th}">Nguyên nhân</th>
                    <th class="${th}">Cách xử lý</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td class="${td}">Bảng Permissions báo <em>"You don't have permission to view..."</em> hoặc nút Edit bị mờ</td><td class="${td}">Tài khoản GCP của bạn chỉ có quyền Viewer</td><td class="${td}">Nhờ DevOps / Owner cấp <strong>Pub/Sub Editor</strong> hoặc <strong>Pub/Sub Admin</strong>.</td></tr>
                  <tr><td class="${td}"><strong>Send test notification</strong> báo lỗi</td><td class="${td}">Sai tên Topic, hoặc thiếu role Pub/Sub Publisher cho tài khoản dịch vụ Google Play</td><td class="${td}">Kiểm tra lại mục 1 của checklist và chuỗi Topic name trong Play Console.</td></tr>
                  <tr><td class="${td}">Gửi test thành công nhưng <strong>Unacked messages</strong> tăng</td><td class="${td}">Lỗi phía backend: sai route (<code class="${inlineCode}">404</code>), bị chặn xác thực / tường lửa (<code class="${inlineCode}">401</code> / <code class="${inlineCode}">403</code>), lỗi server (<code class="${inlineCode}">5xx</code>) hoặc xử lý quá ack deadline</td><td class="${td}">Xem log backend; đảm bảo trả <code class="${inlineCode}">2xx</code> nhanh. Pub/Sub sẽ tiếp tục retry đến hết thời gian retention.</td></tr>
                  <tr><td class="${td}">Webhook từng chạy, rồi đột nhiên im lặng</td><td class="${td}">Subscription hết hạn do 31 ngày không hoạt động và bị xóa</td><td class="${td}">Tạo lại subscription với Expiration <strong>Never expire</strong>.</td></tr>
                </tbody>
              </table>
            </div>
          </section>
        </div>
      `
    },
    {
      id: "retention-offer-setup",
      num: "08",
      badge: "Subscription",
      title: "Cấu Hình Retention Offer Giữ Chân Khách Hủy Gói",
      desc: "Hiện ưu đãi ngay khi khách bấm hủy gói trên Google Play: gắn offer vào base plan đang bán, chọn Cohort-level, cấu hình User criteria, Offer criteria, Phases, hạn chế lạm dụng và xử lý RTDN ở backend.",
      content: `
        <div class="space-y-8">
          ${header("08", "Retention", "Cấu Hình Retention Offer Giữ Chân Khách Hủy Gói", "Khi khách bấm hủy gói trong Play Store, Google Play tự hiện một ưu đãi giảm giá cho kỳ tiếp theo. App không cần thêm UI hay phát hành build mới.")}

          <div class="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
            <p class="text-emerald-700 dark:text-emerald-300 text-sm"><i class="fa-solid fa-circle-check mr-1"></i> <strong>Ý chính:</strong> Tạo offer trên <strong>base plan đang bán</strong> của subscription hiện có, <strong>không</strong> tạo subscription ID mới. Với đợt thử đầu tiên, chọn <strong>Cohort-level</strong>, <strong>One-time offer</strong>, giảm giá <strong>1 kỳ</strong> và đặt ngày kết thúc. Backend bắt buộc phải có RTDN.</p>
          </div>

          <section class="space-y-4">
            ${sectionTitle(1, "Retention khác Win-back thế nào?")}
            <div class="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700/50">
              <table class="w-full text-sm bg-white dark:bg-slate-800/30">
                <thead class="bg-slate-50 dark:bg-slate-800/60">
                  <tr>
                    <th class="${th}">Luồng</th>
                    <th class="${th}">Khi nào xảy ra</th>
                    <th class="${th}">Ví dụ</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td class="${td}"><strong>Retention</strong> (giữ chân)</td><td class="${td}">Khách bấm hủy khi gói <strong>vẫn còn hiệu lực</strong></td><td class="${td}">Giảm 30% kỳ sau nếu khách ở lại</td></tr>
                  <tr><td class="${td}"><strong>Win-back</strong> (kéo lại)</td><td class="${td}">Gói <strong>đã hết hạn</strong>, khách đăng ký lại</td><td class="${td}">Hết hạn 30 ngày thì mời quay lại với giá giảm</td></tr>
                </tbody>
              </table>
            </div>
            <div class="${card}">
              <ul class="list-disc pl-5 space-y-1.5 ${text}">
                <li>Tắt tự gia hạn <strong>không</strong> làm mất quyền ngay. Khách vẫn dùng được đến hết kỳ đã trả.</li>
                <li>Chọn luồng theo <strong>nơi khách thanh toán</strong> (Google Play, App Store hay Stripe), không theo thiết bị khách đang dùng. Bài này chỉ nói về Google Play.</li>
              </ul>
            </div>
          </section>

          <section class="space-y-4">
            ${sectionTitle(2, "Tạo offer trên subscription cũ, không tạo ID mới")}
            <div class="${card}">
              <p class="${text}">Retention offer chỉ hiện cho <strong>người đang giữ base plan đó</strong> khi họ bấm hủy. Khách đang có một <code class="${inlineCode}">purchaseToken</code> gắn với <code class="${inlineCode}">productId</code> và <code class="${inlineCode}">basePlanId</code> hiện tại.</p>
              <ul class="list-disc pl-5 space-y-1.5 ${text}">
                <li><strong>Subscription ID mới:</strong> chưa có ai đăng ký nên không ai đủ điều kiện, offer không bao giờ hiện.</li>
                <li><strong>Offer trên base plan cũ:</strong> khi khách nhận ưu đãi, <code class="${inlineCode}">purchaseToken</code> và gói giữ nguyên, chỉ giá kỳ tiếp theo thay đổi. Backend không phải xử lý chuyển gói.</li>
              </ul>
              <p class="${text}"><strong>Đường dẫn:</strong> Play Console &rarr; <strong>Monetize with Play &rarr; Products &rarr; Subscriptions</strong> &rarr; chọn subscription hiện có &rarr; base plan tự gia hạn đang active &rarr; <strong>Add offer</strong>.</p>
              <p class="${text}">Đặt <strong>Offer ID</strong> dễ nhận biết, ví dụ <code class="${inlineCode}">retention-30off-1m</code>, vì backend sẽ dùng ID này để thống kê. Gói có nhiều base plan (tháng, năm) thì mỗi base plan cần một offer riêng.</p>
            </div>
          </section>

          <section class="space-y-4">
            ${sectionTitle(3, "Eligibility criteria: Cohort-level hay User-level?")}
            <div class="${card}">
              <p class="${text}">Ở trường <strong>Eligibility criteria</strong>, chọn <strong>Existing subscribers trying to cancel</strong>, rồi chọn một trong hai:</p>
            </div>
            <figure class="space-y-2">
              <img src="images/play-monetization/retention-eligibility-criteria.png" alt="Dropdown Eligibility criteria trên Play Console: mục Existing subscribers trying to cancel mở ra hai lựa chọn Cohort-level retention offer và User-level retention offer" class="w-full rounded-xl border border-slate-200 dark:border-slate-700/50" loading="lazy">
              <figcaption class="text-xs text-slate-500 dark:text-slate-400 text-center">Add offer &rarr; Eligibility criteria &rarr; Existing subscribers trying to cancel</figcaption>
            </figure>
            <div class="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700/50">
              <table class="w-full text-sm bg-white dark:bg-slate-800/30">
                <thead class="bg-slate-50 dark:bg-slate-800/60">
                  <tr>
                    <th class="${th}">Lựa chọn</th>
                    <th class="${th}">Cách hoạt động</th>
                    <th class="${th}">Khi nào dùng</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td class="${td}"><strong>Cohort-level retention offer</strong></td><td class="${td}">Google tự hiện offer cho mọi khách bấm hủy và khớp điều kiện bạn cấu hình.</td><td class="${td}">Đợt thử đầu tiên. Chỉ cần cấu hình, không phải code thêm.</td></tr>
                  <tr><td class="${td}"><strong>User-level retention offer</strong></td><td class="${td}">Backend tự chọn từng khách qua Play Developer API.</td><td class="${td}">Khi cần quyết định theo lịch sử khách (đã nhận trước đây chưa, dùng bao lâu, giá trị khách). Phải làm thêm backend.</td></tr>
                </tbody>
              </table>
            </div>
          </section>

          <section class="space-y-4">
            ${sectionTitle(4, "User criteria: ai đủ điều kiện")}
            <figure class="space-y-2">
              <img src="images/play-monetization/retention-user-offer-criteria.png" alt="Phần User criteria (Paid subscription duration, Minimum offer cooldown duration với One-time offer và Multiple) và Offer criteria (Start date and time, End date and time) trên Play Console" class="w-full max-w-2xl mx-auto rounded-xl border border-slate-200 dark:border-slate-700/50" loading="lazy">
              <figcaption class="text-xs text-slate-500 dark:text-slate-400 text-center">User criteria và Offer criteria (mục 4 và 5)</figcaption>
            </figure>
            <div class="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700/50">
              <table class="w-full text-sm bg-white dark:bg-slate-800/30">
                <thead class="bg-slate-50 dark:bg-slate-800/60">
                  <tr>
                    <th class="${th}">Trường</th>
                    <th class="${th}">Ý nghĩa</th>
                    <th class="${th}">Đề xuất cho đợt thử (gói tháng)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td class="${td}"><strong>Paid subscription duration</strong> (bắt buộc)</td><td class="${td}">Số ngày khách phải <strong>đã trả tiền</strong> cho gói thì mới thấy offer. Nhập <code class="${inlineCode}">0</code> thì cả khách đang free trial cũng nhận được, dễ bị lợi dụng kiểu đăng ký trial rồi hủy ngay để lấy giá giảm.</td><td class="${td}"><code class="${inlineCode}">30</code> đến <code class="${inlineCode}">60</code> ngày, tức đã trả ít nhất 1–2 kỳ.</td></tr>
                  <tr><td class="${td}"><strong>Minimum offer cooldown duration</strong></td><td class="${td}"><strong>One-time offer:</strong> mỗi khách chỉ được xem và nhận một lần. <strong>Multiple:</strong> được thấy lại sau một khoảng chờ (cooldown) do bạn đặt.</td><td class="${td}"><strong>One-time offer</strong>.</td></tr>
                </tbody>
              </table>
            </div>
            <div class="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
              <p class="text-amber-700 dark:text-amber-300 text-sm"><i class="fa-solid fa-lightbulb mr-1"></i> <strong>Chú ý chữ "view" trong One-time offer:</strong> theo mô tả trên Console, khách đã <strong>thấy</strong> offer một lần mà từ chối thì có thể lần sau cũng không thấy nữa. Hãy kiểm tra hành vi này khi test.</p>
            </div>
          </section>

          <section class="space-y-4">
            ${sectionTitle(5, "Offer criteria: thời gian chạy")}
            <div class="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700/50">
              <table class="w-full text-sm bg-white dark:bg-slate-800/30">
                <thead class="bg-slate-50 dark:bg-slate-800/60">
                  <tr>
                    <th class="${th}">Trường</th>
                    <th class="${th}">Ý nghĩa</th>
                    <th class="${th}">Đề xuất cho đợt thử</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td class="${td}"><strong>Start date and time</strong></td><td class="${td}">Thời điểm offer bắt đầu hiện. Trước đó, khách bấm hủy sẽ không thấy gì.</td><td class="${td}">Chọn ngày sau khi QA xong và backend đã sẵn sàng ghi nhận <code class="${inlineCode}">offerId</code>.</td></tr>
                  <tr><td class="${td}"><strong>End date and time</strong></td><td class="${td}"><strong>Offer runs indefinitely:</strong> chạy đến khi bạn tự tắt. <strong>Offer ends at a specified date:</strong> tự dừng vào ngày đã đặt, offer phải chạy ít nhất 24 giờ.</td><td class="${td}">Ngày kết thúc cụ thể, khoảng 4–8 tuần sau ngày bắt đầu, để có điểm dừng rõ ràng rồi đánh giá số liệu.</td></tr>
                </tbody>
              </table>
            </div>
          </section>

          <section class="space-y-4">
            ${sectionTitle(6, "Phases: giảm bao nhiêu, trong bao lâu")}
            <figure class="space-y-2">
              <img src="images/play-monetization/retention-phases.png" alt="Phần Phases trên Play Console, chưa có phase nào, ghi Add up to 1 pricing phase for subscribers to receive và nút Add phase" class="w-full rounded-xl border border-slate-200 dark:border-slate-700/50" loading="lazy">
              <figcaption class="text-xs text-slate-500 dark:text-slate-400 text-center">Retention offer chỉ cho thêm tối đa 1 pricing phase</figcaption>
            </figure>
            <div class="${card}">
              <p class="${text}">Retention offer chỉ cho tạo <strong>1 pricing phase</strong>. Hết phase đó, gói tự quay về giá gốc của base plan. Vì chỉ có 1 phase nên không làm được kiểu "tháng đầu giảm 50%, tháng sau giảm 25%".</p>
              <p class="${text}">Bấm <strong>Add phase</strong> để cấu hình. Các trường trong hộp thoại thường gồm:</p>
              <ul class="list-disc pl-5 space-y-1.5 ${text}">
                <li><strong>Loại phase:</strong> ví dụ giảm giá mỗi kỳ trong N kỳ, hoặc trả một lần cho cả giai đoạn. Đề xuất: giảm giá theo kỳ.</li>
                <li><strong>Thời lượng:</strong> số kỳ thanh toán được giảm. Đề xuất: <strong>1 kỳ</strong>.</li>
                <li><strong>Giá:</strong> giảm theo %, giảm một số tiền cố định, hoặc đặt giá cụ thể cho từng quốc gia. Đề xuất: <strong>giảm 20–30%</strong>, Google tự quy đổi cho mọi thị trường.</li>
              </ul>
            </div>
            <div class="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
              <p class="text-amber-700 dark:text-amber-300 text-sm"><i class="fa-solid fa-lightbulb mr-1"></i> Tên và lựa chọn trong hộp thoại Add phase có thể khác nhau theo phiên bản Play Console. Hãy đối chiếu với Console của bạn.</p>
            </div>
          </section>

          <section class="space-y-4">
            ${sectionTitle(7, "Khách có lợi dụng bằng cách cứ hủy để lấy giảm giá không?")}
            <div class="${card}">
              <p class="${text}">Google <strong>không</strong> xác minh khách "thật sự muốn hủy". Với Cohort-level, ai bấm hủy và khớp điều kiện đều thấy offer. Bạn không chặn được hành vi này, chỉ giới hạn được thiệt hại:</p>
              <ul class="list-disc pl-5 space-y-1.5 ${text}">
                <li><strong>Hủy sớm hay sát ngày hết hạn đều như nhau:</strong> ưu đãi chỉ áp vào kỳ gia hạn tiếp theo, chờ đến cuối kỳ mới hủy không được lợi thêm.</li>
                <li><strong>One-time offer</strong> chặn việc nhận đi nhận lại.</li>
                <li><strong>Paid subscription duration</strong> chặn kiểu "mới đăng ký đã hủy để lấy giảm giá".</li>
                <li><strong>1 phase, 1 kỳ, giảm vừa phải:</strong> mỗi lần lợi dụng được rất ít.</li>
                <li><strong>Theo dõi qua RTDN:</strong> lưu <code class="${inlineCode}">offerId</code> theo từng khách để thấy ai nhận ưu đãi rồi vẫn hủy ngay sau đó.</li>
                <li>Nếu tỷ lệ lạm dụng cao, chuyển sang <strong>User-level</strong> để backend quyết định từng khách.</li>
              </ul>
            </div>
          </section>

          <section class="space-y-4">
            ${sectionTitle(8, "Backend: RTDN và Play Developer API")}
            <div class="${card}">
              <p class="${text}">Google yêu cầu tích hợp <strong>RTDN</strong> (xem Chuyên Đề 07) để dùng retention offer. Luồng khi khách nhận ưu đãi:</p>
              <ol class="list-decimal pl-5 space-y-1.5 ${text}">
                <li>Khách bấm hủy, thấy offer và chấp nhận. Lúc này <strong>chưa bị trừ tiền</strong>.</li>
                <li>Backend nhận <code class="${inlineCode}">SUBSCRIPTION_PLAN_TRANSITION_UPDATED</code> (<code class="${inlineCode}">21</code>), báo thay đổi dự kiến. Gọi <code class="${inlineCode}">purchases.subscriptionsv2.get</code> để xác nhận <code class="${inlineCode}">offerId</code> trong <code class="${inlineCode}">lineItems[].offerDetails</code>.</li>
                <li>Đến ngày gia hạn, backend nhận <code class="${inlineCode}">SUBSCRIPTION_RENEWED</code> (<code class="${inlineCode}">2</code>). Lúc này ghi nhận doanh thu thực tế với giá đã giảm.</li>
                <li>Kỳ sau đó gói trở lại giá gốc.</li>
              </ol>
              <pre class="${code}"><code>// Ý tưởng xử lý (pseudo-code)
when (notificationType) {
  21 -> {  // SUBSCRIPTION_PLAN_TRANSITION_UPDATED
    val sub = playApi.subscriptionsv2.get(packageName, purchaseToken)
    val offerId = sub.lineItems.firstOrNull()?.offerDetails?.offerId
    analytics.recordRetentionAccepted(userId, offerId)   // không đổi entitlement
  }
  2 -> {   // SUBSCRIPTION_RENEWED
    val sub = playApi.subscriptionsv2.get(packageName, purchaseToken)
    entitlement.extend(userId, sub.lineItems.first().expiryTime)
  }
}</code></pre>
            </div>
            <div class="p-4 rounded-xl bg-red-500/10 border border-red-500/20">
              <p class="text-red-700 dark:text-red-300 text-sm"><i class="fa-solid fa-triangle-exclamation mr-1"></i> <strong>Không cấp lại quyền và không tạo subscription mới</strong> khi khách nhận offer. Quyền dùng vẫn liên tục từ trước. Xử lý phải <strong>idempotent</strong>: nhận trùng event không được cấp quyền hai lần.</p>
            </div>
          </section>

          <section class="space-y-4">
            ${sectionTitle(9, "Cấu hình gợi ý & checklist nghiệm thu")}
            <div class="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700/50">
              <table class="w-full text-sm bg-white dark:bg-slate-800/30">
                <thead class="bg-slate-50 dark:bg-slate-800/60">
                  <tr>
                    <th class="${th}">Trường</th>
                    <th class="${th}">Giá trị gợi ý (gói tháng)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td class="${td}">Eligibility criteria</td><td class="${td}">Existing subscribers trying to cancel &rarr; <strong>Cohort-level</strong></td></tr>
                  <tr><td class="${td}">Paid subscription duration</td><td class="${td}"><code class="${inlineCode}">30</code> ngày (hoặc <code class="${inlineCode}">60</code>)</td></tr>
                  <tr><td class="${td}">Minimum offer cooldown duration</td><td class="${td}"><strong>One-time offer</strong></td></tr>
                  <tr><td class="${td}">Start / End</td><td class="${td}">Sau khi QA xong / ngày cụ thể, khoảng 4–8 tuần sau</td></tr>
                  <tr><td class="${td}">Phase</td><td class="${td}">1 kỳ, giảm 20–30%</td></tr>
                </tbody>
              </table>
            </div>
            <div class="${card}">
              <p class="${text}"><strong>Test:</strong> dùng tài khoản <strong>License Testing</strong>, trên base plan hoặc subscription riêng dành cho QA. Offer thật cho production vẫn phải nằm trên base plan khách đang dùng.</p>
              <ul class="list-disc pl-5 space-y-1.5 ${text}">
                <li>Đúng người mới thấy offer; khách chưa đủ số ngày trả phí thì không thấy.</li>
                <li>Khách từ chối offer vẫn hủy được bình thường.</li>
                <li>Giá ưu đãi, ngày thu tiền và giá sau ưu đãi hiển thị đúng.</li>
                <li>Hủy cuối kỳ thì vẫn giữ quyền dùng đến hết kỳ.</li>
                <li>Nhận offer không tạo subscription trùng; event lặp không cấp quyền hai lần.</li>
                <li>One-time offer không hiện lại lần thứ hai.</li>
              </ul>
              <p class="${text}"><strong>Chỉ số cần đo:</strong> tỷ lệ khách giữ gói sau khi thấy offer, tỷ lệ khách thực sự gia hạn kỳ tiếp theo, doanh thu ròng sau giảm giá, và tỷ lệ khách nhận offer rồi hủy ngay sau kỳ giảm giá.</p>
            </div>
          </section>
        </div>
      `
    }
  ]
};
