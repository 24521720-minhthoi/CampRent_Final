# CampRent DB Handoff
Generated: 2026-04-25

## 1. Database đang chạy thật ở local hiện tại
Ứng dụng backend đang chạy bằng SQLite theo file backend/.env:

DB_CONNECTION=sqlite
DB_DATABASE=backend/database/database.sqlite (Laravel default khi dùng sqlite)
APP_URL=http://localhost
API=http://127.0.0.1:8000/api

Dump SQLite đầy đủ schema + data:
- camprent_sqlite_full.sql

## 2. MySQL Docker demo
Compose file:
- docker/docker-compose.demo.yml

MySQL image trong compose:
- mysql:8.0

MySQL container đang kiểm tra:
- MySQL Community Server 8.0.45

Biến kết nối MySQL Docker:
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=camprent_db
DB_USERNAME=camprent_user
DB_PASSWORD=camprent_password
MYSQL_ROOT_PASSWORD=rootpassword

Dump MySQL đầy đủ schema + data:
- camprent_mysql_full.sql

## 3. File migration/seed mới nhất
Migrations:
- migrations/*.php

Seeders:
- seeders/*.php

Các seed demo chính:
- DatabaseSeeder.php
- ShopSeeder.php
- CategorySeeder.php
- ProductSeeder.php
- PromotionSeeder.php
- DemoOrderSeeder.php

## 4. Tài khoản test
Admin:
- email: admin@camprent.vn
- password: admin123

User/customer:
- email: customer@camprent.vn
- password: customer123

Shop/seller:
- email: outdoor.saigon@camprent.vn
- password: shop123

## 5. Lệnh chạy Docker và import MySQL dump
Chạy MySQL bằng Docker compose:

```bash
docker compose -f docker/docker-compose.demo.yml up -d db
```

Import dump MySQL vào container đang chạy:

```bash
docker exec -i camprent-mysql mysql -uroot -prootpassword < camprent_mysql_full.sql
```

Hoặc nếu đang đứng ở root project:

```bash
docker exec -i camprent-mysql mysql -uroot -prootpassword < _db_handoff/camprent_mysql_full.sql
```

Nếu muốn dựng full app bằng Docker:

```bash
docker compose -f docker/docker-compose.demo.yml up -d --build
docker compose -f docker/docker-compose.demo.yml exec backend php artisan migrate:fresh --seed
```

## 6. Lệnh import không dùng dump, dùng migration/seed Laravel

```bash
cd backend
DB_CONNECTION=mysql DB_HOST=127.0.0.1 DB_PORT=3306 DB_DATABASE=camprent_db DB_USERNAME=camprent_user DB_PASSWORD=camprent_password php artisan migrate:fresh --seed
```

Trên PowerShell Windows:

```powershell
$env:DB_CONNECTION='mysql'
$env:DB_HOST='127.0.0.1'
$env:DB_PORT='3306'
$env:DB_DATABASE='camprent_db'
$env:DB_USERNAME='camprent_user'
$env:DB_PASSWORD='camprent_password'
php artisan migrate:fresh --seed
```

## 7. Kiểm tra nhanh dữ liệu sau import

```sql
SELECT COUNT(*) FROM users;
SELECT COUNT(*) FROM products;
SELECT COUNT(*) FROM orders;
SELECT COUNT(*) FROM promotions;
SELECT COUNT(*) FROM order_status_histories;
```

Số liệu dump MySQL vừa xuất:
- users: 6
- categories: 7
- products: 27
- orders: 8
- promotions: 4
- order_status_histories: 15
