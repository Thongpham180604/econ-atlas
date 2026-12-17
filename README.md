# Econ Atlas v3.0 — hướng dẫn đưa website lên mạng

Website là một thư mục tĩnh: `index.html` (tiếng Việt), `en.html` (tiếng Anh) cùng vài file phụ (biểu tượng, `sw.js` cho chế độ ngoại tuyến, `404.html`). Luôn tải **cả thư mục** lên. Không cần server, không cần cài đặt, không cần tài khoản Claude.

## Cách nhanh nhất (2 phút): Netlify Drop

1. Giải nén file `econ-atlas-site.zip` (nếu bạn nhận bản zip).
2. Mở https://app.netlify.com/drop
3. Kéo **cả thư mục `econ-atlas-site`** (thư mục có `index.html` bên trong) thả vào trang.
4. Netlify cho bạn ngay một đường link dạng `https://ten-ngau-nhien.netlify.app`. Ai có link là dùng được.
5. Muốn giữ link lâu dài và đổi tên: tạo tài khoản Netlify miễn phí, vào **Site configuration → Change site name** (ví dụ `econ-atlas-thong.netlify.app`).

**Cập nhật bản mới trên Netlify:** vào site của bạn → tab **Deploys** → kéo thư mục mới vào ô *"Need to update your site? Drag and drop your site output folder here"*. Link cũ giữ nguyên.

## Cách 2: GitHub Pages (miễn phí, dễ cập nhật)

1. Tạo tài khoản GitHub, bấm **New repository**, đặt tên ví dụ `econ-atlas`, chọn **Public**.
2. Bấm **Add file → Upload files**, kéo `index.html` (và README.md) vào, bấm **Commit**.
3. Vào **Settings → Pages**, phần *Branch* chọn `main` và thư mục `/ (root)`, bấm **Save**.
4. Sau khoảng 1 phút, website có ở `https://<tên-github>.github.io/econ-atlas/`.

Cập nhật sau này: upload file `index.html` mới đè lên file cũ.

## Cách 3: Vercel

Vào https://vercel.com/new, đăng nhập bằng GitHub, chọn repository ở cách 2 rồi bấm **Deploy**.

## Tên miền riêng (tuỳ chọn)

Mua tên miền (khoảng 10–20 USD/năm, ví dụ ở Cloudflare, Namecheap hoặc PA Vietnam), rồi trong Netlify, GitHub Pages hoặc Vercel chọn **Custom domain** và làm theo hướng dẫn trỏ DNS.

## Xem thử trên máy trước khi đưa lên

Bấm đúp mở `index.html` bằng Chrome, Safari hoặc Edge là chạy. Tìm paper qua OpenAlex và tải dữ liệu World Bank cần có mạng internet.

## Website có gì

- **Cung thiên văn 3D:** 17 lĩnh vực kinh tế học, khoảng 120 chủ đề và 360 tiểu mục có sơ đồ, công thức hiển thị bằng ký hiệu toán (MathJax), ví dụ thực tế, quiz và ghi chú riêng.
- **Tìm tài liệu:**
  - Kết quả thật từ **OpenAlex** (hàng trăm triệu bài báo khoa học), có số lần được trích dẫn, link nhà xuất bản và link bản đọc miễn phí nếu có.
  - Nút tìm nhanh trên Google Scholar, Semantic Scholar, RePEc, NBER, SSRN, JSTOR, CORE, arXiv và Google Books.
  - Lưu tài liệu vào kệ riêng.
- **Econ Lab:**
  - Lập kế hoạch nghiên cứu (tự chọn thiết kế nhận dạng và tạo sẵn do-file Stata).
  - Danh mục 35 nguồn dữ liệu, và nút tải dữ liệu World Bank thẳng vào Lab.
  - Xử lý dữ liệu: gen, keep if, reshape, merge.
  - Phân tích: hồi quy OLS/FE/cluster có diễn giải tự động, DiD 2×2, staggered DiD theo Callaway–Sant'Anna kèm TWFE event study.
  - Biểu đồ, 10 công cụ tính toán, 5 trình mô phỏng.
  - Tải bảng, biểu đồ và dữ liệu về máy (CSV, PNG, SVG).

## Lưu ý

- **Thư viện bên ngoài:** website tải một số thư viện từ CDN công khai (three.js, MathJax, Google Fonts), nên lần đầu mở cần có mạng.
- **Dữ liệu cá nhân:** ghi chú và kệ tài liệu riêng được lưu trên trình duyệt của từng người xem (localStorage). Dữ liệu người dùng tải lên Lab chỉ được xử lý trên máy của họ, không gửi đi đâu.
- **Kết quả trong Lab:** ước lượng trong Lab dùng để khám phá dữ liệu. Với bài nộp chính thức, nên chạy lại bằng Stata (`reghdfe`, `csdid`…).





## Có gì mới trong v3.0 (đọc dễ, nội dung đầy đủ, điều hướng)
- **Nút Quay lại** ở đầu bảng nội dung và trong Lab (trên điện thoại). Nút Back của trình duyệt, chuột (nút bên hông) và cử chỉ vuốt trên Mac/điện thoại đều đóng lớp trên cùng theo thứ tự: cửa sổ → Lab → lĩnh vực.
- **Vuốt sang phải** trên điện thoại để thoát lĩnh vực, Lab hoặc cửa sổ đang mở.
- **Đọc sâu**: mỗi chủ đề (121 chủ đề ở 16 lĩnh vực, trừ Phương pháp vốn đã chi tiết) có bài kiểu bách khoa: định nghĩa, giải thích nhiều đoạn, ví dụ cụ thể, hiểu lầm thường gặp và các thuật ngữ liên quan (bấm để tìm).
- **Từ điển thuật ngữ**: 101 thuật ngữ, mỗi thuật ngữ có định nghĩa ngắn, phần giải thích và ví dụ cụ thể; xếp theo lĩnh vực (hoặc A–Z). Thẻ ôn tập cũng hiện ví dụ ở mặt sau.
- **Kệ sách ở trang chủ** (178 tài liệu) xếp theo lĩnh vực, có hàng nút nhảy nhanh tới từng lĩnh vực.
- **Nút Aa (tùy chỉnh đọc)** ở góc bảng nội dung: 4 cỡ chữ và 3 nền (Tối, Dịu, Giấy sáng). Lựa chọn được nhớ trên máy (localStorage "atlas.read").
- Giao diện dịu mắt hơn: nền bảng đặc hơn (bớt sao nhấp nháy xuyên qua), chữ sáng và giãn dòng hơn, nhãn nhỏ dùng phông dễ đọc.
- Biểu đồ: sửa nút phóng to bị lệch ra ngoài khung, chữ trên biểu đồ to và rõ hơn, nhãn cột không còn chồng lên nhau.
- Bộ nhớ đệm offline đổi sang "atlas-v3.0".

## Có gì mới trong v2.9 (nâng cấp Econ Lab)

- **Sửa lỗi quan trọng:** các nút "Lưu CSV / PNG / SVG" trong Lab trước đây chỉ chạy bên trong Claude; giờ tải file bình thường trên mọi trình duyệt (Netlify, máy tính, điện thoại). File CSV mở đúng tiếng Việt trong Excel.
- **Hướng dẫn "Cách dùng"** ở đầu mỗi tab của Lab (3 bước ngắn), bấm để thu gọn hoặc mở ra.
- **Hồi quy tự chạy:** khi mở tab Hồi quy, Lab tự chọn sẵn 2 biến giải thích hợp lý và chạy luôn; mỗi lần tick hoặc đổi lựa chọn, kết quả tự cập nhật.
- **Biểu đồ tự vẽ** ngay khi mở tab và vẽ lại khi đổi biến.
- **Dữ liệu được nhớ lại** trên máy cho lần mở sau, có nút *Xoá dữ liệu*.
- **Ma trận tương quan** có tô màu trong tab Dữ liệu.
- **2 bộ dữ liệu mẫu mới:** tăng trưởng 90 nước (thử hội tụ Solow) và cầu cà phê theo tháng (thử ước lượng độ co giãn log-log).
- **5 công cụ tính mới** (tổng 15): điều chỉnh lạm phát theo CPI, lãi kép, số nhân tiền, điểm hoà vốn, định luật Okun. Số lớn hiển thị có dấu phân cách hàng nghìn.
- **2 mô phỏng mới** (tổng 7): thuế quan nhập khẩu trong nền kinh tế nhỏ, độc quyền so với cạnh tranh (có tổn thất vô ích và chỉ số Lerner).
- Lab gọn hơn trên điện thoại: tiêu đề nhỏ lại, thanh tab cuộn ngang và tự đưa tab đang chọn vào giữa.
- Nút **Tất cả / Bài báo / Sách** cạnh ô tìm kiếm: bấm là bảng tài liệu mở ra và hiện ngay danh sách đã lọc, kèm số lượng trên mỗi nút.
- Sửa vài chữ tiếng Anh còn sót trong bản tiếng Việt.

## Có gì mới trong v2.8

- **Thanh công cụ dễ thấy hơn:** trên máy tính, các nút không còn nằm chìm ở góc dưới mà được gom vào một khung ngay dưới ô tìm kiếm, chia 2 nhóm: tính năng (Lab, Thuật ngữ, Dòng thời gian, Cài ứng dụng) và *Góc nhìn* (Di chuyển, Xoay, Về giữa, Chế độ nhẹ). Nút to hơn, rõ hơn.
- Trên điện thoại, các nút cũng được xếp lại thành 2 hàng theo cùng 2 nhóm.

## Có gì mới trong v2.7

- **Nhẹ hơn:** 17 quả cầu dùng chung một bộ hình khối với ít đa giác hơn, đỡ tốn bộ nhớ đồ hoạ, nhất là trên điện thoại.
- **Sửa lỗi trên điện thoại:** khi mở một lĩnh vực, quả cầu không còn bị nút tên lĩnh vực ở mép bảng che mất.
- (Đã thử thêm nhánh chủ đề quanh quả cầu nhưng bỏ đi để giữ giao diện gọn.)

## Có gì mới trong v2.6

- **Thêm 6 chủ đề mới:** kinh tế học thực nghiệm (Hành vi), nền tảng số và hiệu ứng mạng (Lý thuyết trò chơi), hệ thống đồng đô la (Quốc tế), ngành dược (Y tế), giao thông đô thị (Đô thị), truyền thông và chính trị (Kinh tế chính trị), kèm 11 tài liệu đọc mới.
- **Sửa lỗi:** 4 lĩnh vực Quốc tế, Kinh tế chính trị, Y tế, Đô thị trước đây bị mất các chủ đề bổ sung từ v2.3. Nay mỗi lĩnh vực đủ 7 chủ đề. Tổng cộng 420 tiểu mục, 178 tài liệu.
- **Dòng thời gian** (nút "⌛ Dòng thời gian" hoặc phím `T`): toàn bộ 178 tài liệu xếp theo năm, chia theo thế kỷ, lọc được Sách/Bài báo, bấm để mở lĩnh vực.
- **Chế độ nhẹ** (nút "⚡ Chế độ nhẹ"): giảm khung hình và độ phân giải 3D cho máy yếu, pin yếu. Tự bật trên máy cấu hình thấp.

## Có gì mới trong v2.5

- **Lộ trình học gợi ý** ở đầu bảng Kinh điển: 4 chặng (Nền tảng → Công cụ phân tích → Ứng dụng chính → Mở rộng), mỗi lĩnh vực có thanh tiến độ, lĩnh vực nên học tiếp được tô sáng. Có tổng tiến độ trên 390 tiểu mục.
- **In / lưu PDF:** nút "In / PDF" trong mỗi lĩnh vực tạo bản in sạch, nền trắng, đủ toàn bộ lý thuyết. Chọn "Lưu dưới dạng PDF" trong hộp thoại in để có file PDF.
- **Phím tắt** (trên máy tính): `/` tìm kiếm, `G` từ điển, `L` mở Lab, `H` về trang chủ, `P` in lĩnh vực đang mở, `?` xem bảng phím tắt, `Esc` đóng cửa sổ.
- **Ảnh xem trước khi chia sẻ link** (`og-image.png`), trang 404 riêng, `robots.txt`.

Lưu ý về ảnh xem trước: Facebook cần địa chỉ ảnh đầy đủ. Khi đã có link Netlify chính thức, sửa dòng `og:image` trong `index.html` và `en.html` thành `https://<tên-site>.netlify.app/og-image.png`.

## Có gì mới trong v2.4

- **Cài như ứng dụng:** trên Chrome/Edge (máy tính, Android) bấm nút "⤓ Cài ứng dụng" ở thanh công cụ. Trên iPhone/iPad: mở bằng Safari → nút Chia sẻ → **Thêm vào MH chính**. Ứng dụng có biểu tượng riêng, mở toàn màn hình.
- **Dùng được khi mất mạng:** sau lần mở đầu tiên, trang và thư viện 3D được lưu lại, nên lần sau mất mạng vẫn mở được. Tìm bài báo OpenAlex và dữ liệu World Bank vẫn cần mạng.
- **Link chia sẻ từng lĩnh vực:** địa chỉ trang tự đổi theo lĩnh vực đang mở, ví dụ `.../#trade` hay `.../en.html#labour`. Nút **Sao chép link** trong bảng lĩnh vực để gửi cho bạn bè; người nhận mở ra là vào thẳng lĩnh vực đó. Đổi VI/EN vẫn giữ nguyên lĩnh vực.
- **Thẻ ôn tập:** trong Từ điển thuật ngữ, chọn **Ôn tập thẻ**. Bấm thẻ để lật, chọn "Đã nhớ" hoặc "Chưa nhớ" (phím → và ←). Thẻ chưa nhớ quay lại cuối bộ.
- **Lưu điểm trắc nghiệm cao nhất** cho từng lĩnh vực, hiện ngay dưới tên lĩnh vực.

Các file mới: `manifest.webmanifest`, `sw.js` (chế độ ngoại tuyến), thư mục `icons/`. Khi kéo thả lên Netlify, nhớ kéo **cả thư mục**.

## Có gì mới trong v2.3

- **Thêm kiến thức:** 14 chủ đề mới với 42 tiểu mục, mỗi tiểu mục có biểu đồ riêng (ví dụ: chuỗi giá trị toàn cầu, nợ công và r so với g, bong bóng và khủng hoảng 2008, công nghệ và việc làm, nhà ở, Đổi Mới). Thêm 30 tài liệu đọc kinh điển. Tổng cộng: 18 lĩnh vực, 390 tiểu mục, 167 tài liệu.
- **Từ điển thuật ngữ:** 58 thuật ngữ có định nghĩa ngắn gọn, tìm kiếm và lọc theo lĩnh vực, bấm để mở lĩnh vực liên quan. Thuật ngữ cũng hiện ngay trong kết quả tìm kiếm.
- **Theo dõi tiến độ học:** mỗi lĩnh vực có thanh tiến độ; tiểu mục đã xem có dấu ✓. Lưu trên trình duyệt của bạn.
- **Tìm kiếm không cần gõ dấu:** gõ "co gian" vẫn ra "co giãn".
- **Nút VI | EN lớn hơn, đặt ngay cạnh chữ Econ Atlas.**
- **Giao diện sáng hơn một chút**, chữ phụ rõ hơn, viền rõ hơn.
- **Mượt hơn:** tìm kiếm chờ bạn gõ xong mới chạy, danh sách dài chỉ vẽ phần đang nhìn thấy.

## Có gì mới trong v2.2

- **Quả cầu Cung & Cầu mới:** bề mặt chuyển động như một ngôi sao, nửa vàng (cung) và nửa xanh (cầu) xoáy vào nhau, có đường sáng ở chỗ hai bên gặp nhau. Hai đường cung, cầu phát sáng, có các đốm sáng chạy dần về điểm cân bằng, và điểm cân bằng toả gợn sóng như nhịp tim.
- **Đổi ngôn ngữ VI / EN:** nút ở thanh công cụ (góc dưới bên trái trên máy tính, dưới ô tìm kiếm trên điện thoại). Trang nhớ lựa chọn cho lần mở sau. Bản tiếng Anh là `en.html`.
- **Chạy trên mọi thiết bị:** nếu máy không hỗ trợ đồ hoạ 3D (WebGL), các lĩnh vực hiện thành danh sách để bấm, mọi tính năng khác vẫn dùng được. Nếu card đồ hoạ bị lỗi giữa chừng, trang tự tải lại.
- Đã kiểm tra lại toàn bộ nội dung: 18 lĩnh vực, 360 tiểu mục, biểu đồ nào cũng vẽ được, lĩnh vực nào cũng có tài liệu đọc.

## Có gì mới trong v2.1

**Tiếng Việt toàn bộ**
- Toàn bộ giao diện, 17 lĩnh vực, các chủ đề và tiểu mục, biểu đồ, ví dụ, quiz, Econ Lab, công cụ tính, mô phỏng và phần diễn giải kết quả hồi quy/DiD đều đã chuyển sang tiếng Việt.
- Giữ nguyên tiếng Anh ở những chỗ nên giữ: tên sách và bài báo gốc, tên tác giả, tên tạp chí, mã lệnh Stata và tên biến trong dữ liệu.
- Tìm kiếm OpenAlex vẫn gửi từ khóa tiếng Anh ở phía sau để ra kết quả đúng.
- Đổi phông chữ nội dung sang **Be Vietnam Pro** để dấu tiếng Việt hiển thị chuẩn và đẹp (phông cũ không hỗ trợ đầy đủ tiếng Việt).

**Mượt và nhanh hơn**
- Sửa lỗi trên màn hình độ phân giải cao (điện thoại, MacBook Retina): bản đồ 3D trước đây bị phóng to gấp đôi và lệch khỏi màn hình; nay nằm đúng giữa.
- Tạm dừng vẽ 3D khi chuyển sang tab khác hoặc khi đang mở Econ Lab, nên đỡ tốn pin và CPU.
- Tự giảm độ phân giải khi máy yếu bị giật, để giữ chuyển động mượt.
- Cập nhật các đường nối giữa hành tinh hiệu quả hơn, không tạo lại dữ liệu mỗi khung hình.
- Kết nối sớm tới máy chủ phông chữ và thư viện (preconnect) để trang mở nhanh hơn.
- Có nguồn dự phòng (unpkg) nếu CDN chính của three.js không tải được.

**Rõ ràng hơn**
- Màn hình chờ "Đang tải bản đồ 3D…" thay vì màn hình đen lúc mới mở.
- Thông báo rõ ràng nếu trình duyệt tắt JavaScript.
- Khoảng cách dòng thoáng hơn cho tiêu đề có dấu, viền nổi bật khi dùng bàn phím (Tab) để dễ thao tác.
- Mô tả trang (khi chia sẻ link lên Facebook, Zalo…) bằng tiếng Việt.

## Cập nhật qua GitHub (tự động lên Netlify)

Trang này nằm trong kho GitHub `econ-atlas`. Sau khi đã nối Netlify với kho (chỉ làm một lần):

1. Vào https://github.com/Thongpham180604/econ-atlas, mở file `index.html`, bấm biểu tượng bút chì để sửa, hoặc **Add file → Upload files** để thả file mới đè lên.
2. Bấm **Commit changes**.
3. Khoảng 30 giây sau Netlify tự cập nhật website. Không cần tải file lên Netlify nữa.

Nối Netlify với GitHub (một lần, giữ nguyên link cũ):

1. Vào https://app.netlify.com, mở site/project Econ Atlas hiện có.
2. Vào **Project configuration** (bản cũ gọi là *Site configuration*) → **Build & deploy** → **Continuous deployment** → bấm **Link repository**.
3. Chọn **GitHub**, đăng nhập và cho phép Netlify truy cập kho `econ-atlas` (kho đang ở chế độ riêng tư nên phải cấp quyền cho đúng kho này).
4. Branch: `main`. Để trống *Build command*. *Publish directory*: `.` → **Save / Deploy**.
5. Kiểm tra: tab **Deploys** sẽ hiện một bản deploy mới ghi "from main". Từ đây mỗi lần kho GitHub có thay đổi, website tự cập nhật sau khoảng 30 giây.

Nếu không thấy nút *Link repository*: tạo project mới bằng **Add new project → Import an existing project → GitHub** → chọn `econ-atlas` → cùng cài đặt như trên, rồi đổi tên project cho giống link cũ (xoá project cũ trước để lấy lại tên).
