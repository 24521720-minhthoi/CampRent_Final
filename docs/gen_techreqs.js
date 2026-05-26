// gen_techreqs.js — Tài liệu Yêu Cầu Kỹ Thuật IS207.Q22 CampRent
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  AlignmentType, BorderStyle, WidthType, ShadingType, HeadingLevel,
  PageNumber, Header, Footer, VerticalAlign, LevelFormat
} = require("docx");
const fs = require("fs");

const GREEN   = "1A7A4A";
const GREEN_L = "E8F5EE";
const GREY_H  = "F0F0F0";
const BLUE    = "1A4A7A";
const BORDER  = { style: BorderStyle.SINGLE, size: 4, color: "BBBBBB" };
const BORDERS = { top: BORDER, bottom: BORDER, left: BORDER, right: BORDER };

function cell(text, opts = {}) {
  const { bold=false, color="222222", size=20, fill="FFFFFF", width=4500, align=AlignmentType.LEFT, italic=false, colspan } = opts;
  const cp = {
    borders: BORDERS,
    width: { size: width, type: WidthType.DXA },
    shading: { fill, type: ShadingType.CLEAR },
    margins: { top: 80, bottom: 80, left: 160, right: 160 },
    verticalAlign: VerticalAlign.CENTER,
  };
  if (colspan) cp.columnSpan = colspan;
  return new TableCell({ ...cp, children: [new Paragraph({
    alignment: align,
    children: [new TextRun({ text, bold, color, size, font: "Times New Roman", italics: italic })]
  })] });
}

function h1(text) {
  return new Paragraph({
    spacing: { before: 360, after: 160 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: GREEN } },
    children: [new TextRun({ text, bold: true, size: 28, color: GREEN, font: "Times New Roman", allCaps: true })]
  });
}
function h2(text) {
  return new Paragraph({
    spacing: { before: 240, after: 100 },
    children: [new TextRun({ text, bold: true, size: 22, color: BLUE, font: "Times New Roman" })]
  });
}
function body(text) {
  return new Paragraph({
    spacing: { before: 60, after: 60 },
    children: [new TextRun({ text, size: 20, font: "Times New Roman", color: "222222" })]
  });
}
function bullet(text) {
  return new Paragraph({
    spacing: { before: 40, after: 40 },
    indent: { left: 480, hanging: 240 },
    children: [
      new TextRun({ text: "•  ", bold: true, color: GREEN, size: 20, font: "Times New Roman" }),
      new TextRun({ text, size: 20, font: "Times New Roman", color: "333333" }),
    ]
  });
}
function codePara(text) {
  return new Paragraph({
    spacing: { before: 60, after: 60 },
    indent: { left: 480 },
    children: [new TextRun({ text, size: 18, font: "Courier New", color: "333333" })]
  });
}
function sp(n = 1) {
  return [...Array(n)].map(() => new Paragraph({ spacing: { before: 0, after: 0 }, children: [] }));
}

const docHeader = new Header({ children: [new Paragraph({
  border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: GREEN } },
  alignment: AlignmentType.CENTER,
  children: [new TextRun({ text: "CampRent – Tài Liệu Kỹ Thuật  |  IS207.Q22 – UIT", bold: true, size: 18, font: "Times New Roman", color: "555555" })]
})] });

const docFooter = new Footer({ children: [new Paragraph({
  border: { top: { style: BorderStyle.SINGLE, size: 4, color: "CCCCCC" } },
  alignment: AlignmentType.RIGHT,
  children: [
    new TextRun({ text: "Trang ", size: 16, font: "Times New Roman", color: "888888" }),
    new TextRun({ children: [PageNumber.CURRENT], size: 16, font: "Times New Roman", color: "888888" }),
  ]
})] });

// ───────────────────────────────────────────────────────────
const doc = new Document({
  numbering: {
    config: [
      { reference: "bullets", levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
      { reference: "numbers", levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
    ]
  },
  styles: { default: { document: { run: { font: "Times New Roman", size: 20 } } } },
  sections: [{
    properties: {
      page: {
        size: { width: 11906, height: 16838 },
        margin: { top: 1134, right: 992, bottom: 992, left: 1701 }
      }
    },
    headers: { default: docHeader },
    footers: { default: docFooter },
    children: [

      // TITLE
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 160, after: 80 },
        children: [new TextRun({ text: "TÀI LIỆU YÊU CẦU KỸ THUẬT", bold: true, size: 32, color: GREEN, font: "Times New Roman", allCaps: true })] }),
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 0, after: 80 },
        children: [new TextRun({ text: "CampRent – Ứng Dụng Cho Thuê Đồ Cắm Trại C2C", bold: true, size: 24, color: BLUE, font: "Times New Roman" })] }),
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 0, after: 400 },
        border: { bottom: { style: BorderStyle.SINGLE, size: 8, color: GREEN } },
        children: [new TextRun({ text: "IS207.Q22 – Phát Triển Ứng Dụng Web  |  MSSV: 24521720  |  Nguyễn Minh Thời", size: 18, italics: true, color: "888888", font: "Times New Roman" })] }),

      // ══ 1. TỔNG QUAN KIẾN TRÚC ══
      h1("1. Tổng Quan Kiến Trúc Hệ Thống"),
      body("CampRent áp dụng kiến trúc microservices, gồm 5 container Docker độc lập:"),
      ...sp(),
      new Table({
        width: { size: 9213, type: WidthType.DXA },
        columnWidths: [2000, 1600, 2000, 3613],
        rows: [
          new TableRow({ children: [
            cell("Service", { bold: true, fill: GREEN, color: "FFFFFF", width: 2000, align: AlignmentType.CENTER }),
            cell("Port", { bold: true, fill: GREEN, color: "FFFFFF", width: 1600, align: AlignmentType.CENTER }),
            cell("Công nghệ", { bold: true, fill: GREEN, color: "FFFFFF", width: 2000, align: AlignmentType.CENTER }),
            cell("Vai trò", { bold: true, fill: GREEN, color: "FFFFFF", width: 3613, align: AlignmentType.CENTER }),
          ]}),
          new TableRow({ children: [cell("camprent-backend",{fill:GREY_H,bold:true,width:2000}),cell("8000 (ext)",{width:1600}),cell("Laravel 12 / PHP 8.3",{width:2000}),cell("REST API, xác thực Sanctum, business logic",{width:3613})] }),
          new TableRow({ children: [cell("camprent-enduser",{fill:GREY_H,bold:true,width:2000}),cell("3000",{width:1600}),cell("Next.js 15 / TS",{width:2000}),cell("Giao diện khách hàng",{width:3613})] }),
          new TableRow({ children: [cell("camprent-shop",{fill:GREY_H,bold:true,width:2000}),cell("3001",{width:1600}),cell("Next.js 15 / TS",{width:2000}),cell("Dashboard chủ shop",{width:3613})] }),
          new TableRow({ children: [cell("camprent-admin",{fill:GREY_H,bold:true,width:2000}),cell("3002",{width:1600}),cell("Next.js 15 / TS",{width:2000}),cell("Dashboard quản trị viên",{width:3613})] }),
          new TableRow({ children: [cell("camprent-mysql",{fill:GREY_H,bold:true,width:2000}),cell("3306 (int)",{width:1600}),cell("MySQL 8.0",{width:2000}),cell("Cơ sở dữ liệu chính",{width:3613})] }),
        ]
      }),
      ...sp(),
      body("Lưu ý quan trọng: Next.js SSR gọi API nội bộ qua NEXT_INTERNAL_API_URL=http://backend/api (Docker DNS), không qua localhost. Client-side gọi qua NEXT_PUBLIC_API_URL=http://localhost:8000/api."),

      // ══ 2. XÁC THỰC & PHÂN QUYỀN ══
      h1("2. Xác Thực & Phân Quyền"),
      h2("2.1 Laravel Sanctum Token"),
      bullet("Mỗi đăng nhập sinh 1 token, lưu trong cookie httpOnly (auth_token)"),
      bullet("Thời hạn token: 24 giờ (SANCTUM_TOKEN_EXPIRATION=1440 phút)"),
      bullet("3 roles: user (khách hàng), shop_owner (chủ shop), admin"),
      bullet("Middleware: auth:sanctum, role:admin, role:shop_owner"),
      ...sp(),
      h2("2.2 Flow Xác Thực"),
      bullet("POST /api/register → tạo tài khoản, trả về token"),
      bullet("POST /api/login → xác thực credentials, trả về token + user info"),
      bullet("POST /api/logout → revoke token ngay lập tức"),
      bullet("POST /api/forgot-password → gửi email reset (Gmail SMTP)"),
      bullet("POST /api/reset-password?token={token} → đặt mật khẩu mới"),

      // ══ 3. CÁC API ENDPOINT CHÍNH ══
      h1("3. API Endpoints Chính"),
      new Table({
        width: { size: 9213, type: WidthType.DXA },
        columnWidths: [1400, 3200, 1800, 2813],
        rows: [
          new TableRow({ children: [
            cell("Method",{bold:true,fill:GREEN,color:"FFFFFF",width:1400,align:AlignmentType.CENTER}),
            cell("Endpoint",{bold:true,fill:GREEN,color:"FFFFFF",width:3200}),
            cell("Auth",{bold:true,fill:GREEN,color:"FFFFFF",width:1800,align:AlignmentType.CENTER}),
            cell("Mô tả",{bold:true,fill:GREEN,color:"FFFFFF",width:2813}),
          ]}),
          new TableRow({ children: [cell("POST",{fill:"E8F5EE",width:1400}),cell("POST /api/login",{width:3200}),cell("Public",{width:1800}),cell("Đăng nhập",{width:2813})] }),
          new TableRow({ children: [cell("GET",{fill:"E8EEF5",width:1400}),cell("GET /api/products",{width:3200}),cell("Public",{width:1800}),cell("Danh sách sản phẩm (filter, search, paginate)",{width:2813})] }),
          new TableRow({ children: [cell("GET",{fill:"E8EEF5",width:1400}),cell("GET /api/products/{id}",{width:3200}),cell("Public",{width:1800}),cell("Chi tiết sản phẩm",{width:2813})] }),
          new TableRow({ children: [cell("GET",{fill:"E8EEF5",width:1400}),cell("GET /api/categories",{width:3200}),cell("Public",{width:1800}),cell("Danh mục sản phẩm",{width:2813})] }),
          new TableRow({ children: [cell("POST",{fill:"E8F5EE",width:1400}),cell("POST /api/orders",{width:3200}),cell("User",{width:1800}),cell("Tạo đơn hàng mới",{width:2813})] }),
          new TableRow({ children: [cell("GET",{fill:"E8EEF5",width:1400}),cell("GET /api/orders",{width:3200}),cell("User",{width:1800}),cell("Danh sách đơn hàng của tôi",{width:2813})] }),
          new TableRow({ children: [cell("POST",{fill:"E8F5EE",width:1400}),cell("POST /api/payments/checkout",{width:3200}),cell("User",{width:1800}),cell("Tạo Stripe checkout session",{width:2813})] }),
          new TableRow({ children: [cell("PATCH",{fill:"F5EEE8",width:1400}),cell("PATCH /api/shop/orders/{id}/status",{width:3200}),cell("Shop",{width:1800}),cell("Cập nhật trạng thái đơn hàng",{width:2813})] }),
          new TableRow({ children: [cell("GET",{fill:"E8EEF5",width:1400}),cell("GET /api/admin/users",{width:3200}),cell("Admin",{width:1800}),cell("Danh sách tất cả người dùng",{width:2813})] }),
          new TableRow({ children: [cell("POST",{fill:"E8F5EE",width:1400}),cell("POST /api/promotions/validate",{width:3200}),cell("User",{width:1800}),cell("Kiểm tra & áp mã giảm giá",{width:2813})] }),
        ]
      }),

      // ══ 4. CƠ SỞ DỮ LIỆU ══
      h1("4. Cơ Sở Dữ Liệu"),
      h2("4.1 Sơ đồ bảng chính"),
      body("ERD rút gọn (các bảng quan trọng nhất):"),
      ...sp(),
      new Table({
        width: { size: 9213, type: WidthType.DXA },
        columnWidths: [2200, 3600, 3413],
        rows: [
          new TableRow({ children: [
            cell("Bảng",{bold:true,fill:GREEN,color:"FFFFFF",width:2200}),
            cell("Cột quan trọng",{bold:true,fill:GREEN,color:"FFFFFF",width:3600}),
            cell("Quan hệ",{bold:true,fill:GREEN,color:"FFFFFF",width:3413}),
          ]}),
          new TableRow({ children: [cell("users",{bold:true,fill:GREY_H,width:2200}),cell("id, name, email, password, role, address",{width:3600}),cell("hasMany: orders, reviews, shops",{width:3413})] }),
          new TableRow({ children: [cell("shops",{bold:true,fill:GREY_H,width:2200}),cell("id, user_id, name, description, is_active",{width:3600}),cell("belongsTo: user; hasMany: products",{width:3413})] }),
          new TableRow({ children: [cell("products",{bold:true,fill:GREY_H,width:2200}),cell("id, shop_id, category_id, name, price_per_day, deposit_amount, stock",{width:3600}),cell("belongsTo: shop, category",{width:3413})] }),
          new TableRow({ children: [cell("orders",{bold:true,fill:GREY_H,width:2200}),cell("id, user_id, status, total_amount, discount_amount, promo_code",{width:3600}),cell("hasMany: order_items, payments",{width:3413})] }),
          new TableRow({ children: [cell("order_items",{bold:true,fill:GREY_H,width:2200}),cell("id, order_id, product_id, quantity, rental_days, unit_price",{width:3600}),cell("belongsTo: order, product",{width:3413})] }),
          new TableRow({ children: [cell("payments",{bold:true,fill:GREY_H,width:2200}),cell("id, order_id, stripe_payment_intent_id, status, amount",{width:3600}),cell("belongsTo: order",{width:3413})] }),
          new TableRow({ children: [cell("promotions",{bold:true,fill:GREY_H,width:2200}),cell("id, code, type (percent/fixed), value, min_order_amount, max_uses",{width:3600}),cell("hasMany: promotion_usages",{width:3413})] }),
        ]
      }),
      ...sp(),
      h2("4.2 Tính giá thuê"),
      body("Công thức tính tổng đơn hàng:"),
      codePara("rental_amount = price_per_day × rental_days × quantity"),
      codePara("insurance_amount = rental_amount × 5%"),
      codePara("total = rental_amount + deposit_amount + insurance_amount - discount_amount"),

      // ══ 5. LUỒNG THANH TOÁN ══
      h1("5. Luồng Thanh Toán Stripe"),
      bullet("User chọn sản phẩm → POST /api/payments/checkout → Stripe tạo Checkout Session"),
      bullet("User nhập thẻ test: 4242 4242 4242 4242, bất kỳ ngày hết hạn & CVC"),
      bullet("Stripe redirect về /payment/success?session_id={id}"),
      bullet("Backend xác nhận qua Stripe webhook → cập nhật payment.status = 'paid'"),
      bullet("Order status tự động chuyển pending → confirmed sau khi thanh toán thành công"),
      ...sp(),
      body("Lưu ý: Hệ thống dùng Stripe Test Mode. Không trừ tiền thực. Webhook cần cấu hình ngrok khi test local."),

      // ══ 6. DOCKER & CẤU HÌNH ══
      h1("6. Docker & Cấu Hình"),
      h2("6.1 File docker-compose.demo.yml"),
      bullet("MySQL 8.0 với healthcheck; backend chờ MySQL healthy mới khởi động"),
      bullet("Backend: PHP-FPM + Nginx trong cùng container, auto migrate & seed"),
      bullet("Conditional seeding: kiểm tra User::count() trước, skip nếu DB đã có data"),
      bullet("AI service chạy riêng với profile: [ai], cần --profile ai để bật"),
      ...sp(),
      h2("6.2 Biến môi trường quan trọng (.env)"),
      new Table({
        width: { size: 9213, type: WidthType.DXA },
        columnWidths: [3200, 6013],
        rows: [
          new TableRow({ children: [cell("Biến",{bold:true,fill:GREEN,color:"FFFFFF",width:3200}),cell("Mô tả",{bold:true,fill:GREEN,color:"FFFFFF",width:6013})] }),
          new TableRow({ children: [cell("MAIL_*",{fill:GREY_H,bold:true,width:3200}),cell("Gmail SMTP: host, port 587, username, App Password",{width:6013})] }),
          new TableRow({ children: [cell("STRIPE_KEY / STRIPE_SECRET",{fill:GREY_H,bold:true,width:3200}),cell("Stripe test keys từ stripe.com/dashboard",{width:6013})] }),
          new TableRow({ children: [cell("STRIPE_WEBHOOK_SECRET",{fill:GREY_H,bold:true,width:3200}),cell("Webhook signing secret (cần ngrok khi test local)",{width:6013})] }),
          new TableRow({ children: [cell("GOOGLE_API_KEY",{fill:GREY_H,bold:true,width:3200}),cell("Gemini API key cho AI chatbot (tùy chọn)",{width:6013})] }),
          new TableRow({ children: [cell("NEXT_INTERNAL_API_URL",{fill:GREY_H,bold:true,width:3200}),cell("http://backend/api — SSR Docker internal call",{width:6013})] }),
        ]
      }),

      // ══ 7. YÊU CẦU PHI CHỨC NĂNG ══
      h1("7. Yêu Cầu Phi Chức Năng"),
      new Table({
        width: { size: 9213, type: WidthType.DXA },
        columnWidths: [2400, 6813],
        rows: [
          new TableRow({ children: [cell("Tiêu chí",{bold:true,fill:GREEN,color:"FFFFFF",width:2400}),cell("Yêu cầu",{bold:true,fill:GREEN,color:"FFFFFF",width:6813})] }),
          new TableRow({ children: [cell("Bảo mật",{fill:GREY_H,bold:true,width:2400}),cell("Bcrypt password hash, Sanctum token auth, CORS whitelist, CSRF protection",{width:6813})] }),
          new TableRow({ children: [cell("Hiệu năng",{fill:GREY_H,bold:true,width:2400}),cell("API response < 500ms (local), Next.js SSG/ISR cho trang tĩnh, paginate 15 items/page",{width:6813})] }),
          new TableRow({ children: [cell("Khả dụng",{fill:GREY_H,bold:true,width:2400}),cell("Docker healthcheck tự động restart service khi lỗi",{width:6813})] }),
          new TableRow({ children: [cell("Mở rộng",{fill:GREY_H,bold:true,width:2400}),cell("Kiến trúc microservices, mỗi service scale độc lập",{width:6813})] }),
          new TableRow({ children: [cell("Yêu cầu hệ thống",{fill:GREY_H,bold:true,width:2400}),cell("Docker Desktop, 4GB RAM, 10GB disk, Windows/Mac/Linux",{width:6813})] }),
        ]
      }),

      // ══ 8. CẤU TRÚC THƯ MỤC ══
      h1("8. Cấu Trúc Thư Mục Dự Án"),
      codePara("CampRent-main/"),
      codePara("├── backend/          # Laravel 12 API"),
      codePara("│   ├── app/          # Models, Controllers, Services"),
      codePara("│   ├── database/     # Migrations & Seeders"),
      codePara("│   └── routes/api.php"),
      codePara("├── end-user/         # Next.js 15 (khách hàng, port 3000)"),
      codePara("├── shop/             # Next.js 15 (shop owner, port 3001)"),
      codePara("├── admin/            # Next.js 15 (admin, port 3002)"),
      codePara("├── ai-service/       # Python FastAPI + ChromaDB + Gemini"),
      codePara("├── _db_handoff/      # SQL backup files"),
      codePara("├── docker-compose.demo.yml"),
      codePara("├── .env              # API keys (Gmail, Stripe, Gemini)"),
      codePara("├── start-demo.ps1    # One-click khởi động"),
      codePara("└── prep-demo.ps1     # Warm-up trước khi demo"),

      // ══ Signature ══
      ...sp(2),
      new Paragraph({ alignment: AlignmentType.RIGHT, spacing: { before: 200, after: 0 },
        children: [new TextRun({ text: "TP.HCM, tháng 06 năm 2026", size: 20, italics: true, font: "Times New Roman" })]
      }),
      new Paragraph({ alignment: AlignmentType.RIGHT, spacing: { before: 0, after: 0 },
        children: [new TextRun({ text: "Sinh viên: Nguyễn Minh Thời (24521720)", bold: true, size: 20, font: "Times New Roman", color: GREEN })]
      }),
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  const out = "C:/Users/nguyen minh thoi/Downloads/Phát triển ứng dụng web/CampRent-main/docs/TaiLieuKyThuat_CampRent.docx";
  fs.writeFileSync(out, buffer);
  console.log("OK: " + out);
});
