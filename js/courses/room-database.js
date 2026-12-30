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
const code = "";

const roomSeniorGuideLesson = {
  id: "room-senior-guide",
  num: "01",
  badge: "Fundamentals",
  title: "Tổng quan Room & SQLite",
  desc: "Cẩm nang chuyên sâu về SQLite Type Affinity, chuẩn hóa quan hệ 1-N, Concurrency WAL, InvalidationTracker, Transaction an toàn, tối ưu Indexing, Migration chuẩn Production và tích hợp Clean Architecture.",
  content: `
  ${header("01", "Fundamentals", "Tổng quan Room & SQLite", "Từ kiểu dữ liệu SQLite, quan hệ 1-N và WAL đến index, migration và Clean Architecture.")}
  <div class="lesson-prose">
    <h2>1. Nền Tảng SQLite & Hệ Thống Kiểu Dữ Liệu</h2>
    <p>Khác với các hệ quản trị CSDL dùng Static Typing (PostgreSQL, MySQL), SQLite hoạt động theo cơ chế <strong>Dynamic Typing thông qua Type Affinity</strong>. Kiểu dữ liệu gắn liền với <em>giá trị thực tế được lưu</em>, không gắn cố định vào định nghĩa cột.</p>

    <div class="table-responsive">
      <table class="table table-bordered">
        <thead>
          <tr>
            <th>Kiểu dữ liệu SQLite</th>
            <th>Bản chất kỹ thuật</th>
            <th>Ánh xạ Kotlin mặc định</th>
            <th>Lưu ý thực tế khi thiết kế Schema</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>NULL</code></td>
            <td>Giá trị rỗng / không tồn tại</td>
            <td><code>null</code> (<code>String?</code>, <code>Int?</code>)</td>
            <td>Chiếm ít dung lượng nhất. <code>NULL = NULL</code> trả về <code>NULL</code>, không phải <code>true</code>, nên <code>WHERE col = NULL</code> không khớp dòng nào. Dùng <code>IS NULL</code>.</td>
          </tr>
          <tr>
            <td><code>INTEGER</code></td>
            <td>Số nguyên có dấu, tự co giãn 1 đến 8 bytes</td>
            <td><code>Byte</code>, <code>Short</code>, <code>Int</code>, <code>Long</code>, <code>Boolean</code></td>
            <td>Tiết kiệm bộ nhớ tối đa. Ví dụ số <code>5</code> chỉ tốn 1 byte lưu trữ dù khai báo 64-bit.</td>
          </tr>
          <tr>
            <td><code>REAL</code></td>
            <td>Số thực 8-byte IEEE floating point</td>
            <td><code>Float</code>, <code>Double</code></td>
            <td>Thích hợp cho tọa độ GPS, chỉ số vật lý. <strong>Không dùng lưu tiền tệ</strong> do sai số dấu phẩy động (nên dùng <code>Long</code> cents).</td>
          </tr>
          <tr>
            <td><code>TEXT</code></td>
            <td>Chuỗi mã hóa UTF-8, UTF-16</td>
            <td><code>String</code>, <code>Char</code></td>
            <td>Không cần giới hạn độ dài như <code>VARCHAR(255)</code>. Giới hạn mặc định lên đến 1GB.</td>
          </tr>
          <tr>
            <td><code>BLOB</code></td>
            <td>Binary Large Object (chuỗi bytes nguyên bản)</td>
            <td><code>ByteArray</code></td>
            <td>Lưu vector nhị phân, dữ liệu mã hóa. Tránh lưu ảnh lớn (&gt; 1–2MB) trực tiếp để tránh tràn <code>CursorWindow</code>.</td>
          </tr>
        </tbody>
      </table>
    </div>

    <hr/>

    <h2>2. Kiến Trúc Cốt Lõi Của Room</h2>
    <p>Room là tầng ORM bọc quanh SQLite, loại bỏ mã khung lặp đi lặp lại và kiểm tra xác thực câu lệnh SQL ngay thời điểm biên dịch thông qua KSP.</p>

    <ul>
      <li><strong><code>@Entity</code> (Data Model):</strong> Định nghĩa bảng trong SQLite. Mỗi instance đại diện cho một bản ghi (row). Hỗ trợ <code>@PrimaryKey(autoGenerate = true)</code>, <code>@ColumnInfo(name = "...")</code> và <code>@Ignore</code>.</li>
      <li><strong><code>@Dao</code> (Data Access Object):</strong> Interface định nghĩa các truy vấn CRUD (<code>@Insert</code>, <code>@Update</code>, <code>@Delete</code>, <code>@Query</code>). Mọi thao tác I/O thông thường bắt buộc là <code>suspend fun</code> chạy trên background thread.</li>
      <li><strong><code>@Database</code>:</strong> Abstract class kế thừa <code>RoomDatabase</code>, giữ kết nối database, quản lý version và migration.</li>
    </ul>
    <p>Cách Room sinh code và chuyển kiểu dữ liệu với <code>@TypeConverter</code>: xem <a class="lesson-link" href="#/room-database-senior/room-sqlite-type-converter">bài 02, Codegen & TypeConverters</a>.</p>

    <hr/>

    <h2>3. Chuẩn Hóa Dữ Liệu: Quan Hệ 1-N (One-to-Many) Thay Thế JSON</h2>
    <p>Lưu danh sách dạng chuỗi JSON khiến truy vấn tìm kiếm <code>WHERE tag = ?</code> rơi vào $O(N)$ (Full Table Scan). Chuẩn hóa sang quan hệ 1-N giúp đạt tốc độ truy vấn $O(\\log N)$ nhờ B-Tree Index và đảm bảo toàn vẹn dữ liệu.</p>

    <pre><code class="language-kotlin">// Bảng Cha: notes (1)
@Entity(tableName = "notes")
data class NoteEntity(
    @PrimaryKey(autoGenerate = true)
    @ColumnInfo(name = "note_id")
    val noteId: Long = 0,
    val title: String,
    val content: String
)

// Bảng Con: tags (N)
@Entity(
    tableName = "tags",
    foreignKeys = [
        ForeignKey(
            entity = NoteEntity::class,
            parentColumns = ["note_id"],
            childColumns = ["note_id"],
            onDelete = ForeignKey.CASCADE // Xóa Note -> Tự xóa hết Tag liên quan
        )
    ],
    indices = [
        Index(value = ["note_id"]),  // Tối ưu JOIN
        Index(value = ["tag_name"]) // Tối ưu tìm kiếm theo tên tag
    ]
)
data class TagEntity(
    @PrimaryKey(autoGenerate = true)
    @ColumnInfo(name = "tag_id")
    val tagId: Long = 0,
    @ColumnInfo(name = "note_id")
    val noteId: Long,
    @ColumnInfo(name = "tag_name")
    val tagName: String
)
</code></pre>

    <p>Tạo DTO trung gian và DAO với <code>@Transaction</code>:</p>
    <pre><code class="language-kotlin">data class NoteWithTags(
    @Embedded val note: NoteEntity,
    @Relation(
        parentColumn = "note_id",
        entityColumn = "note_id"
    )
    val tags: List&lt;TagEntity&gt;
)

@Dao
interface NoteDao {
    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertNote(note: NoteEntity): Long

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertTags(tags: List&lt;TagEntity&gt;)

    @Transaction
    suspend fun insertNoteWithTags(note: NoteEntity, tags: List&lt;String&gt;) {
        val noteId = insertNote(note)
        val tagEntities = tags.map { TagEntity(noteId = noteId, tagName = it) }
        insertTags(tagEntities)
    }

    // Luôn cần @Transaction khi query Relation để tránh Dirty Read
    @Transaction
    @Query("SELECT * FROM notes")
    fun getNotesWithTags(): Flow&lt;List&lt;NoteWithTags&gt;&gt;

    @Transaction
    @Query("""
        SELECT * FROM notes 
        INNER JOIN tags ON notes.note_id = tags.note_id 
        WHERE tags.tag_name = :tagQuery
    """)
    fun getNotesByTag(tagQuery: String): Flow&lt;List&lt;NoteWithTags&gt;&gt;
}
</code></pre>

    <hr/>

    <h2>4. Concurrency & Quản Lý Dữ Liệu Tầng Thấp</h2>
    <ul>
      <li><strong>Cơ chế InvalidationTracker:</strong> Room tạo bảng ngầm <code>room_table_modification_log</code> và gắn triggers (<code>INSERT</code>, <code>UPDATE</code>, <code>DELETE</code>) lên các bảng quan sát. Khi dữ liệu đổi, tracker trên background thread phát hiện cờ và kích hoạt re-query cho các luồng <code>Flow&lt;T&gt;</code>.</li>
      <li><strong>WAL (Write-Ahead Logging) vs Rollback Journal:</strong>
        <ul>
          <li><em>Rollback Journal:</em> Tạo bản sao trang dữ liệu cũ vào journal file khi ghi. Khóa toàn bộ database (Read chặn Write, Write chặn Read).</li>
          <li><em>WAL Mode (Mặc định từ Android 9):</em> Thao tác ghi được nối vào file <code>-wal</code> riêng biệt. Cho phép <strong>1 Writer hoạt động song song với nhiều Reader</strong> mà không gây nghẽn.</li>
        </ul>
      </li>
      <li><strong>ACID & Transactions:</strong>
        <ul>
          <li>Đảm bảo tính Nguyên tử (Atomicity), Nhất quán (Consistency), Cô lập (Isolation) và Bền bỉ (Durability).</li>
          <li>Sử dụng khi cập nhật nhiều bảng liên quan, xử lý batch insert hàng loạt để tăng tốc ghi, và bọc các truy vấn <code>@Relation</code>.</li>
        </ul>
      </li>
    </ul>

    <hr/>

    <h2>5. Tối Ưu Hiệu Năng Truy Vấn (Performance Tuning)</h2>
    <ol>
      <li><strong>Đánh Index có chọn lọc:</strong> Thêm <code>indices = [Index(value = ["col_name"])]</code> cho các cột hay dùng trong <code>WHERE</code>, <code>JOIN</code>, <code>ORDER BY</code>. Tránh đánh dư thừa vì sẽ làm chậm các lệnh ghi (phải cập nhật lại cây B-Tree).</li>
      <li><strong>Tránh <code>SELECT *</code> bằng Partial Entities:</strong> Chỉ select những cột cần hiển thị trên UI vào một data class riêng để giảm dung lượng tải qua <code>CursorWindow</code> (giới hạn 2MB).</li>
      <li><strong>Tận dụng Paging 3:</strong> Trả về <code>PagingSource&lt;Int, Entity&gt;</code> từ DAO để tải dữ liệu theo từng trang nhỏ thay vì load hàng ngàn items vào RAM.</li>
    </ol>

    <hr/>

    <h2>6. Chiến Lược Database Migration Chuẩn Production</h2>
    <div class="table-responsive">
      <table class="table table-bordered">
        <thead>
          <tr>
            <th>Chiến lược</th>
            <th>Cơ chế</th>
            <th>Trường hợp áp dụng</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Destructive Migration</strong></td>
            <td>Xóa sạch file database cũ và tạo lại từ đầu.</td>
            <td>Giai đoạn dev, testing hoặc dữ liệu chỉ là cache tạm từ API.</td>
          </tr>
          <tr>
            <td><strong>Auto Migration</strong></td>
            <td>Dùng <code>@AutoMigration</code>, Room đối chiếu file schema JSON để tự sinh script.</td>
            <td>Thêm bảng mới, thêm cột có giá trị mặc định hoặc cho phép null.</td>
          </tr>
          <tr>
            <td><strong>Manual Migration</strong></td>
            <td>Tự viết SQL thô qua <code>Migration(from, to)</code>.</td>
            <td>Đổi kiểu cột, tách/gộp bảng, di chuyển dữ liệu phức tạp.</td>
          </tr>
        </tbody>
      </table>
    </div>

    <h4>Quy trình 4 bước an toàn trên Production:</h4>
    <ol>
      <li><strong>Export Schema:</strong> Bật <code>room.schemaLocation</code> trong Gradle để kiểm soát lịch sử schema qua file JSON.</li>
      <li><strong>Xử lý giới hạn SQLite (Migration 4 bước):</strong> Tạo bảng tạm mới &rarr; Chép dữ liệu từ bảng cũ sang &rarr; Xóa bảng cũ &rarr; Đổi tên bảng tạm thành bảng chính.</li>
      <li><strong>Hỗ trợ nhảy cóc phiên bản:</strong> Định nghĩa chuỗi migration tuần tự (<code>1 -> 2</code>, <code>2 -> 3</code>) để người dùng cập nhật từ bản bất kỳ không bị crash <code>IllegalStateException</code>.</li>
      <li><strong>Kiểm thử tự động:</strong> Sử dụng <code>MigrationTestHelper</code> để kiểm tra tính toàn vẹn của dữ liệu trước khi phát hành.</li>
    </ol>

    <hr/>

    <h2>7. Tích Hợp Chuẩn Clean Architecture</h2>
    <ul>
      <li><strong>Phân tách Model:</strong> Không truyền trực tiếp <code>@Entity</code> lên Domain Layer hoặc Compose UI. Luôn dùng mapper (<code>Entity.toDomain()</code>) chuyển đổi sang Domain Model.</li>
      <li><strong>Single Source of Truth (SSOT):</strong> Repository điều phối: Kéo dữ liệu từ API &rarr; Lưu vào Room Database &rarr; Phát luồng <code>Flow&lt;DomainModel&gt;</code> từ Room lên ViewModel.</li>
      <li><strong>Dependency Injection:</strong> Cung cấp <code>RoomDatabase</code> dưới dạng <code>@Singleton</code> bằng Hilt, chỉ inject interface DAO vào Repository Implementation.</li>
    </ul>
  </div>
  `
};

export const roomCourse = {
  id: "room-database-senior",
  title: "Room Database & SQLite Architecture",
  category: "Persistence",
  icon: "database",
  badge: "Chuyên Sâu",
  description: "TypeConverter, quan hệ 1-N, WAL, Transaction, Index và Migration an toàn.",
  lessons: [
    roomSeniorGuideLesson,
    {
      id: "room-sqlite-type-converter",
      num: "02",
      badge: "Internals",
      title: "Codegen & TypeConverters",
      desc: "Hiểu code _Impl do Room sinh ra, thời điểm mở database, cách viết TypeConverter và các lỗi hay gặp.",
      content: `
        <div class="space-y-8">
          ${header("02", "Internals", "Codegen & TypeConverters", "Room sinh code gì lúc biên dịch, mở database khi nào, và chuyển kiểu Kotlin sang kiểu SQLite ra sao.")}

          <section class="space-y-4">
            ${sectionTitle(1, "Room sinh ra những gì?")}
            <div class="${card}">
              <p class="${text}">Bạn chỉ viết interface và abstract class. Lúc biên dịch, KSP đọc annotation, kiểm tra câu SQL rồi sinh phần cài đặt trong thư mục <code>build/generated/ksp/</code>:</p>
              <ul class="list-disc pl-5 space-y-1.5 ${text}">
                <li><strong><code>AppDatabase_Impl</code>:</strong> tạo bảng, kiểm tra schema và cung cấp các DAO.</li>
                <li><strong><code>NoteDao_Impl</code>:</strong> gắn tham số vào câu SQL, chạy truy vấn, đọc từng dòng kết quả thành object Kotlin và gọi TypeConverter khi cần.</li>
              </ul>
              <p class="${text}">SQL sai tên bảng hoặc tên cột thì lỗi ngay lúc build, không đợi đến lúc chạy.</p>
            </div>
          </section>

          <section class="space-y-4">
            ${sectionTitle(2, "OpenHelper: mở database khi nào?")}
            <div class="${card}">
              <ul class="list-disc pl-5 space-y-1.5 ${text}">
                <li><strong>Mở trễ (lazy):</strong> gọi <code>build()</code> chưa mở file. Database chỉ mở ở lần truy cập đầu tiên, và lúc đó mới chạy tạo bảng hoặc migration.</li>
                <li><strong>Kiểm tra schema:</strong> Room lưu một mã hash của schema trong bảng <code>room_master_table</code> và so lại khi mở.</li>
                <li><strong>Đổi Entity mà quên tăng <code>version</code>:</strong> hash không khớp, app crash với lỗi <em>"Room cannot verify the data integrity"</em>.</li>
              </ul>
            </div>
          </section>

          <section class="space-y-4">
            ${sectionTitle(3, "Viết và đăng ký TypeConverter")}
            <div class="${card}">
              <p class="${text}">SQLite chỉ hiểu 5 kiểu: <code>NULL</code>, <code>INTEGER</code>, <code>REAL</code>, <code>TEXT</code>, <code>BLOB</code>. <code>@TypeConverter</code> là cặp hàm hai chiều đổi một kiểu Kotlin phức tạp sang một trong các kiểu đó và ngược lại.</p>
              <pre class="${code}"><code>import androidx.room.TypeConverter
import kotlinx.serialization.encodeToString
import kotlinx.serialization.json.Json
import java.time.Instant

class AppTypeConverters {

    // 1. Instant &lt;-&gt; Long (INTEGER)
    @TypeConverter
    fun fromInstant(instant: Instant?): Long? = instant?.toEpochMilli()

    @TypeConverter
    fun toInstant(millis: Long?): Instant? = millis?.let { Instant.ofEpochMilli(it) }

    // 2. List&lt;String&gt; &lt;-&gt; JSON String (TEXT)
    @TypeConverter
    fun fromStringList(tags: List&lt;String&gt;?): String? = tags?.let { Json.encodeToString(it) }

    @TypeConverter
    fun toStringList(jsonString: String?): List&lt;String&gt;? = 
        jsonString?.let { Json.decodeFromString&lt;List&lt;String&gt;&gt;(it) }
}</code></pre>
              <p class="${text}">Đăng ký ở cấp Database để áp dụng toàn cục:</p>
              <pre class="${code}"><code>@Database(entities = [NoteEntity::class], version = 1, exportSchema = true)
@TypeConverters(AppTypeConverters::class)
abstract class AppDatabase : RoomDatabase() {
    abstract fun noteDao(): NoteDao
}</code></pre>
              <p class="${text}">Có thể đặt <code>@TypeConverters</code> trên một DAO, Entity hoặc một field để thu hẹp phạm vi. Enum không cần converter: Room tự lưu theo tên dạng <code>TEXT</code>.</p>
            </div>
          </section>

          <section class="space-y-4">
            ${sectionTitle(4, "Những lỗi hay gặp")}
            <div class="${card}">
              <ul class="list-disc pl-5 space-y-1.5 ${text}">
                <li><strong>Parse JSON nặng trên Main Thread:</strong> converter chạy trên chính thread đang đọc dữ liệu, một lần cho mỗi dòng. Dùng DAO <code>suspend</code> hoặc <code>Flow</code>, và không bật <code>allowMainThreadQueries()</code>.</li>
                <li><strong>Lưu danh sách bằng JSON rồi muốn lọc theo phần tử:</strong> cột JSON không đánh index theo từng phần tử được. Cần truy vấn thì tách bảng 1-N (xem <a class="lesson-link" href="#/room-database-senior/room-senior-guide">bài 01</a>).</li>
                <li><strong>Đổi định dạng trong converter:</strong> kiểu cột vẫn là <code>TEXT</code> nên Room không phát hiện và không đòi migration. Dữ liệu cũ có thể parse lỗi: hãy đọc được cả định dạng cũ, hoặc tự viết migration.</li>
                <li><strong>Converter cần dependency</strong> (ví dụ <code>Json</code> đã cấu hình): đánh dấu class bằng <code>@ProvidedTypeConverter</code> và truyền instance qua <code>addTypeConverter()</code> khi build database.</li>
              </ul>
            </div>
          </section>

          <div class="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 space-y-2">
            <p class="text-emerald-700 dark:text-emerald-300 text-sm font-bold"><i class="fa-solid fa-circle-check mr-1"></i> Ghi nhớ nhanh</p>
            <ul class="list-disc pl-5 space-y-1.5 text-emerald-700 dark:text-emerald-300 text-sm">
              <li>KSP sinh các class <code>_Impl</code>; SQL được kiểm tra lúc build.</li>
              <li>Đổi Entity thì phải tăng <code>version</code> và có migration.</li>
              <li>Converter dành cho giá trị đơn giản; dữ liệu cần truy vấn thì tách bảng.</li>
            </ul>
          </div>
        </div>
      `
    }
  ]
};