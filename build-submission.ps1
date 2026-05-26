# =============================================================
# CampRent - Script đóng gói nộp bài
# Tạo file: 24521720_Nguyễn Minh Thời_CampRent.zip
# Cách chạy: .\build-submission.ps1
# =============================================================

$MSSV       = "24521720"
$HO_TEN     = "Nguyen Minh Thoi"  # ASCII để tránh lỗi zip
$PROJECT    = "CampRent"
$ZIP_NAME   = "${MSSV}_NguyenMinhThoi_${PROJECT}.zip"
$ROOT       = $PSScriptRoot
$OUT_ZIP    = Join-Path $ROOT $ZIP_NAME

Write-Host ""
Write-Host "=============================================" -ForegroundColor Cyan
Write-Host "   CampRent - Dong goi nop bai" -ForegroundColor Cyan
Write-Host "   File: $ZIP_NAME" -ForegroundColor Cyan
Write-Host "=============================================" -ForegroundColor Cyan
Write-Host ""

# ── Xóa file zip cũ nếu có ──
if (Test-Path $OUT_ZIP) {
    Remove-Item $OUT_ZIP -Force
    Write-Host "[i] Da xoa file zip cu" -ForegroundColor Gray
}

# ── Backup database trước ──
Write-Host ">> Backup database..." -ForegroundColor Yellow
$containerState = docker inspect --format '{{.State.Status}}' camprent-mysql 2>$null
if ($containerState -eq "running") {
    $sqlOut = Join-Path $ROOT "_db_handoff\camprent_mysql_backup_$(Get-Date -Format 'yyyyMMdd_HHmm').sql"
    docker exec camprent-mysql mysqldump -u camprent_user -pcamprent_password camprent_db > $sqlOut 2>$null
    if (Test-Path $sqlOut) {
        Write-Host "  [OK] DB backup: $sqlOut" -ForegroundColor Green
    } else {
        Write-Host "  [?] MySQL container dang chay nhung backup that bai, dung file cu" -ForegroundColor Yellow
    }
} else {
    Write-Host "  [i] MySQL container chua chay, dung file backup cu (_db_handoff/camprent_mysql_full.sql)" -ForegroundColor Gray
}

Write-Host ""
Write-Host ">> Tao goi ZIP..." -ForegroundColor Yellow

# ── Danh sách file/folder cần nộp ──
# Loại trừ: node_modules, vendor, .git, __pycache__, build cache, logs
$INCLUDES = @(
    "backend",
    "end-user",
    "shop",
    "admin",
    "ai-service",
    "_db_handoff",
    "docs",
    "docker-compose.demo.yml",
    "start-demo.ps1",
    "prep-demo.ps1",
    "test-email.ps1",
    "DEMO_SCRIPT.md",
    "README.md"
)

$EXCLUDES = @(
    "*/node_modules/*",
    "*/.next/*",
    "*/vendor/*",
    "*/__pycache__/*",
    "*/.git/*",
    "*/.nuxt/*",
    "*/dist/*",
    "*/*.log",
    "*/*.tmp",
    "*/.env.local",
    "*/chroma_data/*"
)

# Tạo temp folder
$TMP_DIR = Join-Path $env:TEMP "camprent_submission_$(Get-Date -Format 'yyyyMMddHHmmss')"
New-Item -ItemType Directory -Force $TMP_DIR | Out-Null
$PKG_DIR = Join-Path $TMP_DIR "${MSSV}_NguyenMinhThoi_${PROJECT}"
New-Item -ItemType Directory -Force $PKG_DIR | Out-Null

$totalSize = 0
$fileCount = 0

foreach ($item in $INCLUDES) {
    $src = Join-Path $ROOT $item
    if (-not (Test-Path $src)) {
        Write-Host "  [!] Khong tim thay: $item" -ForegroundColor Yellow
        continue
    }

    $dst = Join-Path $PKG_DIR $item
    if (Test-Path -PathType Container $src) {
        # Copy folder, bỏ qua các thư mục nặng
        $parentDst = Split-Path $dst -Parent
        if (-not (Test-Path $parentDst)) { New-Item -ItemType Directory -Force $parentDst | Out-Null }

        # Dùng robocopy để copy và exclude
        $excludeDirs = "node_modules .next vendor __pycache__ .git dist chroma_data .nuxt"
        $excludeFiles = "*.log *.tmp"
        robocopy $src $dst /E /XD $excludeDirs /XF $excludeFiles /NP /NJH /NJS /NFL /NDL 2>$null | Out-Null
        Write-Host "  [OK] $item\" -ForegroundColor Green
    } else {
        # Copy file
        $parentDst = Split-Path $dst -Parent
        if (-not (Test-Path $parentDst)) { New-Item -ItemType Directory -Force $parentDst | Out-Null }
        Copy-Item $src $dst -Force
        $size = (Get-Item $src).Length
        $totalSize += $size
        $fileCount++
        Write-Host "  [OK] $item" -ForegroundColor Green
    }
}

# Copy .env.demo (KHÔNG copy .env thực để bảo vệ credentials)
$envDemo = Join-Path $ROOT ".env.demo"
if (Test-Path $envDemo) {
    Copy-Item $envDemo (Join-Path $PKG_DIR ".env.demo") -Force
    Write-Host "  [OK] .env.demo (template, khong co credentials)" -ForegroundColor Green
}

# Tạo README_SUBMISSION.txt
$readme = @"
CampRent - Đồ Án IS207.Q22 - UIT
Phát Triển Ứng Dụng Web
==================================

Sinh viên: Nguyễn Minh Thời
MSSV: 24521720
Email: nminhthoi53@gmail.com
Ngày nộp: $(Get-Date -Format 'dd/MM/yyyy')

HƯỚNG DẪN CHẠY:
1. Cài Docker Desktop và khởi động
2. Copy file .env.demo thành .env và điền API keys
3. Chạy: docker compose -f docker-compose.demo.yml up -d
4. Truy cập:
   - End-user: http://localhost:3000
   - Shop:     http://localhost:3001
   - Admin:    http://localhost:3002

TÀI KHOẢN DEMO:
- Admin:  admin@camprent.vn / Admin@123456
- Shop:   outdoor.saigon@gmail.com / shop123
- User:   nguyen.khachhang@gmail.com / password123

DB BACKUP: _db_handoff/camprent_mysql_full.sql

TÀI LIỆU:
- docs/PhieuTomTat_CampRent.docx
- docs/TaiLieuKyThuat_CampRent.docx
- docs/BaoCao_CampRent_24521720.pptx
"@
$readme | Out-File -FilePath (Join-Path $PKG_DIR "README_SUBMISSION.txt") -Encoding utf8

Write-Host ""
Write-Host ">> Nen ZIP..." -ForegroundColor Yellow

# Compress
Compress-Archive -Path $PKG_DIR -DestinationPath $OUT_ZIP -Force
$zipSize = [math]::Round((Get-Item $OUT_ZIP).Length / 1MB, 1)

# Cleanup temp
Remove-Item $TMP_DIR -Recurse -Force

Write-Host ""
Write-Host "=============================================" -ForegroundColor Green
Write-Host "   HOAN THANH!" -ForegroundColor Green
Write-Host "=============================================" -ForegroundColor Green
Write-Host ""
Write-Host "  File ZIP  : $OUT_ZIP" -ForegroundColor White
Write-Host "  Kich thuoc: ${zipSize} MB" -ForegroundColor White
Write-Host ""
Write-Host "Noi dung goi nop:" -ForegroundColor Yellow
Write-Host "  backend\         - Laravel 12 API" -ForegroundColor Gray
Write-Host "  end-user\        - Next.js khach hang (port 3000)" -ForegroundColor Gray
Write-Host "  shop\            - Next.js shop (port 3001)" -ForegroundColor Gray
Write-Host "  admin\           - Next.js admin (port 3002)" -ForegroundColor Gray
Write-Host "  ai-service\      - Python FastAPI + Gemini chatbot" -ForegroundColor Gray
Write-Host "  _db_handoff\     - SQL backup files" -ForegroundColor Gray
Write-Host "  docs\            - Phieu tom tat + TLKT + PowerPoint" -ForegroundColor Gray
Write-Host "  docker-compose.demo.yml" -ForegroundColor Gray
Write-Host "  DEMO_SCRIPT.md   - Script huong dan demo" -ForegroundColor Gray
Write-Host ""
Write-Host "San sang nop bai! Deadline: 14/06/2026" -ForegroundColor Cyan
Write-Host ""
