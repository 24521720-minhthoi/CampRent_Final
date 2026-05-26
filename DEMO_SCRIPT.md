# KỊCH BẢN DEMO — CAMPRENT
## IS207.Q22 — Bảo vệ đồ án cuối kỳ

---

## THÔNG TIN TÀI KHOẢN DEMO

| Vai trò | Email | Mật khẩu | URL |
|---------|-------|----------|-----|
| Khách hàng | customer@camprent.vn | customer123 | http://localhost:3000 |
| Người bán | outdoor.saigon@camprent.vn | shop123 | http://localhost:3001 |
| Admin | admin@camprent.vn | admin123 | http://localhost:3002 |

**Mã giảm giá demo:** `CAMP50K` (giảm 50.000đ, đơn tối thiểu 500.000đ)

---

## CHUẨN BỊ TRƯỚC KHI VÀO PHÒNG (15 phút trước)

1. Chạy `.\start-demo.ps1` — đợi hiện "CAMPRENT ĐANG CHẠY"
2. Chạy `.\prep-demo.ps1` — warm-up tất cả trang (tránh compile lag)
3. Mở **4 tab Chrome** theo thứ tự:
   - Tab 1: http://localhost:3000/products
   - Tab 2: http://localhost:3000/login
   - Tab 3: http://localhost:3001 (shop)
   - Tab 4: http://localhost:3002 (admin)
4. Đăng nhập sẵn **Tab 3** và **Tab 4**
5. Trên Tab 3 (shop): vào trang `/orders` — đợi load xong
6. Trên Tab 4 (admin): vào trang `/dashboard` — đợi load xong
7. Phóng to trình duyệt 100%, tắt thanh bookmarks

---

# LUỒNG 1: KHÁCH HÀNG THUÊ ĐỒ
### Thời gian: ~8 phút | Tab 1 & 2

---

### BƯỚC 1 — Giới thiệu trang chủ (30 giây)
**URL:** http://localhost:3000

**Nói:** *"Đây là giao diện dành cho khách hàng — trang chủ hiển thị danh mục sản phẩm,
banner khuyến mãi và các sản phẩm nổi bật. Nền tảng CampRent cho phép người dùng
thuê đồ cắm trại theo ngày từ nhiều shop khác nhau."*

---

### BƯỚC 2 — Tìm kiếm & lọc sản phẩm (1 phút)
**URL:** http://localhost:3000/products

**Thao tác:**
1. Gõ vào ô tìm kiếm: **"lều"**
2. Click lọc theo danh mục: **"Lều & Tarp"**
3. Kéo thanh giá nếu có filter giá

**Nói:** *"Khách hàng có thể tìm kiếm theo tên hoặc lọc theo danh mục. Hệ thống có
7 danh mục với 27 sản phẩm từ 4 shop trên toàn quốc."*

---

### BƯỚC 3 — Xem chi tiết sản phẩm (1 phút)
**URL:** Click vào **"Lều Naturehike Cloud Up 2"**

**Thao tác:**
1. Nhìn vào ảnh sản phẩm
2. Chỉ vào giá thuê: **120.000đ/ngày**
3. Chỉ vào tiền đặt cọc: **500.000đ**
4. Cuộn xuống xem phần đánh giá (comments)

**Nói:** *"Trang chi tiết hiển thị đầy đủ thông tin: giá thuê theo ngày, tiền đặt cọc
sẽ được hoàn trả khi trả đồ nguyên vẹn, mô tả và đánh giá từ người dùng khác."*

> ⚠️ **Nếu thầy hỏi "tiền cọc để làm gì?"**
> Trả lời: *"Tiền cọc đảm bảo người thuê trả đồ đúng hạn và nguyên vẹn. Khi trả
> đồ, họ phải upload ảnh bằng chứng — admin xác nhận rồi mới hoàn cọc."*

---

### BƯỚC 4 — Thêm vào giỏ hàng (45 giây)
**Thao tác trên trang sản phẩm:**
1. Chọn **Ngày bắt đầu:** ngày mai
2. Chọn **Ngày kết thúc:** sau 3 ngày
3. Số lượng: **1**
4. Nhấn **"Thêm vào giỏ"**

**Tính tiền nhanh để nói:**
- Thuê: 120.000 × 3 ngày = **360.000đ**
- Đặt cọc: **500.000đ**
- Phí bảo hiểm (5%): **18.000đ**
- **Tổng: 878.000đ** (trước giảm giá)

---

### BƯỚC 5 — Xem giỏ hàng (45 giây)
**URL:** http://localhost:3000/cart

**Nói:** *"Giỏ hàng hiển thị chi tiết từng khoản: tiền thuê, tiền cọc và phí bảo hiểm
5% — đây là khoản bảo vệ cả hai bên trong trường hợp hư hỏng nhỏ."*

> ⚠️ **Nếu thầy hỏi "phí bảo hiểm tính thế nào?"**
> *"5% của tổng tiền thuê = 18.000đ. Khoản này không hoàn lại."*

---

### BƯỚC 6 — Thanh toán (2 phút)
**URL:** Click **"Thanh toán"** → http://localhost:3000/checkout

**Thao tác theo từng bước:**

**Bước 6a — Thông tin giao hàng:**
- Họ tên, email điền sẵn từ profile
- Địa chỉ: **"227 Nguyễn Văn Cừ, Quận 5, TP.HCM"**
- Click **"Tiếp theo"**

**Bước 6b — Phương thức thanh toán:**
- Chọn **"Tiền mặt"** (Cash)
- *(Với Stripe: chọn "Thẻ tín dụng" → nhập `4242 4242 4242 4242`)*

**Bước 6c — Mã giảm giá:**
- Nhập: **`CAMP50K`**
- Nhấn **"Áp dụng"** → giảm 50.000đ
- Tổng còn lại: **828.000đ**

**Nói:** *"Hệ thống hỗ trợ 3 hình thức thanh toán: tiền mặt khi nhận hàng, chuyển
khoản ngân hàng, và thẻ tín dụng qua Stripe. Mã giảm giá có thể giới hạn theo
danh mục, sản phẩm hoặc áp dụng toàn bộ đơn hàng."*

**Bước 6d — Xác nhận:**
- Nhấn **"Đặt hàng"**

---

### BƯỚC 7 — Xác nhận đơn hàng (30 giây)
**Thao tác:**
- Màn hình hiện thông báo thành công
- **Ghi lại mã đơn hàng** (sẽ dùng ở Luồng 2)

**Nói:** *"Đơn hàng được tạo với trạng thái 'Chờ xác nhận'. Hệ thống ghi lại
toàn bộ lịch sử trạng thái — ai thay đổi, lúc mấy giờ."*

---

### BƯỚC 8 — Lịch sử đơn hàng (30 giây)
**URL:** http://localhost:3000/orders

**Nói:** *"Khách hàng theo dõi tất cả đơn thuê tại đây. Có thể lọc theo trạng thái,
xem chi tiết từng đơn và upload ảnh bằng chứng khi trả đồ."*

---

### BƯỚC 9 — BONUS: Quên mật khẩu qua email thật (1 phút)
*(Chỉ demo nếu có thời gian — ấn tượng tốt với thầy)*

**URL:** http://localhost:3000/forgot-password

**Thao tác:**
1. Nhập: **nminhthoi53@gmail.com**
2. Nhấn gửi
3. Mở điện thoại / tab Gmail → show email đến

**Nói:** *"Chức năng quên mật khẩu gửi email thật qua Gmail SMTP. Link reset tự
động hết hạn sau 60 phút vì lý do bảo mật."*

---
---

# LUỒNG 2: QUẢN LÝ ĐƠN HÀNG
### Thời gian: ~8 phút | Tab 3 (Shop) + Tab 4 (Admin)

---

## PHẦN A — NGƯỜI BÁN (Tab 3: localhost:3001)

### BƯỚC 1 — Người bán nhận đơn hàng (1 phút)
**Đã login sẵn: outdoor.saigon@camprent.vn**

**URL:** http://localhost:3001/orders

**Thao tác:**
1. Tìm đơn hàng vừa tạo ở Luồng 1 (trạng thái: **Chờ xác nhận**)
2. Click vào để xem chi tiết

**Nói:** *"Người bán chỉ thấy đơn hàng có sản phẩm của shop mình — hệ thống tự
phân luồng. Dashboard hiển thị: sản phẩm, thông tin khách, ngày thuê và tổng tiền."*

---

### BƯỚC 2 — Xác nhận đơn (1 phút)
**Thao tác trên trang chi tiết đơn:**
1. Nhấn nút **"Xác nhận đơn"** (hoặc dropdown đổi trạng thái)
2. Trạng thái chuyển thành **"Đã xác nhận"**

**Nói:** *"Khi người bán xác nhận, trạng thái đơn chuyển từ 'pending' sang 'confirmed'.
Mỗi lần đổi trạng thái đều được lưu lại trong bảng order_status_histories."*

> ⚠️ **Nếu thầy hỏi "sao không tự động xác nhận?"**
> *"Vì người bán cần kiểm tra kho thực tế trước — đây là mô hình C2C, hàng do
> nhiều shop khác nhau quản lý."*

---

### BƯỚC 3 — Xem kho sản phẩm (30 giây)
**URL:** http://localhost:3001/my-products

**Nói:** *"Người bán quản lý toàn bộ sản phẩm của shop: thêm mới, cập nhật giá,
điều chỉnh tồn kho. Lịch sử thay đổi giá được lưu lại để audit."*

---

## PHẦN B — ADMIN (Tab 4: localhost:3002)

### BƯỚC 4 — Dashboard tổng quan (1 phút)
**Đã login sẵn: admin@camprent.vn**

**URL:** http://localhost:3002/dashboard

**Nói:** *"Admin có cái nhìn tổng quan toàn hệ thống: tổng doanh thu, số đơn hàng
theo từng trạng thái, số người dùng mới. Đây là dữ liệu thực từ database."*

> ⚠️ **Nếu thầy hỏi về biểu đồ / analytics:**
> *"Dữ liệu được tính realtime từ MySQL qua DashboardService. Có thể mở rộng
> thêm báo cáo theo tháng, theo shop nếu cần."*

---

### BƯỚC 5 — Cập nhật trạng thái đơn hàng (1.5 phút)
**URL:** http://localhost:3002/orders

**Thao tác:**
1. Tìm đơn hàng của Luồng 1 (status: "Đã xác nhận")
2. Đổi trạng thái → **"Đang đóng gói"** (packing)
3. Đổi tiếp → **"Đang giao"** (shipping)

**Nói:** *"Admin theo dõi và điều phối toàn bộ vòng đời đơn hàng. Luồng trạng thái:
Chờ → Xác nhận → Đóng gói → Giao hàng → Đã giao → Hoàn thành.
Mỗi bước đều có ràng buộc — không thể nhảy cóc trạng thái."*

---

### BƯỚC 6 — Quản lý người dùng (45 giây)
**URL:** http://localhost:3002/users

**Thao tác:**
1. Show danh sách users với roles
2. Chỉ vào chức năng **phân quyền** (gán role shop cho user)

**Nói:** *"Admin kiểm soát toàn bộ tài khoản. Khi một khách hàng muốn mở shop,
admin gán role 'shop' — họ sẽ có quyền truy cập dashboard người bán ngay lập tức."*

> ⚠️ **Nếu thầy hỏi "authentication dùng gì?"**
> *"Laravel Sanctum — token-based. Mỗi lần đăng nhập cấp 1 token, gửi kèm
> trong header Authorization của mọi request. Token hết hạn sau 24 giờ."*

---

### BƯỚC 7 — Tạo mã khuyến mãi (1 phút)
**URL:** http://localhost:3002/promotions

**Thao tác:**
1. Show danh sách các promotion hiện có
2. Nhấn "Tạo mới" → điền thông tin:
   - Tên: **DEMO10**
   - Loại: Phần trăm
   - Giá trị: **10%**
   - Áp dụng cho: Tất cả
3. Lưu lại

**Nói:** *"Hệ thống hỗ trợ 3 loại khuyến mãi: giảm tiền cố định, giảm phần trăm,
và BOGO (mua 1 tặng 1). Có thể giới hạn theo danh mục, sản phẩm cụ thể hoặc
nhóm người dùng."*

---

### BƯỚC 8 — Quản lý danh mục (30 giây)
**URL:** http://localhost:3002/categories

**Nói:** *"Admin quản lý cấu trúc danh mục. Khi thêm danh mục mới, người bán có
thể đăng sản phẩm vào ngay — hệ thống hoàn toàn động."*

---

## KẾT THÚC DEMO

**Nói tổng kết (30 giây):**
*"CampRent là nền tảng C2C hoàn chỉnh với 3 role riêng biệt, tích hợp thanh toán
Stripe, email thật qua SMTP, và AI chatbot dựa trên Google Gemini + RAG.
Backend Laravel 12 với 126 API endpoints, frontend Next.js 15 với 3 ứng dụng độc lập,
triển khai bằng Docker Compose."*

---

## CÂU HỎI THẦY HAY HỎI & CÂU TRẢ LỜI

| Câu hỏi | Trả lời ngắn gọn |
|---------|-----------------|
| Token là gì, khác session thế nào? | Token là chuỗi ngẫu nhiên gửi kèm header, stateless — server không cần lưu session. Có thể revoke ngay lập tức |
| CORS là gì? Sao cần? | Cross-Origin Resource Sharing — frontend port 3000 gọi API port 8000, cần cấu hình CORS cho phép |
| RAG là gì? | Retrieval-Augmented Generation: tìm sản phẩm liên quan trong vector DB trước, rồi đưa vào context cho Gemini trả lời |
| Webhook Stripe dùng làm gì? | Stripe gọi lại API của mình sau khi user thanh toán xong để cập nhật trạng thái đơn hàng |
| Sao dùng Sanctum thay JWT? | Sanctum đơn giản hơn, tích hợp sẵn Laravel, hỗ trợ revoke token tức thì. JWT stateless nhưng không revoke được trước khi hết hạn |
| Database có index không? | Có — các foreign key tự tạo index. Các cột thường query (email, status, shop_id) được index thêm |
| Deposit hoàn lại thế nào? | Khi trả đồ, người thuê upload ảnh → admin xác nhận nguyên vẹn → trigger hoàn tiền qua Stripe refund API |
| Sao dùng Docker? | Đảm bảo môi trường nhất quán — chạy trên máy nào cũng giống nhau, không bị lỗi "máy tôi chạy được" |
| Next.js là gì? | Framework React hỗ trợ SSR (render phía server) — trang load nhanh hơn, SEO tốt hơn SPA thuần |
| Microservices là gì? | Mỗi service (backend, end-user, shop, admin, AI) chạy độc lập, giao tiếp qua HTTP API |

---

## DỰ PHÒNG KHI GẶP SỰ CỐ

| Tình huống | Xử lý |
|-----------|-------|
| Trang trắng / không load | F5 (refresh) — Next.js dev mode compile lần đầu mất ~30s |
| API lỗi 500 | `docker logs camprent-backend --tail 20` để xem nguyên nhân |
| Không đăng nhập được | Kiểm tra backend đang chạy: `docker ps` |
| Cart trống khi checkout | Quay lại thêm sản phẩm — cookie bị xóa khi refresh |
| CAMP50K không áp dụng được | Đảm bảo tổng đơn ≥ 500.000đ — thêm 1 sản phẩm vào cart nếu cần |
| Demo chậm | Nói: *"Dev mode compile on-demand — production build sẽ nhanh hơn nhiều"* |
| Stripe lỗi | Chuyển sang chọn "Tiền mặt" — demo tính năng vẫn đầy đủ |
| Mất điện / crash | Có sẵn folder `backup-screenshots/` với ảnh chụp từng trang |

---

*Script này cần ~16 phút demo + 4 phút Q&A*
