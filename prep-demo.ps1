# =============================================================
# CampRent - Warm-up script trước khi demo
# Mục đích: Kích hoạt Next.js compile tất cả trang quan trọng
#           để tránh lag trong lúc demo với thầy/cô
# Cách chạy: .\prep-demo.ps1
# =============================================================

param(
    [switch]$Quick  # Chỉ warm-up các trang quan trọng nhất
)

$HOST_ENDUSER  = "http://localhost:3000"
$HOST_SHOP     = "http://localhost:3001"
$HOST_ADMIN    = "http://localhost:3002"
$HOST_BACKEND  = "http://localhost:8000"

$OK    = "[OK]  "
$FAIL  = "[LOI] "
$INFO  = "[...] "

function Test-Url {
    param([string]$Url, [string]$Label)
    try {
        $response = Invoke-WebRequest -Uri $Url -UseBasicParsing -TimeoutSec 30 -ErrorAction Stop
        if ($response.StatusCode -ge 200 -and $response.StatusCode -lt 400) {
            Write-Host "  $OK $Label" -ForegroundColor Green
            return $true
        } else {
            Write-Host "  $FAIL $Label (HTTP $($response.StatusCode))" -ForegroundColor Red
            return $false
        }
    } catch {
        Write-Host "  $FAIL $Label - $_" -ForegroundColor Red
        return $false
    }
}

Write-Host ""
Write-Host "=============================================" -ForegroundColor Cyan
Write-Host "   CampRent - Warm-up truoc khi demo" -ForegroundColor Cyan
Write-Host "=============================================" -ForegroundColor Cyan
Write-Host ""

# ── 1. Kiểm tra Docker services ─────────────────────────────
Write-Host ">> Kiem tra Docker containers..." -ForegroundColor Yellow
$containers = @("camprent-backend", "camprent-mysql", "camprent-end-user", "camprent-shop", "camprent-admin")
$allUp = $true
foreach ($c in $containers) {
    $state = docker inspect --format '{{.State.Status}}' $c 2>$null
    if ($state -eq "running") {
        Write-Host "  $OK $c" -ForegroundColor Green
    } else {
        Write-Host "  $FAIL $c (state: $state)" -ForegroundColor Red
        $allUp = $false
    }
}

if (-not $allUp) {
    Write-Host ""
    Write-Host "[!] Co container chua chay. Khoi dong bang lenh:" -ForegroundColor Red
    Write-Host "    docker compose -f docker-compose.demo.yml up -d" -ForegroundColor Cyan
    Write-Host ""
    $continue = Read-Host "Tiep tuc warm-up khong? (y/N)"
    if ($continue -ne "y" -and $continue -ne "Y") { exit 1 }
}

Write-Host ""

# ── 2. Kiểm tra Backend API ──────────────────────────────────
Write-Host ">> Kiem tra Backend API..." -ForegroundColor Yellow
Test-Url "$HOST_BACKEND/api/categories" "GET /api/categories"
Test-Url "$HOST_BACKEND/api/products" "GET /api/products"
Write-Host ""

# ── 3. Warm-up End-user (Luong 1) ───────────────────────────
Write-Host ">> Warm-up END-USER (localhost:3000)..." -ForegroundColor Yellow
$endUserPages = @(
    @{ Url = "$HOST_ENDUSER"; Label = "Trang chu (Homepage)" },
    @{ Url = "$HOST_ENDUSER/login"; Label = "Dang nhap" },
    @{ Url = "$HOST_ENDUSER/register"; Label = "Dang ky" },
    @{ Url = "$HOST_ENDUSER/products"; Label = "Danh sach san pham" },
    @{ Url = "$HOST_ENDUSER/products?category=1"; Label = "Loc san pham theo danh muc" },
    @{ Url = "$HOST_ENDUSER/cart"; Label = "Gio hang" },
    @{ Url = "$HOST_ENDUSER/profile"; Label = "Ho so nguoi dung" }
)

if (-not $Quick) {
    $endUserPages += @(
        @{ Url = "$HOST_ENDUSER/orders"; Label = "Don hang cua toi" },
        @{ Url = "$HOST_ENDUSER/wishlist"; Label = "Danh sach yeu thich" },
        @{ Url = "$HOST_ENDUSER/forgot-password"; Label = "Quen mat khau" }
    )
}

foreach ($page in $endUserPages) {
    Test-Url $page.Url $page.Label
    Start-Sleep -Milliseconds 300  # Cho Next.js thoi gian compile
}
Write-Host ""

# ── 4. Warm-up Shop Dashboard (Luong 2) ─────────────────────
Write-Host ">> Warm-up SHOP DASHBOARD (localhost:3001)..." -ForegroundColor Yellow
$shopPages = @(
    @{ Url = "$HOST_SHOP"; Label = "Trang chu shop" },
    @{ Url = "$HOST_SHOP/login"; Label = "Dang nhap shop" },
    @{ Url = "$HOST_SHOP/dashboard"; Label = "Dashboard shop" },
    @{ Url = "$HOST_SHOP/orders"; Label = "Quan ly don hang shop" },
    @{ Url = "$HOST_SHOP/products"; Label = "Quan ly san pham shop" }
)

if (-not $Quick) {
    $shopPages += @(
        @{ Url = "$HOST_SHOP/products/create"; Label = "Them san pham moi" },
        @{ Url = "$HOST_SHOP/revenue"; Label = "Bao cao doanh thu" }
    )
}

foreach ($page in $shopPages) {
    Test-Url $page.Url $page.Label
    Start-Sleep -Milliseconds 300
}
Write-Host ""

# ── 5. Warm-up Admin (Luong 2) ───────────────────────────────
Write-Host ">> Warm-up ADMIN (localhost:3002)..." -ForegroundColor Yellow
$adminPages = @(
    @{ Url = "$HOST_ADMIN"; Label = "Trang chu admin" },
    @{ Url = "$HOST_ADMIN/login"; Label = "Dang nhap admin" },
    @{ Url = "$HOST_ADMIN/dashboard"; Label = "Dashboard admin" },
    @{ Url = "$HOST_ADMIN/users"; Label = "Quan ly nguoi dung" },
    @{ Url = "$HOST_ADMIN/orders"; Label = "Quan ly don hang admin" }
)

if (-not $Quick) {
    $adminPages += @(
        @{ Url = "$HOST_ADMIN/products"; Label = "Quan ly san pham admin" },
        @{ Url = "$HOST_ADMIN/promotions"; Label = "Quan ly khuyen mai" },
        @{ Url = "$HOST_ADMIN/revenue"; Label = "Bao cao doanh thu" }
    )
}

foreach ($page in $adminPages) {
    Test-Url $page.Url $page.Label
    Start-Sleep -Milliseconds 300
}
Write-Host ""

# ── 6. Warm-up product detail pages ─────────────────────────
if (-not $Quick) {
    Write-Host ">> Warm-up trang chi tiet san pham..." -ForegroundColor Yellow
    # Lấy danh sách product IDs từ API
    try {
        $products = Invoke-RestMethod -Uri "$HOST_BACKEND/api/products?per_page=5" -TimeoutSec 15
        if ($products.data -and $products.data.Count -gt 0) {
            foreach ($p in $products.data | Select-Object -First 3) {
                Test-Url "$HOST_ENDUSER/products/$($p.id)" "San pham: $($p.name)"
                Start-Sleep -Milliseconds 400
            }
        }
    } catch {
        Write-Host "  [?] Khong the lay danh sach san pham tu API" -ForegroundColor Yellow
    }
    Write-Host ""
}

# ── 7. Kết quả tổng hợp ─────────────────────────────────────
Write-Host "=============================================" -ForegroundColor Cyan
Write-Host "   Warm-up hoan thanh!" -ForegroundColor Green
Write-Host "=============================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Cac URL se dung trong demo:" -ForegroundColor Yellow
Write-Host "  [Luong 1 - Khach hang]"
Write-Host "    End-user : $HOST_ENDUSER" -ForegroundColor White
Write-Host ""
Write-Host "  [Luong 2 - Shop / Admin]"
Write-Host "    Shop     : $HOST_SHOP" -ForegroundColor White
Write-Host "    Admin    : $HOST_ADMIN" -ForegroundColor White
Write-Host ""
Write-Host "  [Tai khoan demo]" -ForegroundColor Yellow
Write-Host "    Khach hang : nguyen.khachhang@gmail.com / password123" -ForegroundColor White
Write-Host "    Shop       : outdoor.saigon@gmail.com  / shop123" -ForegroundColor White
Write-Host "    Admin      : admin@camprent.vn         / Admin@123456" -ForegroundColor White
Write-Host ""
Write-Host "  [Ma giam gia]" -ForegroundColor Yellow
Write-Host "    CAMP50K - Giam 50,000 VND (don toi thieu 500,000 VND)" -ForegroundColor White
Write-Host ""
Write-Host "San sang demo! Chuc ban bao ve thanh cong! " -ForegroundColor Green
Write-Host ""
