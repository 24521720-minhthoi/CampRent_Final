# =============================================================
# CampRent - Script khởi động demo (Windows PowerShell)
# Cách dùng: Chuột phải → "Run with PowerShell"
#            hoặc: .\start-demo.ps1
# =============================================================

$ErrorActionPreference = "Stop"
$ProjectDir = $PSScriptRoot

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "   CampRent - Khoi dong demo server" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan

# Load .env file nếu có
$EnvFile = Join-Path $ProjectDir ".env"
if (Test-Path $EnvFile) {
    Write-Host "[OK] Doc file .env..." -ForegroundColor Green
    Get-Content $EnvFile | ForEach-Object {
        if ($_ -match "^\s*([^#][^=]+)=(.*)$") {
            $key = $matches[1].Trim()
            $value = $matches[2].Trim()
            [System.Environment]::SetEnvironmentVariable($key, $value, "Process")
        }
    }
} else {
    Write-Host "[!] Khong tim thay file .env" -ForegroundColor Yellow
    Write-Host "    Chay lenh nay truoc: Copy-Item .env.demo .env" -ForegroundColor Yellow
    Write-Host "    Sau do dien Stripe/Gmail keys vao file .env" -ForegroundColor Yellow
}

# Kiểm tra Docker đang chạy
try {
    $null = docker info 2>&1
    Write-Host "[OK] Docker dang chay" -ForegroundColor Green
} catch {
    Write-Host "[LOI] Docker Desktop chua chay! Mo Docker Desktop truoc." -ForegroundColor Red
    Read-Host "Nhan Enter de thoat"
    exit 1
}

# Kiểm tra port có bị chiếm không
$ports = @(3000, 3001, 3002, 8000, 3306)
foreach ($port in $ports) {
    $conn = Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue
    if ($conn) {
        Write-Host "[!] Port $port dang bi chiem boi tien trinh khac" -ForegroundColor Yellow
    }
}

# Dừng containers cũ nếu đang chạy
Write-Host "`n[...] Dung containers cu..." -ForegroundColor Yellow
docker compose -f "$ProjectDir\docker-compose.demo.yml" down | Out-Null

# Build và start
Write-Host "[...] Build va khoi dong tat ca services..." -ForegroundColor Yellow
Write-Host "     (Lan dau co the mat 5-10 phut de download images)" -ForegroundColor Gray
docker compose -f "$ProjectDir\docker-compose.demo.yml" up -d --build

if ($LASTEXITCODE -ne 0) {
    Write-Host "[LOI] docker-compose that bai!" -ForegroundColor Red
    Write-Host "Xem log loi: docker compose -f docker-compose.demo.yml logs" -ForegroundColor Yellow
    Read-Host "Nhan Enter de thoat"
    exit 1
}

# Đợi backend sẵn sàng
Write-Host "`n[...] Dang cho backend khoi dong (migrate + seed co the mat 1-2 phut)..." -ForegroundColor Yellow
$maxWait = 120
$waited = 0
do {
    Start-Sleep -Seconds 3
    $waited += 3
    try {
        $resp = Invoke-WebRequest -Uri "http://localhost:8000/api/categories" -TimeoutSec 3 -UseBasicParsing 2>&1
        if ($resp.StatusCode -eq 200) { break }
    } catch {}
    Write-Host "   Dang cho... ($waited/$maxWait giay)" -ForegroundColor Gray
} while ($waited -lt $maxWait)

if ($waited -ge $maxWait) {
    Write-Host "[!] Backend chua phan hoi sau $maxWait giay" -ForegroundColor Yellow
    Write-Host "   Kiem tra log: docker compose -f docker-compose.demo.yml logs backend" -ForegroundColor Yellow
} else {
    Write-Host "[OK] Backend san sang!" -ForegroundColor Green
}

Write-Host "`n========================================" -ForegroundColor Green
Write-Host "   CAMPRENT DANG CHAY!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host "  Khach hang  : http://localhost:3000" -ForegroundColor White
Write-Host "  Nguoi ban   : http://localhost:3001" -ForegroundColor White
Write-Host "  Admin       : http://localhost:3002" -ForegroundColor White
Write-Host "  API Backend : http://localhost:8000" -ForegroundColor White
Write-Host ""
Write-Host "  Tai khoan demo:" -ForegroundColor Cyan
Write-Host "  Admin    : admin@camprent.vn / admin123" -ForegroundColor White
Write-Host "  Khach    : customer@camprent.vn / customer123" -ForegroundColor White
Write-Host "  Nguoi ban: outdoor.saigon@camprent.vn / shop123" -ForegroundColor White
Write-Host ""
Write-Host "  De dung: docker compose -f docker-compose.demo.yml down" -ForegroundColor Gray
Write-Host "========================================" -ForegroundColor Green

# Mở browser tự động
Start-Process "http://localhost:3000"
