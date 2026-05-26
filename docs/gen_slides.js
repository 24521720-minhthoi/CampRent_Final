// gen_slides.js — PowerPoint thuyết trình bảo vệ đồ án CampRent IS207.Q22
"use strict";
const pptxgen = require("pptxgenjs");
const path = require("path");

const OUT = path.join(
  "C:/Users/nguyen minh thoi/Downloads/Phát triển ứng dụng web/CampRent-main/docs",
  "BaoCao_CampRent_24521720.pptx"
);

// ── Palette ─────────────────────────────────────────────────
const C = {
  DARK   : "0F2D1A",   // very dark green (title bg)
  GREEN  : "1A7A4A",   // CampRent brand green
  MID    : "2A9D6A",   // mid green
  LIGHT  : "97D4B0",   // light green accent
  WHITE  : "FFFFFF",
  OFF    : "F4FAF6",   // off-white slide bg
  GREY   : "64748B",   // muted text
  LGREY  : "E8F0EB",   // light card bg
  CARD   : "FFFFFF",
  GOLD   : "F59E0B",   // accent
  RED    : "DC2626",   // danger
  BLUE   : "2563EB",   // info
};

const makeShadow = () => ({ type:"outer", color:"000000", blur:8, offset:3, angle:135, opacity:0.12 });

let pres = new pptxgen();
pres.layout = "LAYOUT_16x9";
pres.title   = "CampRent – Ứng Dụng Cho Thuê Đồ Cắm Trại C2C";
pres.author  = "Nguyễn Minh Thời – 24521720";

// ══════════════════════════════════════════════════════════════
// SLIDE 1: Title (Dark Forest)
// ══════════════════════════════════════════════════════════════
{
  let s = pres.addSlide();
  s.background = { color: C.DARK };

  // left green stripe
  s.addShape(pres.shapes.RECTANGLE, { x:0, y:0, w:0.45, h:5.625, fill:{ color:C.GREEN } });

  // decorative circles
  s.addShape(pres.shapes.OVAL, { x:7.8, y:-0.6, w:2.8, h:2.8, fill:{ color:C.GREEN, transparency:82 } });
  s.addShape(pres.shapes.OVAL, { x:8.5, y: 0.2, w:1.8, h:1.8, fill:{ color:C.LIGHT, transparency:88 } });
  s.addShape(pres.shapes.OVAL, { x:8.1, y: 3.8, w:2.2, h:2.2, fill:{ color:C.MID,   transparency:85 } });

  // course tag
  s.addShape(pres.shapes.RECTANGLE, { x:0.75, y:0.55, w:2.4, h:0.36,
    fill:{ color:C.GREEN }, line:{ color:C.GREEN, width:0 } });
  s.addText("IS207.Q22  –  UIT", { x:0.75, y:0.55, w:2.4, h:0.36,
    fontSize:11, color:C.WHITE, bold:true, align:"center", valign:"middle", margin:0 });

  // main title
  s.addText("CampRent", { x:0.75, y:1.1, w:8.5, h:1.2,
    fontSize:64, color:C.WHITE, bold:true, fontFace:"Georgia", align:"left", margin:0 });

  // green bar under title
  s.addShape(pres.shapes.RECTANGLE, { x:0.75, y:2.28, w:5.5, h:0.06, fill:{ color:C.GREEN } });

  // subtitle
  s.addText("Ứng Dụng Cho Thuê Đồ Cắm Trại C2C", { x:0.75, y:2.45, w:8.5, h:0.55,
    fontSize:20, color:C.LIGHT, italic:true, fontFace:"Calibri", align:"left", margin:0 });

  // bottom info bar
  s.addShape(pres.shapes.RECTANGLE, { x:0, y:4.65, w:10, h:0.975, fill:{ color:C.GREEN, transparency:15 } });
  s.addText([
    { text:"Sinh viên: ", options:{ color:C.LIGHT, fontSize:13 } },
    { text:"Nguyễn Minh Thời", options:{ color:C.WHITE, bold:true, fontSize:13 } },
    { text:"   |   MSSV: 24521720", options:{ color:C.LIGHT, fontSize:13 } },
    { text:"   |   Deadline nộp: 14/06/2026", options:{ color:C.LIGHT, fontSize:13 } },
  ], { x:0.75, y:4.7, w:9, h:0.5, align:"left", margin:0 });

  s.addText("Phát Triển Ứng Dụng Web  |  Năm học 2025–2026", {
    x:0.75, y:5.18, w:9, h:0.35, fontSize:11, color:C.LIGHT, italic:true, align:"left", margin:0
  });
}

// ══════════════════════════════════════════════════════════════
// SLIDE 2: Vấn đề & Giải pháp
// ══════════════════════════════════════════════════════════════
{
  let s = pres.addSlide();
  s.background = { color: C.OFF };

  // section color bar top
  s.addShape(pres.shapes.RECTANGLE, { x:0, y:0, w:10, h:0.72, fill:{ color:C.GREEN } });
  s.addText("01  VẤN ĐỀ & GIẢI PHÁP", { x:0.5, y:0, w:9, h:0.72,
    fontSize:18, color:C.WHITE, bold:true, valign:"middle", margin:0 });

  // LEFT card: Vấn đề
  s.addShape(pres.shapes.RECTANGLE, { x:0.35, y:0.95, w:4.4, h:4.3,
    fill:{ color:C.CARD }, shadow:makeShadow() });
  s.addShape(pres.shapes.RECTANGLE, { x:0.35, y:0.95, w:4.4, h:0.55,
    fill:{ color:C.RED, transparency:10 } });
  s.addText("Vấn đề hiện tại", { x:0.45, y:0.95, w:4.2, h:0.55,
    fontSize:15, color:C.WHITE, bold:true, valign:"middle", margin:0 });
  s.addText([
    { text:"Đồ cắm trại đắt tiền, dùng vài lần/năm", options:{ bullet:true, breakLine:true } },
    { text:"Không có nền tảng cho thuê C2C chuyên biệt", options:{ bullet:true, breakLine:true } },
    { text:"Khó kết nối người cho thuê ↔ người cần thuê", options:{ bullet:true, breakLine:true } },
    { text:"Không có cơ chế quản lý đơn hàng & thanh toán", options:{ bullet:true } },
  ], { x:0.55, y:1.6, w:4.0, h:3.5, fontSize:13.5, color:"333333",
    paraSpaceAfter:10, lineSpacingMultiple:1.15 });

  // RIGHT card: Giải pháp
  s.addShape(pres.shapes.RECTANGLE, { x:5.25, y:0.95, w:4.4, h:4.3,
    fill:{ color:C.CARD }, shadow:makeShadow() });
  s.addShape(pres.shapes.RECTANGLE, { x:5.25, y:0.95, w:4.4, h:0.55,
    fill:{ color:C.GREEN } });
  s.addText("Giải pháp CampRent", { x:5.35, y:0.95, w:4.2, h:0.55,
    fontSize:15, color:C.WHITE, bold:true, valign:"middle", margin:0 });
  s.addText([
    { text:"Nền tảng C2C cho thuê đồ cắm trại trực tuyến", options:{ bullet:true, breakLine:true } },
    { text:"3 vai trò: Khách hàng / Chủ shop / Admin", options:{ bullet:true, breakLine:true } },
    { text:"Thanh toán online qua Stripe + mã giảm giá", options:{ bullet:true, breakLine:true } },
    { text:"AI chatbot tư vấn sản phẩm (Google Gemini)", options:{ bullet:true, breakLine:true } },
    { text:"Triển khai Docker — one-command startup", options:{ bullet:true } },
  ], { x:5.4, y:1.6, w:4.0, h:3.5, fontSize:13.5, color:"333333",
    paraSpaceAfter:10, lineSpacingMultiple:1.15 });
}

// ══════════════════════════════════════════════════════════════
// SLIDE 3: Kiến trúc hệ thống
// ══════════════════════════════════════════════════════════════
{
  let s = pres.addSlide();
  s.background = { color: C.OFF };

  s.addShape(pres.shapes.RECTANGLE, { x:0, y:0, w:10, h:0.72, fill:{ color:C.GREEN } });
  s.addText("02  KIẾN TRÚC HỆ THỐNG", { x:0.5, y:0, w:9, h:0.72,
    fontSize:18, color:C.WHITE, bold:true, valign:"middle", margin:0 });

  // Architecture boxes
  const services = [
    { label:"End-User", sub:"localhost:3000", icon:"👤", col:C.BLUE },
    { label:"Shop",     sub:"localhost:3001", icon:"🏪", col:"7C3AED" },
    { label:"Admin",    sub:"localhost:3002", icon:"⚙️", col:C.GOLD },
  ];
  services.forEach((svc, i) => {
    const x = 0.35 + i * 3.1;
    s.addShape(pres.shapes.RECTANGLE, { x, y:0.95, w:2.7, h:1.1,
      fill:{ color:svc.col }, shadow:makeShadow() });
    s.addText(svc.icon + "  " + svc.label, { x, y:0.95, w:2.7, h:0.6,
      fontSize:14, color:C.WHITE, bold:true, align:"center", valign:"middle", margin:0 });
    s.addText(svc.label === "Admin" ? "Next.js 15" : "Next.js 15", { x, y:1.55, w:2.7, h:0.5,
      fontSize:11, color:"CCE0FF", align:"center", valign:"middle", margin:0 });
    s.addText(svc.sub, { x, y:1.35, w:2.7, h:0.35,
      fontSize:11, color:"CCE0FF", italic:true, align:"center", valign:"middle", margin:0 });
  });

  // Arrow down
  s.addShape(pres.shapes.LINE, { x:4.85, y:2.07, w:0, h:0.4, line:{ color:C.GREEN, width:2 } });
  s.addText("REST API  /  Sanctum Token Auth", { x:2.2, y:2.42, w:5.6, h:0.3,
    fontSize:10.5, color:C.GREY, italic:true, align:"center", margin:0 });

  // Backend box
  s.addShape(pres.shapes.RECTANGLE, { x:2.5, y:2.72, w:5, h:1.2,
    fill:{ color:C.GREEN }, shadow:makeShadow() });
  s.addText("🔧  Backend — Laravel 12 + PHP 8.3", { x:2.5, y:2.72, w:5, h:0.52,
    fontSize:15, color:C.WHITE, bold:true, align:"center", valign:"middle", margin:0 });
  s.addText([
    { text:"Sanctum Auth  ", options:{ color:"C6F0D8" } },
    { text:"|  Eloquent ORM  ", options:{ color:"C6F0D8" } },
    { text:"|  Stripe Cashier  ", options:{ color:"C6F0D8" } },
    { text:"|  Gmail SMTP", options:{ color:"C6F0D8" } },
  ], { x:2.6, y:3.2, w:4.8, h:0.52, fontSize:11, align:"center", margin:0 });

  // Arrow down
  s.addShape(pres.shapes.LINE, { x:4.85, y:3.95, w:0, h:0.35, line:{ color:C.GREEN, width:2 } });

  // DB box
  s.addShape(pres.shapes.RECTANGLE, { x:3.2, y:4.3, w:3.6, h:0.85,
    fill:{ color:C.DARK }, shadow:makeShadow() });
  s.addText("🗄️  MySQL 8.0 (Docker)", { x:3.2, y:4.3, w:3.6, h:0.85,
    fontSize:13.5, color:C.WHITE, bold:true, align:"center", valign:"middle", margin:0 });

  // AI service (side)
  s.addShape(pres.shapes.RECTANGLE, { x:7.6, y:2.72, w:2.05, h:1.2,
    fill:{ color:"44403C" }, shadow:makeShadow() });
  s.addText("🤖  AI Service", { x:7.6, y:2.72, w:2.05, h:0.52,
    fontSize:12, color:C.WHITE, bold:true, align:"center", valign:"middle", margin:0 });
  s.addText("FastAPI\nGemini 2.5", { x:7.6, y:3.2, w:2.05, h:0.52,
    fontSize:10, color:"D6D3D1", align:"center", margin:0 });
  // connecting line
  s.addShape(pres.shapes.LINE, { x:7.5, y:3.32, w:0.12, h:0, line:{ color:C.GREY, width:1.5, dashType:"dash" } });

  // Docker note at bottom
  s.addShape(pres.shapes.RECTANGLE, { x:0.35, y:5.25, w:9.3, h:0.28,
    fill:{ color:C.LGREY } });
  s.addText("🐳  Toàn bộ hệ thống chạy trên Docker Compose — khởi động bằng 1 lệnh: docker compose -f docker-compose.demo.yml up -d",
    { x:0.45, y:5.25, w:9.1, h:0.28, fontSize:10, color:C.GREY, italic:true, valign:"middle", margin:0 });
}

// ══════════════════════════════════════════════════════════════
// SLIDE 4: Công nghệ sử dụng
// ══════════════════════════════════════════════════════════════
{
  let s = pres.addSlide();
  s.background = { color: C.OFF };

  s.addShape(pres.shapes.RECTANGLE, { x:0, y:0, w:10, h:0.72, fill:{ color:C.GREEN } });
  s.addText("03  CÔNG NGHỆ SỬ DỤNG", { x:0.5, y:0, w:9, h:0.72,
    fontSize:18, color:C.WHITE, bold:true, valign:"middle", margin:0 });

  const techs = [
    { icon:"⚡", name:"Laravel 12",  sub:"PHP 8.3 + Sanctum + Cashier",  col:C.RED },
    { icon:"⚛️", name:"Next.js 15",  sub:"TypeScript, SSR + SSG, 3 apps", col:C.BLUE },
    { icon:"🗄️", name:"MySQL 8.0",   sub:"25+ bảng, Migrations, Seeders", col:"0369A1" },
    { icon:"💳", name:"Stripe",      sub:"Checkout Session, Webhook",      col:"5B21B6" },
    { icon:"📧", name:"Gmail SMTP",  sub:"TLS 587, App Password, Blade",  col:"B45309" },
    { icon:"🤖", name:"Gemini AI",   sub:"RAG + ChromaDB + FastAPI",       col:"065F46" },
  ];

  techs.forEach((t, i) => {
    const row = Math.floor(i / 3);
    const col = i % 3;
    const x = 0.35 + col * 3.1;
    const y = 0.95 + row * 2.3;

    s.addShape(pres.shapes.RECTANGLE, { x, y, w:2.9, h:2.0,
      fill:{ color:C.CARD }, shadow:makeShadow() });
    // top color accent
    s.addShape(pres.shapes.RECTANGLE, { x, y, w:2.9, h:0.55,
      fill:{ color:t.col } });
    s.addText(t.icon + "  " + t.name, { x, y, w:2.9, h:0.55,
      fontSize:13.5, color:C.WHITE, bold:true, align:"center", valign:"middle", margin:0 });
    s.addText(t.sub, { x:x+0.1, y:y+0.62, w:2.7, h:1.3,
      fontSize:12, color:"444444", align:"center", valign:"top", lineSpacingMultiple:1.3, margin:0 });
  });
}

// ══════════════════════════════════════════════════════════════
// SLIDE 5: Cơ sở dữ liệu
// ══════════════════════════════════════════════════════════════
{
  let s = pres.addSlide();
  s.background = { color: C.OFF };

  s.addShape(pres.shapes.RECTANGLE, { x:0, y:0, w:10, h:0.72, fill:{ color:C.GREEN } });
  s.addText("04  CƠ SỞ DỮ LIỆU", { x:0.5, y:0, w:9, h:0.72,
    fontSize:18, color:C.WHITE, bold:true, valign:"middle", margin:0 });

  // Table
  const rows = [
    [{ text:"Bảng", options:{ bold:true, fill:{ color:C.GREEN }, color:C.WHITE } },
     { text:"Cột chính", options:{ bold:true, fill:{ color:C.GREEN }, color:C.WHITE } },
     { text:"Quan hệ / Ghi chú", options:{ bold:true, fill:{ color:C.GREEN }, color:C.WHITE } }],
    ["users","id, name, email, password, role (user/shop_owner/admin)","hasMany: orders, shops"],
    ["shops","id, user_id, name, is_active, description","belongsTo: user; hasMany: products"],
    ["products","id, shop_id, category_id, name, price_per_day, deposit_amount, stock","Giá thuê/ngày + đặt cọc"],
    ["orders","id, user_id, status, total_amount, promo_code, discount_amount","6 trạng thái vòng đời"],
    ["order_items","id, order_id, product_id, quantity, rental_days, unit_price","Chi tiết từng sản phẩm"],
    ["payments","id, order_id, stripe_payment_intent_id, status, amount","Giao dịch Stripe"],
    ["promotions","id, code, type (percent/fixed), value, min_order_amount","Mã giảm giá CAMP50K"],
  ];

  s.addTable(rows, {
    x:0.3, y:0.82, w:9.4, h:4.7,
    fontSize:11.5, fontFace:"Calibri",
    border:{ pt:0.5, color:"C8D8C8" },
    colW:[1.6, 3.8, 3.2],
    rowH: 0.52,
    align:"left",
    fill:{ color:"FAFAFA" },
    autoPage:false,
  });

  // Formula note
  s.addShape(pres.shapes.RECTANGLE, { x:0.3, y:5.22, w:9.4, h:0.3,
    fill:{ color:C.LGREY } });
  s.addText("💰  Tổng đơn = (giá/ngày × số ngày × số lượng) + đặt cọc + bảo hiểm (5%) − giảm giá",
    { x:0.4, y:5.23, w:9.2, h:0.28, fontSize:10.5, color:C.GREEN, bold:true, valign:"middle", margin:0 });
}

// ══════════════════════════════════════════════════════════════
// SLIDE 6: Luồng 1 — Khách hàng
// ══════════════════════════════════════════════════════════════
{
  let s = pres.addSlide();
  s.background = { color: C.OFF };

  s.addShape(pres.shapes.RECTANGLE, { x:0, y:0, w:10, h:0.72, fill:{ color:C.BLUE } });
  s.addText("05  LUỒNG 1: KHÁCH HÀNG THUÊ ĐỒ  (8 phút)", { x:0.5, y:0, w:9, h:0.72,
    fontSize:18, color:C.WHITE, bold:true, valign:"middle", margin:0 });

  const steps = [
    { n:"1", label:"Đăng nhập",       sub:"nguyen.khachhang@\ngmail.com", col:C.GREEN },
    { n:"2", label:"Tìm sản phẩm",    sub:"Lều Naturehike\nCloud Up 2",   col:C.MID },
    { n:"3", label:"Xem chi tiết",    sub:"120K/ngày\nCọc 500K",          col:"0891B2" },
    { n:"4", label:"Thêm giỏ hàng",   sub:"3 ngày thuê",                  col:C.BLUE },
    { n:"5", label:"Mã CAMP50K",      sub:"Giảm 50,000 VND",              col:C.GOLD },
    { n:"6", label:"Thanh toán",       sub:"Stripe\n4242 4242...",          col:"7C3AED" },
    { n:"7", label:"Xác nhận email",  sub:"Gmail SMTP",                   col:"B45309" },
    { n:"8", label:"Theo dõi đơn",    sub:"Trạng thái\npending",          col:C.DARK },
  ];

  steps.forEach((st, i) => {
    const row = Math.floor(i / 4);
    const col = i % 4;
    const x = 0.22 + col * 2.4;
    const y = 0.87 + row * 2.28;

    // Step circle
    s.addShape(pres.shapes.OVAL, { x:x+0.9, y:y, w:0.55, h:0.55,
      fill:{ color:st.col } });
    s.addText(st.n, { x:x+0.9, y:y, w:0.55, h:0.55,
      fontSize:13, color:C.WHITE, bold:true, align:"center", valign:"middle", margin:0 });

    // Card
    s.addShape(pres.shapes.RECTANGLE, { x, y:y+0.58, w:2.2, h:1.52,
      fill:{ color:C.CARD }, shadow:makeShadow() });
    s.addShape(pres.shapes.RECTANGLE, { x, y:y+0.58, w:2.2, h:0.44,
      fill:{ color:st.col } });
    s.addText(st.label, { x, y:y+0.58, w:2.2, h:0.44,
      fontSize:12, color:C.WHITE, bold:true, align:"center", valign:"middle", margin:0 });
    s.addText(st.sub, { x:x+0.05, y:y+1.06, w:2.1, h:1.0,
      fontSize:11, color:"333333", align:"center", lineSpacingMultiple:1.3, margin:0 });

    // Arrow (not after last in row)
    if (col < 3 && i < 7) {
      s.addShape(pres.shapes.LINE, { x:x+2.2, y:y+0.8, w:0.2, h:0,
        line:{ color:C.GREY, width:1.5 } });
    }
  });

  // note
  s.addText("💡  Tài khoản: nguyen.khachhang@gmail.com / password123   |   Mã giảm: CAMP50K",
    { x:0.3, y:5.35, w:9.4, h:0.25, fontSize:10, color:C.GREY, italic:true, align:"center", margin:0 });
}

// ══════════════════════════════════════════════════════════════
// SLIDE 7: Luồng 2 — Shop & Admin
// ══════════════════════════════════════════════════════════════
{
  let s = pres.addSlide();
  s.background = { color: C.OFF };

  s.addShape(pres.shapes.RECTANGLE, { x:0, y:0, w:10, h:0.72, fill:{ color:"7C3AED" } });
  s.addText("06  LUỒNG 2: SHOP & ADMIN QUẢN LÝ  (8 phút)", { x:0.5, y:0, w:9, h:0.72,
    fontSize:18, color:C.WHITE, bold:true, valign:"middle", margin:0 });

  // Shop column
  s.addShape(pres.shapes.RECTANGLE, { x:0.3, y:0.82, w:4.4, h:0.44, fill:{ color:C.GREEN } });
  s.addText("🏪  SHOP — outdoor.saigon@gmail.com / shop123", { x:0.3, y:0.82, w:4.4, h:0.44,
    fontSize:12, color:C.WHITE, bold:true, align:"center", valign:"middle", margin:0 });

  const shopSteps = [
    "Đăng nhập shop dashboard",
    "Xem đơn hàng mới (pending)",
    "Xác nhận đơn → confirmed",
    "Cập nhật: packing → shipping → delivered",
    "Xem thống kê doanh thu",
  ];
  shopSteps.forEach((step, i) => {
    const y = 1.38 + i * 0.72;
    s.addShape(pres.shapes.OVAL, { x:0.45, y:y+0.05, w:0.38, h:0.38, fill:{ color:C.GREEN } });
    s.addText(String(i+1), { x:0.45, y:y+0.05, w:0.38, h:0.38,
      fontSize:11, color:C.WHITE, bold:true, align:"center", valign:"middle", margin:0 });
    s.addText(step, { x:0.9, y:y, w:3.7, h:0.48,
      fontSize:12.5, color:"222222", valign:"middle", margin:0 });
  });

  // Admin column
  s.addShape(pres.shapes.RECTANGLE, { x:5.3, y:0.82, w:4.4, h:0.44, fill:{ color:C.DARK } });
  s.addText("⚙️  ADMIN — admin@camprent.vn / Admin@123456", { x:5.3, y:0.82, w:4.4, h:0.44,
    fontSize:12, color:C.WHITE, bold:true, align:"center", valign:"middle", margin:0 });

  const adminSteps = [
    "Đăng nhập admin dashboard",
    "Xem tổng quan hệ thống (stats)",
    "Quản lý người dùng / shop",
    "Quản lý khuyến mãi CAMP50K",
    "Báo cáo doanh thu tổng hợp",
  ];
  adminSteps.forEach((step, i) => {
    const y = 1.38 + i * 0.72;
    s.addShape(pres.shapes.OVAL, { x:5.45, y:y+0.05, w:0.38, h:0.38, fill:{ color:C.DARK } });
    s.addText(String(i+1), { x:5.45, y:y+0.05, w:0.38, h:0.38,
      fontSize:11, color:C.WHITE, bold:true, align:"center", valign:"middle", margin:0 });
    s.addText(step, { x:5.9, y:y, w:3.7, h:0.48,
      fontSize:12.5, color:"222222", valign:"middle", margin:0 });
  });

  // divider
  s.addShape(pres.shapes.LINE, { x:4.95, y:0.82, w:0, h:4.2,
    line:{ color:"D0D0D0", width:1, dashType:"dash" } });

  // note
  s.addText("📌  6 trạng thái đơn hàng: pending → confirmed → packing → shipping → delivered → completed",
    { x:0.3, y:5.3, w:9.4, h:0.28, fontSize:10.5, color:C.GREEN, italic:true, align:"center", margin:0 });
}

// ══════════════════════════════════════════════════════════════
// SLIDE 8: Tính năng nổi bật
// ══════════════════════════════════════════════════════════════
{
  let s = pres.addSlide();
  s.background = { color: C.OFF };

  s.addShape(pres.shapes.RECTANGLE, { x:0, y:0, w:10, h:0.72, fill:{ color:C.GREEN } });
  s.addText("07  TÍNH NĂNG NỔI BẬT", { x:0.5, y:0, w:9, h:0.72,
    fontSize:18, color:C.WHITE, bold:true, valign:"middle", margin:0 });

  const features = [
    { icon:"🔐", title:"Xác Thực Toàn Diện",   body:"Sanctum token 24h, 3 roles phân quyền, reset password qua email thực", col:"0891B2" },
    { icon:"🛒", title:"Trải Nghiệm Thuê Đồ",    body:"Chọn ngày, tính phí tự động, mã giảm giá, xem lịch sử đơn hàng", col:C.GREEN },
    { icon:"💳", title:"Thanh Toán Stripe",      body:"Checkout Session, card test 4242, webhook xác nhận real-time", col:"5B21B6" },
    { icon:"📧", title:"Email Thực (SMTP)",       body:"Gmail TLS 587, giao diện email đẹp, reset password token 1 giờ", col:"B45309" },
    { icon:"📊", title:"Dashboard Đầy Đủ",       body:"Shop: quản lý sản phẩm, đơn hàng. Admin: doanh thu, user, promo", col:C.DARK },
    { icon:"🤖", title:"AI Chatbot",             body:"RAG với ChromaDB, Google Gemini 2.5 Flash, tư vấn sản phẩm", col:"065F46" },
  ];

  features.forEach((f, i) => {
    const row = Math.floor(i / 3);
    const col = i % 3;
    const x = 0.3 + col * 3.15;
    const y = 0.9 + row * 2.3;

    s.addShape(pres.shapes.RECTANGLE, { x, y, w:2.9, h:2.0,
      fill:{ color:C.CARD }, shadow:makeShadow() });
    s.addShape(pres.shapes.RECTANGLE, { x, y, w:0.08, h:2.0,
      fill:{ color:f.col } });

    s.addText(f.icon + "  " + f.title, { x:x+0.18, y:y+0.1, w:2.6, h:0.52,
      fontSize:12.5, color:"111111", bold:true, margin:0 });
    s.addShape(pres.shapes.LINE, { x:x+0.18, y:y+0.65, w:2.5, h:0,
      line:{ color:"DDDDDD", width:0.5 } });
    s.addText(f.body, { x:x+0.18, y:y+0.72, w:2.6, h:1.2,
      fontSize:11.5, color:"444444", lineSpacingMultiple:1.3, margin:0 });
  });
}

// ══════════════════════════════════════════════════════════════
// SLIDE 9: Kết quả đạt được
// ══════════════════════════════════════════════════════════════
{
  let s = pres.addSlide();
  s.background = { color: C.OFF };

  s.addShape(pres.shapes.RECTANGLE, { x:0, y:0, w:10, h:0.72, fill:{ color:C.GREEN } });
  s.addText("08  KẾT QUẢ ĐẠT ĐƯỢC", { x:0.5, y:0, w:9, h:0.72,
    fontSize:18, color:C.WHITE, bold:true, valign:"middle", margin:0 });

  // Stats row
  const stats = [
    { n:"27",  label:"Sản phẩm\ndemo" },
    { n:"8",   label:"Đơn hàng\nmẫu" },
    { n:"5",   label:"Docker\nservices" },
    { n:"25+", label:"Bảng\ncơ sở dữ liệu" },
    { n:"3",   label:"Giao diện\nNext.js" },
  ];
  stats.forEach((st, i) => {
    const x = 0.3 + i * 1.88;
    s.addShape(pres.shapes.RECTANGLE, { x, y:0.85, w:1.68, h:1.3,
      fill:{ color:C.GREEN }, shadow:makeShadow() });
    s.addText(st.n, { x, y:0.85, w:1.68, h:0.72,
      fontSize:36, color:C.WHITE, bold:true, align:"center", valign:"middle", fontFace:"Georgia", margin:0 });
    s.addText(st.label, { x, y:1.57, w:1.68, h:0.58,
      fontSize:10.5, color:"C6F0D8", align:"center", lineSpacingMultiple:1.2, margin:0 });
  });

  // Checklist
  const checks = [
    { ok:true,  text:"Toàn bộ hệ thống chạy bằng 1 lệnh Docker" },
    { ok:true,  text:"Luồng thuê đồ hoàn chỉnh: tìm kiếm → giỏ hàng → Stripe → xác nhận" },
    { ok:true,  text:"Email reset mật khẩu gửi thực qua Gmail SMTP (TLS 587)" },
    { ok:true,  text:"Shop dashboard: xác nhận & cập nhật 6 trạng thái đơn hàng" },
    { ok:true,  text:"Admin: quản lý users, khuyến mãi CAMP50K, báo cáo doanh thu" },
    { ok:true,  text:"Mã giảm giá CAMP50K: giảm 50,000 VND, đơn tối thiểu 500,000 VND" },
    { ok:false, text:"AI Chatbot: hoạt động khi có Google Gemini API key" },
  ];

  checks.forEach((c, i) => {
    const y = 2.3 + i * 0.44;
    s.addShape(pres.shapes.OVAL, { x:0.35, y:y+0.05, w:0.3, h:0.3,
      fill:{ color: c.ok ? C.GREEN : C.GOLD } });
    s.addText(c.ok ? "✓" : "!", { x:0.35, y:y+0.05, w:0.3, h:0.3,
      fontSize:10, color:C.WHITE, bold:true, align:"center", valign:"middle", margin:0 });
    s.addText(c.text, { x:0.8, y:y, w:8.9, h:0.42,
      fontSize:12.5, color: c.ok ? "1A3A2A" : "78350F", valign:"middle", margin:0 });
  });
}

// ══════════════════════════════════════════════════════════════
// SLIDE 10: Kết luận & Cảm ơn (Dark)
// ══════════════════════════════════════════════════════════════
{
  let s = pres.addSlide();
  s.background = { color: C.DARK };

  // decorative
  s.addShape(pres.shapes.OVAL, { x:-0.5, y:3.5, w:3, h:3,   fill:{ color:C.GREEN, transparency:88 } });
  s.addShape(pres.shapes.OVAL, { x: 7.8, y:-0.5, w:2.5, h:2.5, fill:{ color:C.LIGHT, transparency:90 } });
  s.addShape(pres.shapes.RECTANGLE, { x:0, y:0, w:0.45, h:5.625, fill:{ color:C.GREEN } });

  s.addText("Kết Luận & Hướng Phát Triển", { x:0.75, y:0.5, w:8.5, h:0.7,
    fontSize:26, color:C.WHITE, bold:true, fontFace:"Georgia", margin:0 });

  s.addShape(pres.shapes.LINE, { x:0.75, y:1.22, w:7, h:0,
    line:{ color:C.GREEN, width:3 } });

  s.addText("Đã hoàn thành:", { x:0.75, y:1.38, w:8, h:0.38,
    fontSize:14, color:C.LIGHT, bold:true, margin:0 });
  s.addText([
    { text:"Nền tảng C2C hoàn chỉnh — cho thuê, thanh toán, quản lý đơn hàng, admin", options:{ bullet:true, breakLine:true, color:C.WHITE } },
    { text:"Kiến trúc microservices với Docker, dễ mở rộng & triển khai", options:{ bullet:true, breakLine:true, color:C.WHITE } },
    { text:"Tích hợp Stripe, Gmail SMTP thực, AI chatbot (Gemini)", options:{ bullet:true, color:C.WHITE } },
  ], { x:0.75, y:1.78, w:8.5, h:1.2, fontSize:13, paraSpaceAfter:8, margin:0 });

  s.addText("Hướng phát triển tiếp theo:", { x:0.75, y:3.08, w:8, h:0.38,
    fontSize:14, color:C.LIGHT, bold:true, margin:0 });
  s.addText([
    { text:"Mobile app (React Native) cho iOS/Android", options:{ bullet:true, breakLine:true, color:"C6F0D8" } },
    { text:"Đánh giá & rating shop sau khi trả đồ", options:{ bullet:true, breakLine:true, color:"C6F0D8" } },
    { text:"Hệ thống bảo hiểm thiết bị & xử lý tranh chấp", options:{ bullet:true, color:"C6F0D8" } },
  ], { x:0.75, y:3.48, w:8.5, h:1.1, fontSize:13, paraSpaceAfter:8, margin:0 });

  // Thank you
  s.addShape(pres.shapes.RECTANGLE, { x:0, y:4.8, w:10, h:0.825, fill:{ color:C.GREEN, transparency:15 } });
  s.addText("Cảm ơn thầy/cô đã lắng nghe!  🏕️  Xin mời thầy/cô đặt câu hỏi.", {
    x:0.5, y:4.82, w:9, h:0.55,
    fontSize:15, color:C.WHITE, bold:true, align:"center", valign:"middle", fontFace:"Georgia", margin:0
  });
  s.addText("Nguyễn Minh Thời – 24521720  |  IS207.Q22  |  nminhthoi53@gmail.com", {
    x:0.5, y:5.25, w:9, h:0.3,
    fontSize:10, color:C.LIGHT, italic:true, align:"center", margin:0
  });
}

// ── Write ─────────────────────────────────────────────────────
pres.writeFile({ fileName: OUT }).then(() => {
  console.log("OK: " + OUT);
}).catch(e => { console.error("ERR:", e); process.exit(1); });
