<!DOCTYPE html>
<html lang="vi">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Đặt lại mật khẩu - CampRent</title>
</head>
<body style="margin:0;padding:0;background-color:#f4f6f8;font-family:'Segoe UI',Arial,sans-serif;">
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f6f8;padding:40px 20px;">
        <tr>
            <td align="center">
                <table width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;">

                    {{-- Header --}}
                    <tr>
                        <td align="center" style="padding-bottom:24px;">
                            <div style="background:#16a34a;border-radius:12px;display:inline-block;padding:12px 24px;">
                                <span style="color:white;font-size:22px;font-weight:700;letter-spacing:1px;">⛺ CampRent</span>
                            </div>
                        </td>
                    </tr>

                    {{-- Card --}}
                    <tr>
                        <td style="background:#ffffff;border-radius:16px;padding:40px 36px;box-shadow:0 2px 12px rgba(0,0,0,0.08);">

                            <h2 style="margin:0 0 8px;font-size:22px;color:#111827;font-weight:700;">
                                Đặt lại mật khẩu
                            </h2>
                            <p style="margin:0 0 24px;color:#6b7280;font-size:15px;">
                                Xin chào <strong style="color:#111827;">{{ $user->name }}</strong>,
                            </p>

                            <p style="margin:0 0 28px;color:#374151;font-size:15px;line-height:1.6;">
                                Chúng tôi nhận được yêu cầu đặt lại mật khẩu cho tài khoản liên kết với địa chỉ email này.
                                Nhấn nút bên dưới để tạo mật khẩu mới.
                            </p>

                            {{-- CTA Button --}}
                            <table width="100%" cellpadding="0" cellspacing="0">
                                <tr>
                                    <td align="center" style="padding-bottom:28px;">
                                        <a href="{!! $url !!}"
                                           style="display:inline-block;background:#16a34a;color:#ffffff;text-decoration:none;
                                                  font-size:15px;font-weight:600;padding:14px 36px;border-radius:8px;
                                                  letter-spacing:0.3px;">
                                            Đặt lại mật khẩu →
                                        </a>
                                    </td>
                                </tr>
                            </table>

                            {{-- Warning --}}
                            <div style="background:#fef3c7;border-left:4px solid #f59e0b;border-radius:4px;padding:12px 16px;margin-bottom:24px;">
                                <p style="margin:0;color:#92400e;font-size:13px;">
                                    ⏱ Liên kết này sẽ <strong>hết hạn sau 60 phút</strong>.
                                    Nếu bạn không yêu cầu đặt lại mật khẩu, hãy bỏ qua email này.
                                </p>
                            </div>

                            {{-- Fallback URL --}}
                            <p style="margin:0 0 4px;color:#9ca3af;font-size:12px;">
                                Nếu nút không hoạt động, sao chép link sau vào trình duyệt:
                            </p>
                            <p style="margin:0;word-break:break-all;">
                                <a href="{!! $url !!}" style="color:#16a34a;font-size:12px;">{!! $url !!}</a>
                            </p>

                        </td>
                    </tr>

                    {{-- Footer --}}
                    <tr>
                        <td align="center" style="padding-top:24px;">
                            <p style="margin:0;color:#9ca3af;font-size:12px;line-height:1.6;">
                                Email này được gửi tự động từ <strong>CampRent</strong> — Nền tảng thuê đồ cắm trại<br>
                                © 2026 CampRent. IS207 — UIT ĐHQG HCM
                            </p>
                        </td>
                    </tr>

                </table>
            </td>
        </tr>
    </table>
</body>
</html>
