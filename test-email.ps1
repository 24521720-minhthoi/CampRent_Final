# =============================================================
# CampRent - Test gửi email
# Dùng sau khi đã cấu hình MAIL_* trong file .env
# Cách chạy: .\test-email.ps1
# =============================================================

param(
    [string]$To = ""
)

if (-not $To) {
    $To = Read-Host "Nhap email nhan thu nghiem (Gmail cua ban)"
}

Write-Host "`nDang gui email test den $To ..." -ForegroundColor Yellow

$result = docker exec camprent-backend php artisan tinker --execute="
use Illuminate\Support\Facades\Mail;
use App\Mail\ResetPasswordMail;
use App\Models\User;
try {
    \$user = User::first();
    \$user->email = '$To';
    \$user->name = 'Test User';
    Mail::to('$To')->send(new ResetPasswordMail(\$user, 'test-token-123'));
    echo 'EMAIL_SENT_OK';
} catch (\Exception \$e) {
    echo 'EMAIL_ERROR: ' . \$e->getMessage();
}
" 2>&1

if ($result -match "EMAIL_SENT_OK") {
    Write-Host "[OK] Email gui thanh cong! Kiem tra hop thu: $To" -ForegroundColor Green
    Write-Host "     (Kiem tra ca folder Spam neu khong thay)" -ForegroundColor Gray
} elseif ($result -match "EMAIL_ERROR: (.+)") {
    Write-Host "[LOI] $($matches[1])" -ForegroundColor Red
    Write-Host "`nCac nguyen nhan pho bien:" -ForegroundColor Yellow
    Write-Host "  1. MAIL_PASSWORD sai (phai la App Password 16 chu, khong phai mat khau Gmail)" -ForegroundColor White
    Write-Host "  2. Chua bat 2-Step Verification tren Gmail" -ForegroundColor White
    Write-Host "  3. Chua recreate container sau khi sua .env" -ForegroundColor White
    Write-Host "`n  Chay lenh nay de ap dung .env moi:" -ForegroundColor Yellow
    Write-Host "  docker compose -f docker-compose.demo.yml up -d --force-recreate backend" -ForegroundColor Cyan
} else {
    Write-Host "[?] Ket qua khong ro rang:" -ForegroundColor Yellow
    Write-Host $result
}
