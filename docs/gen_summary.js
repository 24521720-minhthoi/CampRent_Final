// gen_summary.js — Tạo Phiếu Tóm Tắt Đồ Án IS207.Q22 CampRent
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  AlignmentType, BorderStyle, WidthType, ShadingType, HeadingLevel,
  PageNumber, Header, Footer, VerticalAlign
} = require("docx");
const fs = require("fs");

// ── Palette ────────────────────────────────────────────────
const GREEN  = "1A7A4A";   // CampRent green
const GREEN_L= "E8F5EE";   // Light green background
const GREY_H = "F5F5F5";   // Header row background
const BORDER = { style: BorderStyle.SINGLE, size: 4, color: "BBBBBB" };
const BORDERS = { top: BORDER, bottom: BORDER, left: BORDER, right: BORDER };
const NONE_B  = { style: BorderStyle.NONE, size: 0, color: "FFFFFF" };
const NO_BORDERS = { top: NONE_B, bottom: NONE_B, left: NONE_B, right: NONE_B };

// ── Helper: table cell ─────────────────────────────────────
function cell(text, opts = {}) {
  const {
    bold = false, color = "222222", size = 20, fill = "FFFFFF",
    width = 4500, align = AlignmentType.LEFT, italic = false, colspan
  } = opts;
  const cellProps = {
    borders: BORDERS,
    width: { size: width, type: WidthType.DXA },
    shading: { fill, type: ShadingType.CLEAR },
    margins: { top: 80, bottom: 80, left: 160, right: 160 },
    verticalAlign: VerticalAlign.CENTER,
  };
  if (colspan) cellProps.columnSpan = colspan;
  return new TableCell({
    ...cellProps,
    children: [new Paragraph({
      alignment: align,
      children: [new TextRun({ text, bold, color, size, font: "Times New Roman", italics: italic })]
    })]
  });
}

// ── Helper: label cell (grey) + value cell (white) ─────────
function labelCell(label, width = 3200) {
  return cell(label, { bold: true, fill: GREY_H, width, size: 20 });
}
function valueCell(value, width = 6160) {
  return cell(value, { width, size: 20 });
}

// ── Helper: section heading paragraph ─────────────────────
function sectionHead(text) {
  return new Paragraph({
    spacing: { before: 280, after: 120 },
    children: [new TextRun({
      text, bold: true, size: 22, color: GREEN, font: "Times New Roman",
      underline: { type: "single", color: GREEN }
    })]
  });
}

// ── Helper: body paragraph ────────────────────────────────
function bodyPara(text, indent = false) {
  return new Paragraph({
    spacing: { before: 60, after: 60 },
    indent: indent ? { left: 360 } : undefined,
    children: [new TextRun({ text, size: 20, font: "Times New Roman", color: "222222" })]
  });
}

// ── Helper: bullet item ───────────────────────────────────
function bulletItem(text) {
  return new Paragraph({
    spacing: { before: 40, after: 40 },
    indent: { left: 480, hanging: 240 },
    children: [
      new TextRun({ text: "•  ", bold: true, color: GREEN, size: 20, font: "Times New Roman" }),
      new TextRun({ text, size: 20, font: "Times New Roman", color: "222222" }),
    ]
  });
}

// ── Header ────────────────────────────────────────────────
const docHeader = new Header({
  children: [
    new Paragraph({
      border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: GREEN } },
      spacing: { after: 120 },
      alignment: AlignmentType.CENTER,
      children: [
        new TextRun({ text: "ĐẠI HỌC QUỐC GIA TP.HCM  –  TRƯỜNG ĐẠI HỌC CÔNG NGHỆ THÔNG TIN",
          bold: true, size: 18, font: "Times New Roman", color: "444444" }),
      ]
    })
  ]
});

// ── Footer ────────────────────────────────────────────────
const docFooter = new Footer({
  children: [
    new Paragraph({
      border: { top: { style: BorderStyle.SINGLE, size: 4, color: "CCCCCC" } },
      spacing: { before: 80 },
      alignment: AlignmentType.CENTER,
      children: [
        new TextRun({ text: "IS207.Q22 – Phát Triển Ứng Dụng Web  |  Trang ", size: 16, font: "Times New Roman", color: "888888" }),
        new TextRun({ children: [PageNumber.CURRENT], size: 16, font: "Times New Roman", color: "888888" }),
        new TextRun({ text: "/", size: 16, font: "Times New Roman", color: "888888" }),
        new TextRun({ children: [PageNumber.TOTAL_PAGES], size: 16, font: "Times New Roman", color: "888888" }),
      ]
    })
  ]
});

// ─────────────────────────────────────────────────────────
// MAIN DOCUMENT
// ─────────────────────────────────────────────────────────
const doc = new Document({
  styles: {
    default: { document: { run: { font: "Times New Roman", size: 20 } } }
  },
  sections: [{
    properties: {
      page: {
        size: { width: 11906, height: 16838 },
        margin: { top: 1134, right: 992, bottom: 992, left: 1701 } // 2cm/1.75cm/1.75cm/3cm
      }
    },
    headers: { default: docHeader },
    footers: { default: docFooter },
    children: [

      // ══ TIÊU ĐỀ ════════════════════════════════════════
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 200, after: 80 },
        children: [new TextRun({
          text: "PHIẾU TÓM TẮT ĐỒ ÁN MÔN HỌC",
          bold: true, size: 28, font: "Times New Roman", color: GREEN,
          allCaps: true,
        })]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 0, after: 40 },
        children: [new TextRun({ text: "IS207.Q22 – Phát Triển Ứng Dụng Web", size: 22, font: "Times New Roman", bold: true, color: "555555" })]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 0, after: 360 },
        border: { bottom: { style: BorderStyle.SINGLE, size: 8, color: GREEN } },
        children: [new TextRun({ text: "Học kỳ 2 – Năm học 2025–2026", size: 20, font: "Times New Roman", color: "888888", italics: true })]
      }),

      // ══ 1. THÔNG TIN SINH VIÊN ══════════════════════════
      sectionHead("1. THÔNG TIN SINH VIÊN & ĐỒ ÁN"),
      new Table({
        width: { size: 9213, type: WidthType.DXA },
        columnWidths: [3200, 6013],
        rows: [
          new TableRow({ children: [labelCell("Họ và tên"), valueCell("Nguyễn Minh Thời", 6013)] }),
          new TableRow({ children: [labelCell("MSSV"), valueCell("24521720", 6013)] }),
          new TableRow({ children: [labelCell("Email"), valueCell("nminhthoi53@gmail.com", 6013)] }),
          new TableRow({ children: [labelCell("Lớp / Môn học"), valueCell("IS207.Q22 – Phát Triển Ứng Dụng Web", 6013)] }),
          new TableRow({ children: [labelCell("Giáo viên hướng dẫn"), valueCell("(Tên giáo viên hướng dẫn)", 6013)] }),
          new TableRow({ children: [labelCell("Tên đồ án"), valueCell("CampRent – Ứng Dụng Cho Thuê Đồ Cắm Trại C2C", 6013)] }),
          new TableRow({ children: [labelCell("Ngày nộp"), valueCell("14/06/2026", 6013)] }),
        ]
      }),

      // ══ 2. MÔ TẢ HỆ THỐNG ══════════════════════════════
      sectionHead("2. MÔ TẢ HỆ THỐNG"),
      bodyPara("CampRent là nền tảng cho thuê thiết bị cắm trại theo mô hình C2C (Consumer-to-Consumer), kết nối người có đồ cắm trại với người có nhu cầu thuê. Hệ thống gồm 3 giao diện người dùng riêng biệt và 1 API backend, hoạt động trên nền tảng Docker."),
      new Paragraph({ spacing: { before: 80, after: 80 }, children: [] }),
      bodyPara("Mục tiêu chính của hệ thống:"),
      bulletItem("Người dùng có thể duyệt, tìm kiếm và thuê thiết bị cắm trại theo ngày"),
      bulletItem("Shop chủ quản lý sản phẩm, theo dõi đơn hàng và cập nhật trạng thái"),
      bulletItem("Admin giám sát toàn bộ hoạt động, quản lý người dùng và khuyến mãi"),
      bulletItem("Tích hợp thanh toán Stripe, email SMTP thực và AI chatbot hỗ trợ khách hàng"),

      // ══ 3. CÔNG NGHỆ SỬ DỤNG ═══════════════════════════
      sectionHead("3. CÔNG NGHỆ SỬ DỤNG"),
      new Table({
        width: { size: 9213, type: WidthType.DXA },
        columnWidths: [2400, 3200, 3613],
        rows: [
          new TableRow({
            children: [
              cell("Tầng", { bold: true, fill: GREEN, color: "FFFFFF", width: 2400, align: AlignmentType.CENTER }),
              cell("Công nghệ", { bold: true, fill: GREEN, color: "FFFFFF", width: 3200, align: AlignmentType.CENTER }),
              cell("Mô tả", { bold: true, fill: GREEN, color: "FFFFFF", width: 3613, align: AlignmentType.CENTER }),
            ]
          }),
          new TableRow({ children: [
            cell("Backend", { bold: true, fill: GREY_H, width: 2400 }),
            cell("Laravel 12 + PHP 8.3", { width: 3200 }),
            cell("REST API, Laravel Sanctum auth, Eloquent ORM", { width: 3613 }),
          ]}),
          new TableRow({ children: [
            cell("Frontend", { bold: true, fill: GREY_H, width: 2400 }),
            cell("Next.js 15 + TypeScript", { width: 3200 }),
            cell("3 app: end-user (3000), shop (3001), admin (3002)", { width: 3613 }),
          ]}),
          new TableRow({ children: [
            cell("Cơ sở dữ liệu", { bold: true, fill: GREY_H, width: 2400 }),
            cell("MySQL 8.0", { width: 3200 }),
            cell("25+ bảng, migrations, seeders với dữ liệu demo", { width: 3613 }),
          ]}),
          new TableRow({ children: [
            cell("Thanh toán", { bold: true, fill: GREY_H, width: 2400 }),
            cell("Stripe + Laravel Cashier", { width: 3200 }),
            cell("Checkout session, webhook xác nhận thanh toán", { width: 3613 }),
          ]}),
          new TableRow({ children: [
            cell("Email", { bold: true, fill: GREY_H, width: 2400 }),
            cell("Gmail SMTP", { width: 3200 }),
            cell("Gửi email reset mật khẩu, xác nhận đơn hàng", { width: 3613 }),
          ]}),
          new TableRow({ children: [
            cell("AI Chatbot", { bold: true, fill: GREY_H, width: 2400 }),
            cell("Python FastAPI + Gemini", { width: 3200 }),
            cell("RAG với ChromaDB, tư vấn sản phẩm tự động", { width: 3613 }),
          ]}),
          new TableRow({ children: [
            cell("Triển khai", { bold: true, fill: GREY_H, width: 2400 }),
            cell("Docker Compose", { width: 3200 }),
            cell("5 services, one-command startup, healthcheck", { width: 3613 }),
          ]}),
        ]
      }),

      // ══ 4. CHỨC NĂNG CHÍNH ═══════════════════════════════
      sectionHead("4. CHỨC NĂNG CHÍNH"),
      new Table({
        width: { size: 9213, type: WidthType.DXA },
        columnWidths: [2200, 3013, 4000],
        rows: [
          new TableRow({
            children: [
              cell("Module", { bold: true, fill: GREEN, color: "FFFFFF", width: 2200, align: AlignmentType.CENTER }),
              cell("Chức năng", { bold: true, fill: GREEN, color: "FFFFFF", width: 3013, align: AlignmentType.CENTER }),
              cell("Ghi chú", { bold: true, fill: GREEN, color: "FFFFFF", width: 4000, align: AlignmentType.CENTER }),
            ]
          }),
          new TableRow({ children: [
            cell("Xác thực", { bold: true, fill: GREY_H, width: 2200 }),
            cell("Đăng ký / Đăng nhập / OTP", { width: 3013 }),
            cell("Sanctum token, forgot/reset password qua email", { width: 4000 }),
          ]}),
          new TableRow({ children: [
            cell("Sản phẩm", { bold: true, fill: GREY_H, width: 2200 }),
            cell("Tìm kiếm, lọc, đánh giá", { width: 3013 }),
            cell("Filter theo danh mục, giá, địa điểm; rating 5 sao", { width: 4000 }),
          ]}),
          new TableRow({ children: [
            cell("Thuê hàng", { bold: true, fill: GREY_H, width: 2200 }),
            cell("Giỏ hàng, checkout, thanh toán", { width: 3013 }),
            cell("Chọn ngày thuê, tính phí tự động, mã giảm giá", { width: 4000 }),
          ]}),
          new TableRow({ children: [
            cell("Đơn hàng", { bold: true, fill: GREY_H, width: 2200 }),
            cell("Theo dõi trạng thái", { width: 3013 }),
            cell("6 trạng thái: pending→confirmed→packing→shipping→delivered→completed", { width: 4000 }),
          ]}),
          new TableRow({ children: [
            cell("Shop", { bold: true, fill: GREY_H, width: 2200 }),
            cell("Quản lý sản phẩm & đơn hàng", { width: 3013 }),
            cell("Dashboard thống kê, cập nhật trạng thái giao hàng", { width: 4000 }),
          ]}),
          new TableRow({ children: [
            cell("Admin", { bold: true, fill: GREY_H, width: 2200 }),
            cell("Quản trị hệ thống", { width: 3013 }),
            cell("Quản lý users, shops, khuyến mãi, báo cáo doanh thu", { width: 4000 }),
          ]}),
          new TableRow({ children: [
            cell("Khuyến mãi", { bold: true, fill: GREY_H, width: 2200 }),
            cell("Mã giảm giá", { width: 3013 }),
            cell("Phần trăm / giá trị cố định, giới hạn đơn tối thiểu", { width: 4000 }),
          ]}),
          new TableRow({ children: [
            cell("AI Chatbot", { bold: true, fill: GREY_H, width: 2200 }),
            cell("Tư vấn tự động", { width: 3013 }),
            cell("RAG-based với Google Gemini 2.5 Flash", { width: 4000 }),
          ]}),
        ]
      }),

      // ══ 5. CẤU TRÚC DỮ LIỆU ════════════════════════════
      sectionHead("5. CẤU TRÚC DỮ LIỆU CHÍNH"),
      bodyPara("Cơ sở dữ liệu MySQL gồm các bảng chính sau:"),
      bulletItem("users – thông tin tài khoản (role: user / shop_owner / admin)"),
      bulletItem("shops – cửa hàng, liên kết với user (shop_owner)"),
      bulletItem("products – sản phẩm cho thuê (giá thuê, tiền đặt cọc, số lượng)"),
      bulletItem("orders / order_items – đơn hàng và chi tiết từng sản phẩm"),
      bulletItem("payments – giao dịch Stripe (stripe_payment_intent_id)"),
      bulletItem("promotions / promotion_usages – mã khuyến mãi và lịch sử sử dụng"),
      bulletItem("product_reviews – đánh giá sản phẩm (1-5 sao, bình luận)"),
      bulletItem("categories – danh mục sản phẩm (lều, ba lô, túi ngủ, bếp, đèn...)"),

      // ══ 6. TRIỂN KHAI ═══════════════════════════════════
      sectionHead("6. HƯỚNG DẪN TRIỂN KHAI"),
      bodyPara("Yêu cầu hệ thống: Docker Desktop (Windows/Mac/Linux), Node.js 18+, 4GB RAM."),
      new Paragraph({ spacing: { before: 80, after: 80 }, children: [] }),
      bodyPara("Các bước chạy:"),
      bulletItem("Bước 1: Cài đặt Docker Desktop và khởi động"),
      bulletItem("Bước 2: Điền thông tin API vào file .env (Gmail, Stripe, Gemini)"),
      bulletItem("Bước 3: Chạy lệnh: docker compose -f docker-compose.demo.yml up -d"),
      bulletItem("Bước 4: Truy cập: http://localhost:3000 (end-user), :3001 (shop), :3002 (admin)"),
      new Paragraph({ spacing: { before: 80, after: 80 }, children: [] }),
      bodyPara("Tài khoản demo có sẵn sau khi seed:"),
      bulletItem("Admin: admin@camprent.vn / Admin@123456"),
      bulletItem("Shop: outdoor.saigon@gmail.com / shop123"),
      bulletItem("Khách hàng: nguyen.khachhang@gmail.com / password123"),

      // ══ 7. KẾT QUẢ DEMO ═════════════════════════════════
      sectionHead("7. KẾT QUẢ ĐẠT ĐƯỢC"),
      new Table({
        width: { size: 9213, type: WidthType.DXA },
        columnWidths: [5400, 1600, 2213],
        rows: [
          new TableRow({
            children: [
              cell("Tiêu chí", { bold: true, fill: GREEN, color: "FFFFFF", width: 5400 }),
              cell("Kết quả", { bold: true, fill: GREEN, color: "FFFFFF", width: 1600, align: AlignmentType.CENTER }),
              cell("Ghi chú", { bold: true, fill: GREEN, color: "FFFFFF", width: 2213 }),
            ]
          }),
          new TableRow({ children: [
            cell("Toàn bộ hệ thống chạy bằng 1 lệnh Docker", { width: 5400 }),
            cell("Đạt", { width: 1600, align: AlignmentType.CENTER, color: GREEN, bold: true }),
            cell("docker compose up -d", { width: 2213 }),
          ]}),
          new TableRow({ children: [
            cell("Luồng thuê đồ hoàn chỉnh (tìm → giỏ → thanh toán)", { width: 5400 }),
            cell("Đạt", { width: 1600, align: AlignmentType.CENTER, color: GREEN, bold: true }),
            cell("Stripe test mode", { width: 2213 }),
          ]}),
          new TableRow({ children: [
            cell("Email reset mật khẩu gửi thực (Gmail SMTP)", { width: 5400 }),
            cell("Đạt", { width: 1600, align: AlignmentType.CENTER, color: GREEN, bold: true }),
            cell("TLS 587, App Password", { width: 2213 }),
          ]}),
          new TableRow({ children: [
            cell("Shop dashboard xác nhận & cập nhật đơn hàng", { width: 5400 }),
            cell("Đạt", { width: 1600, align: AlignmentType.CENTER, color: GREEN, bold: true }),
            cell("6 trạng thái", { width: 2213 }),
          ]}),
          new TableRow({ children: [
            cell("Admin quản lý người dùng, khuyến mãi, doanh thu", { width: 5400 }),
            cell("Đạt", { width: 1600, align: AlignmentType.CENTER, color: GREEN, bold: true }),
            cell("Dashboard tổng quan", { width: 2213 }),
          ]}),
          new TableRow({ children: [
            cell("Mã giảm giá (CAMP50K – 50,000 VND)", { width: 5400 }),
            cell("Đạt", { width: 1600, align: AlignmentType.CENTER, color: GREEN, bold: true }),
            cell("Min order 500,000 VND", { width: 2213 }),
          ]}),
          new TableRow({ children: [
            cell("AI Chatbot tư vấn sản phẩm (cần API key)", { width: 5400 }),
            cell("Một phần", { width: 1600, align: AlignmentType.CENTER, color: "CC7700", bold: true }),
            cell("Cần Gemini API key", { width: 2213 }),
          ]}),
        ]
      }),

      // ══ 8. THÔNG TIN NỘP BÀI ═══════════════════════════
      sectionHead("8. THÔNG TIN NỘP BÀI"),
      new Table({
        width: { size: 9213, type: WidthType.DXA },
        columnWidths: [3200, 6013],
        rows: [
          new TableRow({ children: [labelCell("Tên file nộp"), valueCell("24521720_Nguyễn Minh Thời_CampRent.zip", 6013)] }),
          new TableRow({ children: [labelCell("Deadline"), valueCell("14/06/2026", 6013)] }),
          new TableRow({ children: [labelCell("Nội dung gói nộp"), valueCell("Source code + DB backup + Phiếu tóm tắt + Tài liệu kỹ thuật + PowerPoint", 6013)] }),
          new TableRow({ children: [labelCell("DB backup"), valueCell("_db_handoff/camprent_mysql_full.sql", 6013)] }),
          new TableRow({ children: [labelCell("Repo GitHub"), valueCell("(URL GitHub nếu có)", 6013)] }),
        ]
      }),

      // ══ Ký tên ══════════════════════════════════════════
      new Paragraph({ spacing: { before: 480, after: 80 }, alignment: AlignmentType.RIGHT,
        children: [new TextRun({ text: "TP.HCM, ngày     tháng 06 năm 2026", size: 20, italics: true, font: "Times New Roman" })]
      }),
      new Paragraph({ alignment: AlignmentType.RIGHT, spacing: { before: 0, after: 0 },
        children: [new TextRun({ text: "Sinh viên thực hiện", bold: true, size: 20, font: "Times New Roman" })]
      }),
      new Paragraph({ alignment: AlignmentType.RIGHT, spacing: { before: 800, after: 0 },
        children: [new TextRun({ text: "Nguyễn Minh Thời", bold: true, size: 20, font: "Times New Roman", color: GREEN })]
      }),
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  const outPath = "C:/Users/nguyen minh thoi/Downloads/Phát triển ứng dụng web/CampRent-main/docs/PhieuTomTat_CampRent.docx";
  fs.writeFileSync(outPath, buffer);
  console.log("OK: " + outPath);
});
