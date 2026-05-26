-- CampRent SQLite full dump (schema + data)
-- Source: backend/database/database.sqlite
-- Generated: 2026-04-25T11:38:22+02:00
PRAGMA foreign_keys=OFF;
BEGIN TRANSACTION;

DROP TABLE IF EXISTS "cache";

DROP TABLE IF EXISTS "cache_locks";

DROP TABLE IF EXISTS "cart_items";

DROP TABLE IF EXISTS "carts";

DROP TABLE IF EXISTS "categories";

DROP TABLE IF EXISTS "comments";

DROP TABLE IF EXISTS "conversations";

DROP TABLE IF EXISTS "failed_jobs";

DROP TABLE IF EXISTS "internal_notifications";

DROP TABLE IF EXISTS "inventory_reservations";

DROP TABLE IF EXISTS "job_batches";

DROP TABLE IF EXISTS "jobs";

DROP TABLE IF EXISTS "messages";

DROP TABLE IF EXISTS "migrations";

DROP TABLE IF EXISTS "order_discounts";

DROP TABLE IF EXISTS "order_evidence";

DROP TABLE IF EXISTS "order_items";

DROP TABLE IF EXISTS "order_status_histories";

DROP TABLE IF EXISTS "orders";

DROP TABLE IF EXISTS "password_reset_tokens";

DROP TABLE IF EXISTS "payments";

DROP TABLE IF EXISTS "personal_access_tokens";

DROP TABLE IF EXISTS "product_price_history";

DROP TABLE IF EXISTS "products";

DROP TABLE IF EXISTS "promotion_targets";

DROP TABLE IF EXISTS "promotion_usages";

DROP TABLE IF EXISTS "promotions";

DROP TABLE IF EXISTS "sessions";

DROP TABLE IF EXISTS "subscription_items";

DROP TABLE IF EXISTS "subscriptions";

DROP TABLE IF EXISTS "users";

CREATE TABLE "cache" ("key" varchar not null, "value" text not null, "expiration" integer not null, primary key ("key"));

CREATE TABLE "cache_locks" ("key" varchar not null, "owner" varchar not null, "expiration" integer not null, primary key ("key"));

CREATE TABLE "cart_items" ("id" integer primary key autoincrement not null, "cart_id" integer not null, "product_id" integer not null, "quantity" integer not null, "start_date" date not null, "end_date" date not null, "days" integer not null, "total_price" numeric not null, "created_at" datetime, "updated_at" datetime, foreign key("cart_id") references "carts"("id") on delete cascade, foreign key("product_id") references "products"("id") on delete cascade);

CREATE TABLE "carts" ("id" integer primary key autoincrement not null, "user_id" integer, "created_at" datetime, "updated_at" datetime, foreign key("user_id") references "users"("id") on delete cascade);

CREATE TABLE "categories" ("id" integer primary key autoincrement not null, "name" varchar not null, "slug" varchar not null, "description" varchar, "created_at" datetime, "updated_at" datetime, "image_url" varchar);

CREATE TABLE "comments" ("id" integer primary key autoincrement not null, "content" text not null, "user_id" integer not null, "product_id" integer, "left" integer not null default '0', "right" integer not null default '0', "parent_id" integer, "created_at" datetime, "updated_at" datetime, "edited" tinyint(1) not null default '0', "edited_at" datetime, foreign key("user_id") references "users"("id") on delete cascade, foreign key("product_id") references "products"("id") on delete cascade, foreign key("parent_id") references "comments"("id") on delete cascade);

CREATE TABLE "conversations" ("id" integer primary key autoincrement not null, "user_id" integer not null, "title" varchar, "last_message_at" datetime, "created_at" datetime, "updated_at" datetime, foreign key("user_id") references "users"("id") on delete cascade);

CREATE TABLE "failed_jobs" ("id" integer primary key autoincrement not null, "uuid" varchar not null, "connection" text not null, "queue" text not null, "payload" text not null, "exception" text not null, "failed_at" datetime not null default CURRENT_TIMESTAMP);

CREATE TABLE "internal_notifications" ("id" integer primary key autoincrement not null, "user_id" integer not null, "order_id" integer, "type" varchar not null default 'order_status_changed', "title" varchar not null, "message" text, "data" text, "read_at" datetime, "created_at" datetime, "updated_at" datetime, foreign key("user_id") references "users"("id") on delete cascade, foreign key("order_id") references "orders"("id") on delete cascade);

CREATE TABLE "inventory_reservations" ("id" integer primary key autoincrement not null, "product_id" integer not null, "order_id" integer not null, "order_item_id" integer, "quantity" integer not null, "start_date" date not null, "end_date" date not null, "status" varchar not null default 'active', "created_at" datetime, "updated_at" datetime, foreign key("product_id") references "products"("id") on delete cascade, foreign key("order_id") references "orders"("id") on delete cascade, foreign key("order_item_id") references "order_items"("id") on delete set null);

CREATE TABLE "job_batches" ("id" varchar not null, "name" varchar not null, "total_jobs" integer not null, "pending_jobs" integer not null, "failed_jobs" integer not null, "failed_job_ids" text not null, "options" text, "cancelled_at" integer, "created_at" integer not null, "finished_at" integer, primary key ("id"));

CREATE TABLE "jobs" ("id" integer primary key autoincrement not null, "queue" varchar not null, "payload" text not null, "attempts" integer not null, "reserved_at" integer, "available_at" integer not null, "created_at" integer not null);

CREATE TABLE "messages" ("id" integer primary key autoincrement not null, "conversation_id" integer not null, "role" varchar check ("role" in ('user', 'assistant')) not null, "content" text not null, "metadata" text, "created_at" datetime, "updated_at" datetime, foreign key("conversation_id") references "conversations"("id") on delete cascade);

CREATE TABLE "migrations" ("id" integer primary key autoincrement not null, "migration" varchar not null, "batch" integer not null);

CREATE TABLE "order_discounts" ("id" integer primary key autoincrement not null, "order_id" integer not null, "promotion_id" integer, "code" varchar, "type" varchar not null, "value" numeric not null, "amount" numeric not null, "snapshot" text, "created_at" datetime, "updated_at" datetime, foreign key("order_id") references "orders"("id") on delete cascade, foreign key("promotion_id") references "promotions"("id") on delete set null);

CREATE TABLE "order_evidence" ("id" integer primary key autoincrement not null, "order_id" integer not null, "user_id" integer not null, "type" varchar check ("type" in ('send_package', 'receive_package', 'return_package', 'receive_return')) not null, "media_url" varchar not null, "note" text, "created_at" datetime, "updated_at" datetime, foreign key("order_id") references "orders"("id") on delete cascade, foreign key("user_id") references "users"("id") on delete cascade);

CREATE TABLE "order_items" ("id" integer primary key autoincrement not null, "order_id" integer not null, "product_id" integer not null, "quantity" integer not null, "price" numeric not null, "days" integer not null, "subtotal" numeric not null, "created_at" datetime, "updated_at" datetime, "start_date" date, "end_date" date, "unit_deposit" numeric not null default '0', "rental_subtotal" numeric not null default '0', "discount_amount" numeric not null default '0', "deposit_total" numeric not null default '0', "total_amount" numeric not null default '0', "promotion_id" integer, "pricing_snapshot" text, foreign key("product_id") references products("id") on delete cascade on update no action, foreign key("order_id") references orders("id") on delete cascade on update no action, foreign key("promotion_id") references "promotions"("id") on delete set null);

CREATE TABLE "order_status_histories" ("id" integer primary key autoincrement not null, "order_id" integer not null, "old_status" varchar, "new_status" varchar not null, "changed_by" integer, "actor_role" varchar, "reason" varchar, "metadata" text, "created_at" datetime, "updated_at" datetime, foreign key("order_id") references "orders"("id") on delete cascade, foreign key("changed_by") references "users"("id") on delete set null);

CREATE TABLE "orders" ("id" integer primary key autoincrement not null, "user_id" integer not null, "start_date" date not null, "end_date" date not null, "total_amount" numeric not null, "status" varchar not null default 'pending', "created_at" datetime, "updated_at" datetime, "address" varchar, "rental_subtotal" numeric not null default '0', "deposit_total" numeric not null default '0', "insurance_fee" numeric not null default '0', "shipping_fee" numeric not null default '0', "discount_total" numeric not null default '0', "pricing_snapshot" text, "paid_at" datetime, "completed_at" datetime, "cancelled_at" datetime, "returned_at" datetime, "refunded_at" datetime, foreign key("user_id") references users("id") on delete cascade on update no action);

CREATE TABLE "password_reset_tokens" ("email" varchar not null, "token" varchar not null, "created_at" datetime, primary key ("email"));

CREATE TABLE "payments" ("id" integer primary key autoincrement not null, "order_id" integer not null, "payment_method" varchar check ("payment_method" in ('cash', 'bank_transfer', 'card')) not null default 'cash', "amount" numeric not null, "status" varchar check ("status" in ('pending', 'completed', 'failed')) not null default 'pending', "created_at" datetime, "updated_at" datetime, "paid_at" datetime, "refunded_at" datetime, foreign key("order_id") references "orders"("id") on delete cascade);

CREATE TABLE "personal_access_tokens" ("id" integer primary key autoincrement not null, "tokenable_type" varchar not null, "tokenable_id" integer not null, "name" text not null, "token" varchar not null, "abilities" text, "last_used_at" datetime, "expires_at" datetime, "created_at" datetime, "updated_at" datetime);

CREATE TABLE "product_price_history" ("id" integer primary key autoincrement not null, "product_id" integer not null, "old_price" numeric not null, "new_price" numeric not null, "changed_by" integer, "reason" varchar, "effective_date" datetime not null default CURRENT_TIMESTAMP, "created_at" datetime, "updated_at" datetime, foreign key("product_id") references "products"("id") on delete cascade, foreign key("changed_by") references "users"("id") on delete set null);

CREATE TABLE "products" ("id" integer primary key autoincrement not null, "name" varchar not null, "slug" varchar not null, "description" text, "price" numeric not null, "stock" integer not null default ('0'), "image_url" varchar, "images" text, "status" varchar not null default ('Còn hàng'), "category_id" integer not null, "created_at" datetime, "updated_at" datetime, "shop_id" integer not null, "deposit_amount" numeric not null default '0', foreign key("category_id") references categories("id") on delete cascade on update no action, foreign key("shop_id") references "users"("id") on delete cascade);

CREATE TABLE "promotion_targets" ("id" integer primary key autoincrement not null, "promotion_id" integer not null, "target_type" varchar not null, "target_id" integer not null, "created_at" datetime, "updated_at" datetime, foreign key("promotion_id") references "promotions"("id") on delete cascade);

CREATE TABLE "promotion_usages" ("id" integer primary key autoincrement not null, "promotion_id" integer not null, "user_id" integer not null, "order_id" integer not null, "code" varchar, "discount_amount" numeric not null default '0', "created_at" datetime, "updated_at" datetime, foreign key("promotion_id") references "promotions"("id") on delete cascade, foreign key("user_id") references "users"("id") on delete cascade, foreign key("order_id") references "orders"("id") on delete cascade);

CREATE TABLE "promotions" ("id" integer primary key autoincrement not null, "name" varchar not null, "code" varchar, "type" varchar not null, "value" numeric not null, "scope" varchar not null default 'all', "start_date" datetime, "end_date" datetime, "usage_limit" integer, "per_user_limit" integer, "min_order_value" numeric not null default '0', "new_user_only" tinyint(1) not null default '0', "status" varchar not null default 'active', "is_active" tinyint(1) not null default '1', "created_at" datetime, "updated_at" datetime);

CREATE TABLE "sessions" ("id" varchar not null, "user_id" integer, "ip_address" varchar, "user_agent" text, "payload" text not null, "last_activity" integer not null, primary key ("id"));

CREATE TABLE "subscription_items" ("id" integer primary key autoincrement not null, "subscription_id" integer not null, "stripe_id" varchar not null, "stripe_product" varchar not null, "stripe_price" varchar not null, "quantity" integer, "created_at" datetime, "updated_at" datetime, "meter_id" varchar, "meter_event_name" varchar);

CREATE TABLE "subscriptions" ("id" integer primary key autoincrement not null, "user_id" integer not null, "type" varchar not null, "stripe_id" varchar not null, "stripe_status" varchar not null, "stripe_price" varchar, "quantity" integer, "trial_ends_at" datetime, "ends_at" datetime, "created_at" datetime, "updated_at" datetime);

CREATE TABLE "users" ("id" integer primary key autoincrement not null, "name" varchar not null, "email" varchar not null, "email_verified_at" datetime, "password" varchar not null, "remember_token" varchar, "created_at" datetime, "updated_at" datetime, "role" varchar check ("role" in ('customer', 'shop', 'admin')) not null default 'customer', "stripe_id" varchar, "pm_type" varchar, "pm_last_four" varchar, "trial_ends_at" datetime, "address" varchar, "facebook_id" varchar, "avatar" varchar, "google_id" varchar);

-- Data for table cart_items
INSERT INTO "cart_items" ("id", "cart_id", "product_id", "quantity", "start_date", "end_date", "days", "total_price", "created_at", "updated_at") VALUES (1, 1, 1, 1, '2026-04-25 00:00:00', '2026-04-26 00:00:00', 2, 704000, '2026-04-25 09:24:06', '2026-04-25 09:24:06');

-- Data for table carts
INSERT INTO "carts" ("id", "user_id", "created_at", "updated_at") VALUES (1, 6, '2026-04-25 09:24:06', '2026-04-25 09:24:06');

-- Data for table categories
INSERT INTO "categories" ("id", "name", "slug", "description", "created_at", "updated_at", "image_url") VALUES (1, 'Lều & Tarp', 'leu-tarp', 'Lều cắm trại từ 1-8 người, tarpaulin, lều treo hammock, và phụ kiện che chắn cho mọi loại địa hình.', '2026-04-17 07:24:03', '2026-04-17 07:24:03', 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=400');
INSERT INTO "categories" ("id", "name", "slug", "description", "created_at", "updated_at", "image_url") VALUES (2, 'Ba lô & Túi', 'ba-lo-tui', 'Ba lô trekking 30L-80L, túi đựng đồ chống nước, túi ngủ và phụ kiện mang vác cho chuyến phượt.', '2026-04-17 07:24:03', '2026-04-17 07:24:03', 'https://images.unsplash.com/photo-1622260614153-03223fb72052?w=400');
INSERT INTO "categories" ("id", "name", "slug", "description", "created_at", "updated_at", "image_url") VALUES (3, 'Nấu nướng & Ăn uống', 'nau-nuong-an-uong', 'Bếp gas mini, bộ nồi dã ngoại, bình giữ nhiệt, bộ dao kéo camping, thùng giữ lạnh.', '2026-04-17 07:24:03', '2026-04-17 07:24:03', 'https://images.unsplash.com/photo-1510672981848-a1c4f1cb5ccf?w=400');
INSERT INTO "categories" ("id", "name", "slug", "description", "created_at", "updated_at", "image_url") VALUES (4, 'Ánh sáng & Năng lượng', 'anh-sang-nang-luong', 'Đèn pin, đèn lều, đèn treo, sạc dự phòng năng lượng mặt trời, pin sạc outdoor.', '2026-04-17 07:24:03', '2026-04-17 07:24:03', 'https://images.unsplash.com/photo-1510312305653-8ed496efae75?w=400');
INSERT INTO "categories" ("id", "name", "slug", "description", "created_at", "updated_at", "image_url") VALUES (5, 'Nghỉ ngơi & Giấc ngủ', 'nghi-ngoi-giac-ngu', 'Túi ngủ mọi mùa, đệm hơi tự bơm, võng treo, gối hơi, thảm cách nhiệt.', '2026-04-17 07:24:03', '2026-04-17 07:24:03', 'https://images.unsplash.com/photo-1445308394109-4ec2920981b1?w=400');
INSERT INTO "categories" ("id", "name", "slug", "description", "created_at", "updated_at", "image_url") VALUES (6, 'Dụng cụ & Phụ kiện', 'dung-cu-phu-kien', 'Dao đa năng, rìu camping, dây thừng, la bàn, kính viễn vọng, bộ sơ cứu, bộ dụng cụ sửa chữa.', '2026-04-17 07:24:03', '2026-04-17 07:24:03', 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400');
INSERT INTO "categories" ("id", "name", "slug", "description", "created_at", "updated_at", "image_url") VALUES (7, 'Bàn ghế & Nội thất', 'ban-ghe-noi-that', 'Ghế xếp gọn, bàn camping, kệ đa năng, bạt trải sàn, phụ kiện setup camp.', '2026-04-17 07:24:03', '2026-04-17 07:24:03', 'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=400');

-- Data for table conversations
INSERT INTO "conversations" ("id", "user_id", "title", "last_message_at", "created_at", "updated_at") VALUES (1, 1, 'hiện tại món đồ nào rẻ nhất', '2026-04-25 09:34:46', '2026-04-17 07:34:04', '2026-04-25 09:34:46');
INSERT INTO "conversations" ("id", "user_id", "title", "last_message_at", "created_at", "updated_at") VALUES (2, 6, 'đâu là món hàng có nhiều lượt mua nhất', '2026-04-25 09:22:22', '2026-04-25 09:22:22', '2026-04-25 09:22:22');
INSERT INTO "conversations" ("id", "user_id", "title", "last_message_at", "created_at", "updated_at") VALUES (3, 6, 'goi y leu cho 4 nguoi', '2026-04-25 09:31:20', '2026-04-25 09:31:19', '2026-04-25 09:31:20');
INSERT INTO "conversations" ("id", "user_id", "title", "last_message_at", "created_at", "updated_at") VALUES (4, 6, 'goi y leu cho 4 nguoi', '2026-04-25 09:32:19', '2026-04-25 09:32:18', '2026-04-25 09:32:19');
INSERT INTO "conversations" ("id", "user_id", "title", "last_message_at", "created_at", "updated_at") VALUES (5, 6, 'goi y leu cho 4 nguoi', '2026-04-25 09:33:03', '2026-04-25 09:33:03', '2026-04-25 09:33:03');

-- Data for table messages
INSERT INTO "messages" ("id", "conversation_id", "role", "content", "metadata", "created_at", "updated_at") VALUES (1, 1, 'user', 'hiện tại món đồ nào rẻ nhất', NULL, '2026-04-17 07:34:04', '2026-04-17 07:34:04');
INSERT INTO "messages" ("id", "conversation_id", "role", "content", "metadata", "created_at", "updated_at") VALUES (2, 2, 'user', 'đâu là món hàng có nhiều lượt mua nhất', NULL, '2026-04-25 09:22:22', '2026-04-25 09:22:22');
INSERT INTO "messages" ("id", "conversation_id", "role", "content", "metadata", "created_at", "updated_at") VALUES (3, 3, 'user', 'goi y leu cho 4 nguoi', NULL, '2026-04-25 09:31:19', '2026-04-25 09:31:19');
INSERT INTO "messages" ("id", "conversation_id", "role", "content", "metadata", "created_at", "updated_at") VALUES (4, 3, 'assistant', 'Minh la tro ly CampRent AI ban demo noi bo. Hien minh dang dung du lieu san pham trong database de tu van nhanh.

Mot so san pham phu hop:
1. Bộ sơ cứu First Aid Kit Pro - 25.000₫/ngay (Dụng cụ & Phụ kiện, coc 100.000₫)
2. Dao đa năng Victorinox Huntsman - 30.000₫/ngay (Dụng cụ & Phụ kiện, coc 200.000₫)
3. Bạt trải sàn Oxford 3x4m - 30.000₫/ngay (Bàn ghế & Nội thất, coc 100.000₫)
4. Túi chống nước Sea to Summit 20L - 35.000₫/ngay (Ba lô & Túi, coc 150.000₫)
5. Gậy trekking Black Diamond Trail - 35.000₫/ngay (Dụng cụ & Phụ kiện, coc 200.000₫)

Goi y: neu di 2-4 nguoi, hay uu tien leu, tui ngu, den trai, bep da ngoai va bo noi nau an. Ban co the hoi "san pham ban chay" hoac "don hang toi da mua".', '{"source":"local_database","count":5,"matched_terms":["leu"]}', '2026-04-25 09:31:20', '2026-04-25 09:31:20');
INSERT INTO "messages" ("id", "conversation_id", "role", "content", "metadata", "created_at", "updated_at") VALUES (5, 4, 'user', 'goi y leu cho 4 nguoi', NULL, '2026-04-25 09:32:18', '2026-04-25 09:32:18');
INSERT INTO "messages" ("id", "conversation_id", "role", "content", "metadata", "created_at", "updated_at") VALUES (6, 4, 'assistant', 'Minh la tro ly CampRent AI ban demo noi bo. Hien minh dang dung du lieu san pham trong database de tu van nhanh.

Mot so san pham phu hop:
1. Bộ sơ cứu First Aid Kit Pro - 25.000₫/ngay (Dụng cụ & Phụ kiện, coc 100.000₫)
2. Dao đa năng Victorinox Huntsman - 30.000₫/ngay (Dụng cụ & Phụ kiện, coc 200.000₫)
3. Bạt trải sàn Oxford 3x4m - 30.000₫/ngay (Bàn ghế & Nội thất, coc 100.000₫)
4. Túi chống nước Sea to Summit 20L - 35.000₫/ngay (Ba lô & Túi, coc 150.000₫)
5. Gậy trekking Black Diamond Trail - 35.000₫/ngay (Dụng cụ & Phụ kiện, coc 200.000₫)

Goi y: neu di 2-4 nguoi, hay uu tien leu, tui ngu, den trai, bep da ngoai va bo noi nau an. Ban co the hoi "san pham ban chay" hoac "don hang toi da mua".', '{"source":"local_database","count":5,"matched_terms":["leu"]}', '2026-04-25 09:32:19', '2026-04-25 09:32:19');
INSERT INTO "messages" ("id", "conversation_id", "role", "content", "metadata", "created_at", "updated_at") VALUES (7, 5, 'user', 'goi y leu cho 4 nguoi', NULL, '2026-04-25 09:33:03', '2026-04-25 09:33:03');
INSERT INTO "messages" ("id", "conversation_id", "role", "content", "metadata", "created_at", "updated_at") VALUES (8, 5, 'assistant', 'Minh la tro ly CampRent AI ban demo noi bo. Hien minh dang dung du lieu san pham trong database de tu van nhanh.

Mot so san pham phu hop:
1. Bạt trải sàn Oxford 3x4m - 30.000₫/ngay (Bàn ghế & Nội thất, coc 100.000₫)
2. Đèn lều Ledlenser ML6 - 40.000₫/ngay (Ánh sáng & Năng lượng, coc 200.000₫)
3. Tarp DD Hammocks 3x3m - 80.000₫/ngay (Lều & Tarp, coc 300.000₫)
4. Lều Naturehike Cloud Up 2 - 120.000₫/ngay (Lều & Tarp, coc 500.000₫)
5. Lều Coleman Sundome 4 - 180.000₫/ngay (Lều & Tarp, coc 800.000₫)

Goi y: neu di 2-4 nguoi, hay uu tien leu, tui ngu, den trai, bep da ngoai va bo noi nau an. Ban co the hoi "san pham ban chay" hoac "don hang toi da mua".', '{"source":"local_database","count":5,"matched_terms":["leu"]}', '2026-04-25 09:33:03', '2026-04-25 09:33:03');
INSERT INTO "messages" ("id", "conversation_id", "role", "content", "metadata", "created_at", "updated_at") VALUES (9, 1, 'user', 'hiện tại món đồ nào rẻ nhất', NULL, '2026-04-25 09:34:46', '2026-04-25 09:34:46');
INSERT INTO "messages" ("id", "conversation_id", "role", "content", "metadata", "created_at", "updated_at") VALUES (10, 1, 'assistant', 'Minh la tro ly CampRent AI ban demo noi bo. Hien minh dang dung du lieu san pham trong database de tu van nhanh.

Mot so san pham phu hop:
1. Bộ sơ cứu First Aid Kit Pro - 25.000₫/ngay (Dụng cụ & Phụ kiện, coc 100.000₫)
2. Dao đa năng Victorinox Huntsman - 30.000₫/ngay (Dụng cụ & Phụ kiện, coc 200.000₫)
3. Bạt trải sàn Oxford 3x4m - 30.000₫/ngay (Bàn ghế & Nội thất, coc 100.000₫)
4. Túi chống nước Sea to Summit 20L - 35.000₫/ngay (Ba lô & Túi, coc 150.000₫)
5. Gậy trekking Black Diamond Trail - 35.000₫/ngay (Dụng cụ & Phụ kiện, coc 200.000₫)

Goi y: neu di 2-4 nguoi, hay uu tien leu, tui ngu, den trai, bep da ngoai va bo noi nau an. Ban co the hoi "san pham ban chay" hoac "don hang toi da mua".', '{"source":"local_database","count":5,"matched_terms":[]}', '2026-04-25 09:34:46', '2026-04-25 09:34:46');

-- Data for table migrations
INSERT INTO "migrations" ("id", "migration", "batch") VALUES (1, '0001_01_01_000000_create_users_table', 1);
INSERT INTO "migrations" ("id", "migration", "batch") VALUES (2, '0001_01_01_000001_create_cache_table', 1);
INSERT INTO "migrations" ("id", "migration", "batch") VALUES (3, '0001_01_01_000002_create_jobs_table', 1);
INSERT INTO "migrations" ("id", "migration", "batch") VALUES (4, '2025_09_29_040419_create_personal_access_tokens_table', 1);
INSERT INTO "migrations" ("id", "migration", "batch") VALUES (5, '2025_10_01_062733_create_categories_table', 1);
INSERT INTO "migrations" ("id", "migration", "batch") VALUES (6, '2025_10_01_071247_create_products_table', 1);
INSERT INTO "migrations" ("id", "migration", "batch") VALUES (7, '2025_10_01_081218_add_role_to_users_table', 1);
INSERT INTO "migrations" ("id", "migration", "batch") VALUES (8, '2025_10_01_091220_add_image_url_to_categories_table', 1);
INSERT INTO "migrations" ("id", "migration", "batch") VALUES (9, '2025_10_02_023852_add_shop_id_to_products_table', 1);
INSERT INTO "migrations" ("id", "migration", "batch") VALUES (10, '2025_10_04_061405_create_comments_table', 1);
INSERT INTO "migrations" ("id", "migration", "batch") VALUES (11, '2025_10_04_132242_add_edited_fields_to_comments_table', 1);
INSERT INTO "migrations" ("id", "migration", "batch") VALUES (12, '2025_10_07_070055_create_orders_table', 1);
INSERT INTO "migrations" ("id", "migration", "batch") VALUES (13, '2025_10_07_070502_create_order_items_table', 1);
INSERT INTO "migrations" ("id", "migration", "batch") VALUES (14, '2025_10_07_070637_create_payments_table', 1);
INSERT INTO "migrations" ("id", "migration", "batch") VALUES (15, '2025_10_07_073742_create_carts_table', 1);
INSERT INTO "migrations" ("id", "migration", "batch") VALUES (16, '2025_10_07_073743_create_cart_items_table', 1);
INSERT INTO "migrations" ("id", "migration", "batch") VALUES (17, '2025_10_09_042137_create_customer_columns', 1);
INSERT INTO "migrations" ("id", "migration", "batch") VALUES (18, '2025_10_09_042138_create_subscriptions_table', 1);
INSERT INTO "migrations" ("id", "migration", "batch") VALUES (19, '2025_10_09_042139_create_subscription_items_table', 1);
INSERT INTO "migrations" ("id", "migration", "batch") VALUES (20, '2025_10_09_042140_add_meter_id_to_subscription_items_table', 1);
INSERT INTO "migrations" ("id", "migration", "batch") VALUES (21, '2025_10_09_042141_add_meter_event_name_to_subscription_items_table', 1);
INSERT INTO "migrations" ("id", "migration", "batch") VALUES (22, '2025_10_09_122555_add_address_to_users_table', 1);
INSERT INTO "migrations" ("id", "migration", "batch") VALUES (23, '2025_10_09_122650_add_address_to_orders_table', 1);
INSERT INTO "migrations" ("id", "migration", "batch") VALUES (24, '2025_10_09_142038_update_status_enum_in_orders_table', 1);
INSERT INTO "migrations" ("id", "migration", "batch") VALUES (25, '2025_11_03_082423_create_conversations_table', 1);
INSERT INTO "migrations" ("id", "migration", "batch") VALUES (26, '2025_11_03_082537_create_messages_table', 1);
INSERT INTO "migrations" ("id", "migration", "batch") VALUES (27, '2025_11_26_041053_create_order_evidence_table', 1);
INSERT INTO "migrations" ("id", "migration", "batch") VALUES (28, '2025_11_26_135113_add_social_columns_to_users_table', 1);
INSERT INTO "migrations" ("id", "migration", "batch") VALUES (29, '2025_11_26_145229_update_social_columns_in_users_table', 1);
INSERT INTO "migrations" ("id", "migration", "batch") VALUES (30, '2025_12_08_100000_add_google_id_to_users_table', 1);
INSERT INTO "migrations" ("id", "migration", "batch") VALUES (31, '2025_12_08_103100_drop_provider_columns_from_users_table', 1);
INSERT INTO "migrations" ("id", "migration", "batch") VALUES (32, '2025_12_09_100000_create_password_reset_tokens_table', 1);
INSERT INTO "migrations" ("id", "migration", "batch") VALUES (33, '2025_12_27_100000_create_product_price_history_table', 1);
INSERT INTO "migrations" ("id", "migration", "batch") VALUES (34, '2026_04_08_000001_add_deposit_and_update_product_status', 1);
INSERT INTO "migrations" ("id", "migration", "batch") VALUES (35, '2026_04_23_000001_upgrade_rental_order_pricing_and_promotions', 2);
INSERT INTO "migrations" ("id", "migration", "batch") VALUES (36, '2026_04_25_000001_create_internal_notifications_table', 2);

-- Data for table order_items
INSERT INTO "order_items" ("id", "order_id", "product_id", "quantity", "price", "days", "subtotal", "created_at", "updated_at", "start_date", "end_date", "unit_deposit", "rental_subtotal", "discount_amount", "deposit_total", "total_amount", "promotion_id", "pricing_snapshot") VALUES (1, 1, 1, 1, 120000, 2, 240000, '2026-04-11 09:16:49', '2026-04-11 09:16:49', '2026-04-13 00:00:00', '2026-04-14 00:00:00', 500000, 240000, 0, 500000, 752000, NULL, NULL);
INSERT INTO "order_items" ("id", "order_id", "product_id", "quantity", "price", "days", "subtotal", "created_at", "updated_at", "start_date", "end_date", "unit_deposit", "rental_subtotal", "discount_amount", "deposit_total", "total_amount", "promotion_id", "pricing_snapshot") VALUES (2, 2, 2, 2, 180000, 3, 1080000, '2026-04-12 09:16:49', '2026-04-12 09:16:49', '2026-04-14 00:00:00', '2026-04-16 00:00:00', 800000, 1080000, 0, 1600000, 2734000, NULL, NULL);
INSERT INTO "order_items" ("id", "order_id", "product_id", "quantity", "price", "days", "subtotal", "created_at", "updated_at", "start_date", "end_date", "unit_deposit", "rental_subtotal", "discount_amount", "deposit_total", "total_amount", "promotion_id", "pricing_snapshot") VALUES (3, 3, 3, 1, 250000, 4, 1000000, '2026-04-13 09:16:49', '2026-04-13 09:16:49', '2026-04-15 00:00:00', '2026-04-18 00:00:00', 1500000, 1000000, 0, 1500000, 2550000, NULL, NULL);
INSERT INTO "order_items" ("id", "order_id", "product_id", "quantity", "price", "days", "subtotal", "created_at", "updated_at", "start_date", "end_date", "unit_deposit", "rental_subtotal", "discount_amount", "deposit_total", "total_amount", "promotion_id", "pricing_snapshot") VALUES (4, 4, 4, 2, 80000, 2, 320000, '2026-04-14 09:16:49', '2026-04-14 09:16:49', '2026-04-16 00:00:00', '2026-04-17 00:00:00', 300000, 320000, 0, 600000, 936000, NULL, NULL);
INSERT INTO "order_items" ("id", "order_id", "product_id", "quantity", "price", "days", "subtotal", "created_at", "updated_at", "start_date", "end_date", "unit_deposit", "rental_subtotal", "discount_amount", "deposit_total", "total_amount", "promotion_id", "pricing_snapshot") VALUES (5, 5, 5, 1, 350000, 3, 1050000, '2026-04-15 09:16:49', '2026-04-15 09:16:49', '2026-04-17 00:00:00', '2026-04-19 00:00:00', 2000000, 1050000, 0, 2000000, 3102500, NULL, NULL);
INSERT INTO "order_items" ("id", "order_id", "product_id", "quantity", "price", "days", "subtotal", "created_at", "updated_at", "start_date", "end_date", "unit_deposit", "rental_subtotal", "discount_amount", "deposit_total", "total_amount", "promotion_id", "pricing_snapshot") VALUES (6, 6, 6, 2, 150000, 4, 1150000, '2026-04-16 09:16:49', '2026-04-16 09:16:49', '2026-04-18 00:00:00', '2026-04-21 00:00:00', 1000000, 1200000, 50000, 2000000, 3210000, NULL, NULL);
INSERT INTO "order_items" ("id", "order_id", "product_id", "quantity", "price", "days", "subtotal", "created_at", "updated_at", "start_date", "end_date", "unit_deposit", "rental_subtotal", "discount_amount", "deposit_total", "total_amount", "promotion_id", "pricing_snapshot") VALUES (7, 7, 1, 1, 120000, 2, 240000, '2026-04-17 09:16:50', '2026-04-17 09:16:50', '2026-04-19 00:00:00', '2026-04-20 00:00:00', 500000, 240000, 0, 500000, 752000, NULL, NULL);
INSERT INTO "order_items" ("id", "order_id", "product_id", "quantity", "price", "days", "subtotal", "created_at", "updated_at", "start_date", "end_date", "unit_deposit", "rental_subtotal", "discount_amount", "deposit_total", "total_amount", "promotion_id", "pricing_snapshot") VALUES (8, 8, 2, 2, 180000, 3, 1080000, '2026-04-18 09:16:50', '2026-04-18 09:16:50', '2026-04-20 00:00:00', '2026-04-22 00:00:00', 800000, 1080000, 0, 1600000, 2734000, NULL, NULL);

-- Data for table order_status_histories
INSERT INTO "order_status_histories" ("id", "order_id", "old_status", "new_status", "changed_by", "actor_role", "reason", "metadata", "created_at", "updated_at") VALUES (1, 1, NULL, 'pending', 6, 'customer', 'Demo checkout', NULL, '2026-04-11 09:16:49', '2026-04-11 09:16:49');
INSERT INTO "order_status_histories" ("id", "order_id", "old_status", "new_status", "changed_by", "actor_role", "reason", "metadata", "created_at", "updated_at") VALUES (2, 2, NULL, 'pending', 6, 'customer', 'Demo checkout', NULL, '2026-04-12 09:16:49', '2026-04-12 09:16:49');
INSERT INTO "order_status_histories" ("id", "order_id", "old_status", "new_status", "changed_by", "actor_role", "reason", "metadata", "created_at", "updated_at") VALUES (3, 2, 'pending', 'confirmed', 1, 'admin', 'Demo status update', NULL, '2026-04-12 15:16:49', '2026-04-12 15:16:49');
INSERT INTO "order_status_histories" ("id", "order_id", "old_status", "new_status", "changed_by", "actor_role", "reason", "metadata", "created_at", "updated_at") VALUES (4, 3, NULL, 'pending', 6, 'customer', 'Demo checkout', NULL, '2026-04-13 09:16:49', '2026-04-13 09:16:49');
INSERT INTO "order_status_histories" ("id", "order_id", "old_status", "new_status", "changed_by", "actor_role", "reason", "metadata", "created_at", "updated_at") VALUES (5, 3, 'pending', 'packing', 1, 'admin', 'Demo status update', NULL, '2026-04-13 15:16:49', '2026-04-13 15:16:49');
INSERT INTO "order_status_histories" ("id", "order_id", "old_status", "new_status", "changed_by", "actor_role", "reason", "metadata", "created_at", "updated_at") VALUES (6, 4, NULL, 'pending', 6, 'customer', 'Demo checkout', NULL, '2026-04-14 09:16:49', '2026-04-14 09:16:49');
INSERT INTO "order_status_histories" ("id", "order_id", "old_status", "new_status", "changed_by", "actor_role", "reason", "metadata", "created_at", "updated_at") VALUES (7, 4, 'pending', 'shipping', 1, 'admin', 'Demo status update', NULL, '2026-04-14 15:16:49', '2026-04-14 15:16:49');
INSERT INTO "order_status_histories" ("id", "order_id", "old_status", "new_status", "changed_by", "actor_role", "reason", "metadata", "created_at", "updated_at") VALUES (8, 5, NULL, 'pending', 6, 'customer', 'Demo checkout', NULL, '2026-04-15 09:16:49', '2026-04-15 09:16:49');
INSERT INTO "order_status_histories" ("id", "order_id", "old_status", "new_status", "changed_by", "actor_role", "reason", "metadata", "created_at", "updated_at") VALUES (9, 5, 'pending', 'delivered', 1, 'admin', 'Demo status update', NULL, '2026-04-15 15:16:49', '2026-04-15 15:16:49');
INSERT INTO "order_status_histories" ("id", "order_id", "old_status", "new_status", "changed_by", "actor_role", "reason", "metadata", "created_at", "updated_at") VALUES (10, 6, NULL, 'pending', 6, 'customer', 'Demo checkout', NULL, '2026-04-16 09:16:49', '2026-04-16 09:16:49');
INSERT INTO "order_status_histories" ("id", "order_id", "old_status", "new_status", "changed_by", "actor_role", "reason", "metadata", "created_at", "updated_at") VALUES (11, 6, 'pending', 'completed', 1, 'admin', 'Demo status update', NULL, '2026-04-16 15:16:49', '2026-04-16 15:16:49');
INSERT INTO "order_status_histories" ("id", "order_id", "old_status", "new_status", "changed_by", "actor_role", "reason", "metadata", "created_at", "updated_at") VALUES (12, 7, NULL, 'pending', 6, 'customer', 'Demo checkout', NULL, '2026-04-17 09:16:50', '2026-04-17 09:16:50');
INSERT INTO "order_status_histories" ("id", "order_id", "old_status", "new_status", "changed_by", "actor_role", "reason", "metadata", "created_at", "updated_at") VALUES (13, 7, 'pending', 'cancelled', 1, 'admin', 'Demo status update', NULL, '2026-04-17 15:16:50', '2026-04-17 15:16:50');
INSERT INTO "order_status_histories" ("id", "order_id", "old_status", "new_status", "changed_by", "actor_role", "reason", "metadata", "created_at", "updated_at") VALUES (14, 8, NULL, 'pending', 6, 'customer', 'Demo checkout', NULL, '2026-04-18 09:16:50', '2026-04-18 09:16:50');
INSERT INTO "order_status_histories" ("id", "order_id", "old_status", "new_status", "changed_by", "actor_role", "reason", "metadata", "created_at", "updated_at") VALUES (15, 8, 'pending', 'returned', 1, 'admin', 'Demo status update', NULL, '2026-04-18 15:16:50', '2026-04-18 15:16:50');

-- Data for table orders
INSERT INTO "orders" ("id", "user_id", "start_date", "end_date", "total_amount", "status", "created_at", "updated_at", "address", "rental_subtotal", "deposit_total", "insurance_fee", "shipping_fee", "discount_total", "pricing_snapshot", "paid_at", "completed_at", "cancelled_at", "returned_at", "refunded_at") VALUES (1, 6, '2026-04-13 00:00:00', '2026-04-14 00:00:00', 752000, 'pending', '2026-04-11 09:16:49', '2026-04-11 09:16:49', '227 Nguyen Van Cu, Quan 5, TP.HCM', 240000, 500000, 12000, 0, 0, NULL, NULL, NULL, NULL, NULL, NULL);
INSERT INTO "orders" ("id", "user_id", "start_date", "end_date", "total_amount", "status", "created_at", "updated_at", "address", "rental_subtotal", "deposit_total", "insurance_fee", "shipping_fee", "discount_total", "pricing_snapshot", "paid_at", "completed_at", "cancelled_at", "returned_at", "refunded_at") VALUES (2, 6, '2026-04-14 00:00:00', '2026-04-16 00:00:00', 2734000, 'confirmed', '2026-04-12 09:16:49', '2026-04-12 09:16:49', '227 Nguyen Van Cu, Quan 5, TP.HCM', 1080000, 1600000, 54000, 0, 0, NULL, NULL, NULL, NULL, NULL, NULL);
INSERT INTO "orders" ("id", "user_id", "start_date", "end_date", "total_amount", "status", "created_at", "updated_at", "address", "rental_subtotal", "deposit_total", "insurance_fee", "shipping_fee", "discount_total", "pricing_snapshot", "paid_at", "completed_at", "cancelled_at", "returned_at", "refunded_at") VALUES (3, 6, '2026-04-15 00:00:00', '2026-04-18 00:00:00', 2550000, 'packing', '2026-04-13 09:16:49', '2026-04-13 09:16:49', '227 Nguyen Van Cu, Quan 5, TP.HCM', 1000000, 1500000, 50000, 0, 0, NULL, NULL, NULL, NULL, NULL, NULL);
INSERT INTO "orders" ("id", "user_id", "start_date", "end_date", "total_amount", "status", "created_at", "updated_at", "address", "rental_subtotal", "deposit_total", "insurance_fee", "shipping_fee", "discount_total", "pricing_snapshot", "paid_at", "completed_at", "cancelled_at", "returned_at", "refunded_at") VALUES (4, 6, '2026-04-16 00:00:00', '2026-04-17 00:00:00', 936000, 'shipping', '2026-04-14 09:16:49', '2026-04-14 09:16:49', '227 Nguyen Van Cu, Quan 5, TP.HCM', 320000, 600000, 16000, 0, 0, NULL, NULL, NULL, NULL, NULL, NULL);
INSERT INTO "orders" ("id", "user_id", "start_date", "end_date", "total_amount", "status", "created_at", "updated_at", "address", "rental_subtotal", "deposit_total", "insurance_fee", "shipping_fee", "discount_total", "pricing_snapshot", "paid_at", "completed_at", "cancelled_at", "returned_at", "refunded_at") VALUES (5, 6, '2026-04-17 00:00:00', '2026-04-19 00:00:00', 3102500, 'delivered', '2026-04-15 09:16:49', '2026-04-15 09:16:49', '227 Nguyen Van Cu, Quan 5, TP.HCM', 1050000, 2000000, 52500, 0, 0, NULL, '2026-04-15 09:16:49', NULL, NULL, NULL, NULL);
INSERT INTO "orders" ("id", "user_id", "start_date", "end_date", "total_amount", "status", "created_at", "updated_at", "address", "rental_subtotal", "deposit_total", "insurance_fee", "shipping_fee", "discount_total", "pricing_snapshot", "paid_at", "completed_at", "cancelled_at", "returned_at", "refunded_at") VALUES (6, 6, '2026-04-18 00:00:00', '2026-04-21 00:00:00', 3210000, 'completed', '2026-04-16 09:16:49', '2026-04-16 09:16:49', '227 Nguyen Van Cu, Quan 5, TP.HCM', 1200000, 2000000, 60000, 0, 50000, NULL, '2026-04-16 09:16:49', '2026-04-20 09:16:49', NULL, NULL, NULL);
INSERT INTO "orders" ("id", "user_id", "start_date", "end_date", "total_amount", "status", "created_at", "updated_at", "address", "rental_subtotal", "deposit_total", "insurance_fee", "shipping_fee", "discount_total", "pricing_snapshot", "paid_at", "completed_at", "cancelled_at", "returned_at", "refunded_at") VALUES (7, 6, '2026-04-19 00:00:00', '2026-04-20 00:00:00', 752000, 'cancelled', '2026-04-17 09:16:50', '2026-04-17 09:16:50', '227 Nguyen Van Cu, Quan 5, TP.HCM', 240000, 500000, 12000, 0, 0, NULL, NULL, NULL, '2026-04-18 09:16:50', NULL, NULL);
INSERT INTO "orders" ("id", "user_id", "start_date", "end_date", "total_amount", "status", "created_at", "updated_at", "address", "rental_subtotal", "deposit_total", "insurance_fee", "shipping_fee", "discount_total", "pricing_snapshot", "paid_at", "completed_at", "cancelled_at", "returned_at", "refunded_at") VALUES (8, 6, '2026-04-20 00:00:00', '2026-04-22 00:00:00', 2734000, 'returned', '2026-04-18 09:16:50', '2026-04-18 09:16:50', '227 Nguyen Van Cu, Quan 5, TP.HCM', 1080000, 1600000, 54000, 0, 0, NULL, '2026-04-18 09:16:50', NULL, NULL, '2026-04-23 09:16:50', NULL);

-- Data for table payments
INSERT INTO "payments" ("id", "order_id", "payment_method", "amount", "status", "created_at", "updated_at", "paid_at", "refunded_at") VALUES (1, 1, 'cash', 752000, 'pending', '2026-04-11 09:16:49', '2026-04-11 09:16:49', NULL, NULL);
INSERT INTO "payments" ("id", "order_id", "payment_method", "amount", "status", "created_at", "updated_at", "paid_at", "refunded_at") VALUES (2, 2, 'card', 2734000, 'pending', '2026-04-12 09:16:49', '2026-04-12 09:16:49', NULL, NULL);
INSERT INTO "payments" ("id", "order_id", "payment_method", "amount", "status", "created_at", "updated_at", "paid_at", "refunded_at") VALUES (3, 3, 'cash', 2550000, 'pending', '2026-04-13 09:16:49', '2026-04-13 09:16:49', NULL, NULL);
INSERT INTO "payments" ("id", "order_id", "payment_method", "amount", "status", "created_at", "updated_at", "paid_at", "refunded_at") VALUES (4, 4, 'card', 936000, 'pending', '2026-04-14 09:16:49', '2026-04-14 09:16:49', NULL, NULL);
INSERT INTO "payments" ("id", "order_id", "payment_method", "amount", "status", "created_at", "updated_at", "paid_at", "refunded_at") VALUES (5, 5, 'cash', 3102500, 'completed', '2026-04-15 09:16:49', '2026-04-15 09:16:49', '2026-04-15 09:16:49', NULL);
INSERT INTO "payments" ("id", "order_id", "payment_method", "amount", "status", "created_at", "updated_at", "paid_at", "refunded_at") VALUES (6, 6, 'card', 3210000, 'completed', '2026-04-16 09:16:49', '2026-04-16 09:16:49', '2026-04-16 09:16:49', NULL);
INSERT INTO "payments" ("id", "order_id", "payment_method", "amount", "status", "created_at", "updated_at", "paid_at", "refunded_at") VALUES (7, 7, 'cash', 752000, 'pending', '2026-04-17 09:16:50', '2026-04-17 09:16:50', NULL, NULL);
INSERT INTO "payments" ("id", "order_id", "payment_method", "amount", "status", "created_at", "updated_at", "paid_at", "refunded_at") VALUES (8, 8, 'card', 2734000, 'completed', '2026-04-18 09:16:50', '2026-04-18 09:16:50', '2026-04-18 09:16:50', NULL);

-- Data for table personal_access_tokens
INSERT INTO "personal_access_tokens" ("id", "tokenable_type", "tokenable_id", "name", "token", "abilities", "last_used_at", "expires_at", "created_at", "updated_at") VALUES (1, 'App\Models\User', 1, 'auth_token', '07e6cdf30615c88c907f8841c52b2804b621af29cb3d1c804ddd0e94b16f9ce2', '["*"]', '2026-04-17 07:38:23', NULL, '2026-04-17 07:32:28', '2026-04-17 07:38:23');
INSERT INTO "personal_access_tokens" ("id", "tokenable_type", "tokenable_id", "name", "token", "abilities", "last_used_at", "expires_at", "created_at", "updated_at") VALUES (2, 'App\Models\User', 6, 'auth_token', '2f224ce4e805226355ff1883c98672fdb0d7a1faa050f3f8fe85f56cc32623cd', '["*"]', '2026-04-25 09:24:07', NULL, '2026-04-25 09:21:51', '2026-04-25 09:24:07');
INSERT INTO "personal_access_tokens" ("id", "tokenable_type", "tokenable_id", "name", "token", "abilities", "last_used_at", "expires_at", "created_at", "updated_at") VALUES (3, 'App\Models\User', 1, 'auth_token', '58679b454fbd43410ff4ccf3beaaccbdd5e27f4042039c96dc597a2d532b4bd7', '["*"]', '2026-04-25 09:34:48', NULL, '2026-04-25 09:24:55', '2026-04-25 09:34:48');
INSERT INTO "personal_access_tokens" ("id", "tokenable_type", "tokenable_id", "name", "token", "abilities", "last_used_at", "expires_at", "created_at", "updated_at") VALUES (4, 'App\Models\User', 6, 'auth_token', 'fffe41e668ea3cb479872f1233044770b230de148f2ae69dcc0ea667bdf1c8f6', '["*"]', NULL, NULL, '2026-04-25 09:30:29', '2026-04-25 09:30:29');
INSERT INTO "personal_access_tokens" ("id", "tokenable_type", "tokenable_id", "name", "token", "abilities", "last_used_at", "expires_at", "created_at", "updated_at") VALUES (5, 'App\Models\User', 6, 'auth_token', '6b7b9411146cc097a7dda9a22df57be17fa30a207225b8d90ec2167a47ac93ee', '["*"]', NULL, NULL, '2026-04-25 09:31:02', '2026-04-25 09:31:02');
INSERT INTO "personal_access_tokens" ("id", "tokenable_type", "tokenable_id", "name", "token", "abilities", "last_used_at", "expires_at", "created_at", "updated_at") VALUES (6, 'App\Models\User', 6, 'auth_token', '60d05753ad137ea876a4c077f14fd67d2a2ec04d387199a3d963775ce0445ec4', '["*"]', '2026-04-25 09:31:19', NULL, '2026-04-25 09:31:18', '2026-04-25 09:31:19');
INSERT INTO "personal_access_tokens" ("id", "tokenable_type", "tokenable_id", "name", "token", "abilities", "last_used_at", "expires_at", "created_at", "updated_at") VALUES (7, 'App\Models\User', 6, 'auth_token', '5d119673929089a1ea57ddabab2feba6e8a4ccec4d66f4ab3f213500e3993535', '["*"]', '2026-04-25 09:31:30', NULL, '2026-04-25 09:31:29', '2026-04-25 09:31:30');
INSERT INTO "personal_access_tokens" ("id", "tokenable_type", "tokenable_id", "name", "token", "abilities", "last_used_at", "expires_at", "created_at", "updated_at") VALUES (8, 'App\Models\User', 6, 'auth_token', '2064de91896a888283eca24319ea8f80f2d17e6424c4b4bac26982526d65529e', '["*"]', '2026-04-25 09:31:54', NULL, '2026-04-25 09:31:54', '2026-04-25 09:31:54');
INSERT INTO "personal_access_tokens" ("id", "tokenable_type", "tokenable_id", "name", "token", "abilities", "last_used_at", "expires_at", "created_at", "updated_at") VALUES (9, 'App\Models\User', 6, 'auth_token', 'c32265b5c383e24d6b8d3b2c4e5797c6bb7dcacc8363dd14009c27e54d4737f9', '["*"]', '2026-04-25 09:32:06', NULL, '2026-04-25 09:32:05', '2026-04-25 09:32:06');
INSERT INTO "personal_access_tokens" ("id", "tokenable_type", "tokenable_id", "name", "token", "abilities", "last_used_at", "expires_at", "created_at", "updated_at") VALUES (10, 'App\Models\User', 6, 'auth_token', 'bf550f5c66dc22edabf874199ec93e4299d07f6d434b4f73a8f43a53f4d11a46', '["*"]', '2026-04-25 09:32:18', NULL, '2026-04-25 09:32:18', '2026-04-25 09:32:18');
INSERT INTO "personal_access_tokens" ("id", "tokenable_type", "tokenable_id", "name", "token", "abilities", "last_used_at", "expires_at", "created_at", "updated_at") VALUES (11, 'App\Models\User', 6, 'auth_token', 'b2f068aa969902059eba2e07e9545164521d1a349cf20f9329c46335f6945c47', '["*"]', '2026-04-25 09:33:03', NULL, '2026-04-25 09:33:02', '2026-04-25 09:33:03');

-- Data for table products
INSERT INTO "products" ("id", "name", "slug", "description", "price", "stock", "image_url", "images", "status", "category_id", "created_at", "updated_at", "shop_id", "deposit_amount") VALUES (1, 'Lều Naturehike Cloud Up 2', 'leu-naturehike-cloud-up-2', 'Lều siêu nhẹ 2 người, chống nước 3000mm, trọng lượng chỉ 1.5kg. Phù hợp trekking và camping nhẹ.', 120000, 8, 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=600', '["https:\/\/images.unsplash.com\/photo-1504280390367-361c6d9f38f4?w=600"]', 'available', 1, '2026-04-17 07:24:03', '2026-04-17 07:24:03', 4, 500000);
INSERT INTO "products" ("id", "name", "slug", "description", "price", "stock", "image_url", "images", "status", "category_id", "created_at", "updated_at", "shop_id", "deposit_amount") VALUES (2, 'Lều Coleman Sundome 4', 'leu-coleman-sundome-4', 'Lều gia đình 4 người, khung nhôm chắc chắn, chống mưa tốt. Lý tưởng cho camping cuối tuần.', 180000, 5, 'https://images.unsplash.com/photo-1478827536114-da961b7f86d2?w=600', '["https:\/\/images.unsplash.com\/photo-1478827536114-da961b7f86d2?w=600"]', 'available', 1, '2026-04-17 07:24:03', '2026-04-17 07:24:03', 4, 800000);
INSERT INTO "products" ("id", "name", "slug", "description", "price", "stock", "image_url", "images", "status", "category_id", "created_at", "updated_at", "shop_id", "deposit_amount") VALUES (3, 'Lều MSR Hubba Hubba NX 2', 'leu-msr-hubba-hubba-nx-2', 'Lều cao cấp 2 người, siêu nhẹ 1.54kg, 2 cửa 2 vestibule. Dành cho trekking chuyên nghiệp.', 250000, 3, 'https://images.unsplash.com/photo-1537905569824-f89f14cceb68?w=600', '["https:\/\/images.unsplash.com\/photo-1537905569824-f89f14cceb68?w=600"]', 'available', 1, '2026-04-17 07:24:03', '2026-04-17 07:24:03', 2, 1500000);
INSERT INTO "products" ("id", "name", "slug", "description", "price", "stock", "image_url", "images", "status", "category_id", "created_at", "updated_at", "shop_id", "deposit_amount") VALUES (4, 'Tarp DD Hammocks 3x3m', 'tarp-dd-hammocks-3x3m', 'Tarp đa năng kích thước 3x3m, vải Ripstop chống nước. Dùng che nắng mưa hoặc làm shelter.', 80000, 12, 'https://images.unsplash.com/photo-1510312305653-8ed496efae75?w=600', '["https:\/\/images.unsplash.com\/photo-1510312305653-8ed496efae75?w=600"]', 'available', 1, '2026-04-17 07:24:03', '2026-04-17 07:24:03', 4, 300000);
INSERT INTO "products" ("id", "name", "slug", "description", "price", "stock", "image_url", "images", "status", "category_id", "created_at", "updated_at", "shop_id", "deposit_amount") VALUES (5, 'Lều Camping 8 Người Decathlon', 'leu-camping-8-nguoi-decathlon', 'Lều nhóm lớn 8 người, 3 phòng ngủ riêng biệt, phòng khách rộng. Hoàn hảo cho nhóm bạn hay gia đình.', 350000, 2, 'https://images.unsplash.com/photo-1563299796-17596ed6b017?w=600', '["https:\/\/images.unsplash.com\/photo-1563299796-17596ed6b017?w=600"]', 'available', 1, '2026-04-17 07:24:03', '2026-04-17 07:24:03', 4, 2000000);
INSERT INTO "products" ("id", "name", "slug", "description", "price", "stock", "image_url", "images", "status", "category_id", "created_at", "updated_at", "shop_id", "deposit_amount") VALUES (6, 'Ba lô Osprey Atmos AG 65L', 'ba-lo-osprey-atmos-ag-65l', 'Ba lô trekking cao cấp 65L, hệ thống Anti-Gravity thoáng lưng, nhiều ngăn tiện dụng.', 150000, 6, 'https://images.unsplash.com/photo-1622260614153-03223fb72052?w=600', '["https:\/\/images.unsplash.com\/photo-1622260614153-03223fb72052?w=600"]', 'available', 2, '2026-04-17 07:24:03', '2026-04-17 07:24:03', 2, 1000000);
INSERT INTO "products" ("id", "name", "slug", "description", "price", "stock", "image_url", "images", "status", "category_id", "created_at", "updated_at", "shop_id", "deposit_amount") VALUES (7, 'Ba lô Deuter Aircontact 40+10L', 'ba-lo-deuter-aircontact-4010l', 'Ba lô 50L cho chuyến đi 2-3 ngày, hệ thống thoáng khí Aircontact, có áo mưa đi kèm.', 100000, 10, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600', '["https:\/\/images.unsplash.com\/photo-1553062407-98eeb64c6a62?w=600"]', 'available', 2, '2026-04-17 07:24:03', '2026-04-17 07:24:03', 4, 600000);
INSERT INTO "products" ("id", "name", "slug", "description", "price", "stock", "image_url", "images", "status", "category_id", "created_at", "updated_at", "shop_id", "deposit_amount") VALUES (8, 'Túi ngủ Naturehike CW280', 'tui-ngu-naturehike-cw280', 'Túi ngủ lông vũ, chịu lạnh đến 5°C, nặng chỉ 680g. Nhỏ gọn khi cuộn lại.', 60000, 15, 'https://images.unsplash.com/photo-1445308394109-4ec2920981b1?w=600', '["https:\/\/images.unsplash.com\/photo-1445308394109-4ec2920981b1?w=600"]', 'available', 2, '2026-04-17 07:24:03', '2026-04-17 07:24:03', 2, 200000);
INSERT INTO "products" ("id", "name", "slug", "description", "price", "stock", "image_url", "images", "status", "category_id", "created_at", "updated_at", "shop_id", "deposit_amount") VALUES (9, 'Túi chống nước Sea to Summit 20L', 'tui-chong-nuoc-sea-to-summit-20l', 'Túi khô chống nước 20L, lý tưởng cho kayak, cắm trại mưa, rafting.', 35000, 20, 'https://images.unsplash.com/photo-1501555088652-021faa106b9b?w=600', '["https:\/\/images.unsplash.com\/photo-1501555088652-021faa106b9b?w=600"]', 'available', 2, '2026-04-17 07:24:03', '2026-04-17 07:24:03', 5, 150000);
INSERT INTO "products" ("id", "name", "slug", "description", "price", "stock", "image_url", "images", "status", "category_id", "created_at", "updated_at", "shop_id", "deposit_amount") VALUES (10, 'Bếp gas mini Kovea Spider', 'bep-gas-mini-kovea-spider', 'Bếp gas đầu xoay gọn nhẹ, công suất 2800W, phù hợp nấu ăn dã ngoại cho 2-4 người.', 50000, 12, 'https://images.unsplash.com/photo-1510672981848-a1c4f1cb5ccf?w=600', '["https:\/\/images.unsplash.com\/photo-1510672981848-a1c4f1cb5ccf?w=600"]', 'available', 3, '2026-04-17 07:24:03', '2026-04-17 07:24:03', 3, 300000);
INSERT INTO "products" ("id", "name", "slug", "description", "price", "stock", "image_url", "images", "status", "category_id", "created_at", "updated_at", "shop_id", "deposit_amount") VALUES (11, 'Bộ nồi camping Fire-Maple 4-5 người', 'bo-noi-camping-fire-maple-4-5-nguoi', 'Bộ nồi nhôm anodized gồm 2 nồi + 1 chảo + bát, phù hợp nhóm 4-5 người.', 45000, 8, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600', '["https:\/\/images.unsplash.com\/photo-1414235077428-338989a2e8c0?w=600"]', 'available', 3, '2026-04-17 07:24:03', '2026-04-17 07:24:03', 3, 200000);
INSERT INTO "products" ("id", "name", "slug", "description", "price", "stock", "image_url", "images", "status", "category_id", "created_at", "updated_at", "shop_id", "deposit_amount") VALUES (12, 'Thùng giữ lạnh Coleman 28L', 'thung-giu-lanh-coleman-28l', 'Thùng giữ lạnh 28 lít, giữ đá đến 3 ngày. Có bánh xe và tay kéo tiện di chuyển.', 70000, 6, 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600', '["https:\/\/images.unsplash.com\/photo-1571019613454-1cb2f99b2d8b?w=600"]', 'available', 3, '2026-04-17 07:24:03', '2026-04-17 07:24:03', 3, 400000);
INSERT INTO "products" ("id", "name", "slug", "description", "price", "stock", "image_url", "images", "status", "category_id", "created_at", "updated_at", "shop_id", "deposit_amount") VALUES (13, 'Bình lọc nước Sawyer Squeeze', 'binh-loc-nuoc-sawyer-squeeze', 'Bình lọc nước di động, lọc 99.99% vi khuẩn, dùng suối hoặc sông. Cần thiết cho trekking xa.', 40000, 10, 'https://images.unsplash.com/photo-1525385444278-50f5f04c1dfa?w=600', '["https:\/\/images.unsplash.com\/photo-1525385444278-50f5f04c1dfa?w=600"]', 'available', 3, '2026-04-17 07:24:03', '2026-04-17 07:24:03', 3, 250000);
INSERT INTO "products" ("id", "name", "slug", "description", "price", "stock", "image_url", "images", "status", "category_id", "created_at", "updated_at", "shop_id", "deposit_amount") VALUES (14, 'Đèn lều Ledlenser ML6', 'den-leu-ledlenser-ml6', 'Đèn lều 750 lumen, sạc USB-C, có thể treo hoặc đặt bàn. Pin 200 giờ ở chế độ thấp.', 40000, 15, 'https://images.unsplash.com/photo-1510312305653-8ed496efae75?w=600', '["https:\/\/images.unsplash.com\/photo-1510312305653-8ed496efae75?w=600"]', 'available', 4, '2026-04-17 07:24:03', '2026-04-17 07:24:03', 4, 200000);
INSERT INTO "products" ("id", "name", "slug", "description", "price", "stock", "image_url", "images", "status", "category_id", "created_at", "updated_at", "shop_id", "deposit_amount") VALUES (15, 'Đèn pin Fenix HM65R-DT', 'den-pin-fenix-hm65r-dt', 'Đèn đội đầu 1500 lumen, 2 bóng LED trắng + đỏ, chống nước IP68. Trail running và leo núi đêm.', 55000, 8, 'https://images.unsplash.com/photo-1541480601022-2308c0f02487?w=600', '["https:\/\/images.unsplash.com\/photo-1541480601022-2308c0f02487?w=600"]', 'available', 4, '2026-04-17 07:24:03', '2026-04-17 07:24:03', 3, 350000);
INSERT INTO "products" ("id", "name", "slug", "description", "price", "stock", "image_url", "images", "status", "category_id", "created_at", "updated_at", "shop_id", "deposit_amount") VALUES (16, 'Pin sạc EcoFlow River 2', 'pin-sac-ecoflow-river-2', 'Trạm sạc di động 256Wh, sạc nhanh 1 giờ, 6 cổng output. Sạc laptop, quạt, tủ lạnh mini.', 200000, 4, 'https://images.unsplash.com/photo-1609220136736-443140cffec6?w=600', '["https:\/\/images.unsplash.com\/photo-1609220136736-443140cffec6?w=600"]', 'available', 4, '2026-04-17 07:24:03', '2026-04-17 07:24:03', 4, 2000000);
INSERT INTO "products" ("id", "name", "slug", "description", "price", "stock", "image_url", "images", "status", "category_id", "created_at", "updated_at", "shop_id", "deposit_amount") VALUES (17, 'Tấm pin năng lượng mặt trời 60W', 'tam-pin-nang-luong-mat-troi-60w', 'Tấm pin solar gấp gọn 60W, sạc trực tiếp cho điện thoại hoặc trạm sạc. Camping off-grid.', 80000, 5, 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=600', '["https:\/\/images.unsplash.com\/photo-1508514177221-188b1cf16e9d?w=600"]', 'available', 4, '2026-04-17 07:24:03', '2026-04-17 07:24:03', 4, 500000);
INSERT INTO "products" ("id", "name", "slug", "description", "price", "stock", "image_url", "images", "status", "category_id", "created_at", "updated_at", "shop_id", "deposit_amount") VALUES (18, 'Đệm hơi tự bơm Thermarest NeoAir', 'dem-hoi-tu-bom-thermarest-neoair', 'Đệm hơi tự bơm R-value 4.2, cách nhiệt tốt, nhỏ gọn khi cuộn. Ngủ trên mọi địa hình.', 80000, 10, 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=600', '["https:\/\/images.unsplash.com\/photo-1504280390367-361c6d9f38f4?w=600"]', 'available', 5, '2026-04-17 07:24:03', '2026-04-17 07:24:03', 2, 400000);
INSERT INTO "products" ("id", "name", "slug", "description", "price", "stock", "image_url", "images", "status", "category_id", "created_at", "updated_at", "shop_id", "deposit_amount") VALUES (19, 'Võng Eno DoubleNest', 'vong-eno-doublenest', 'Võng đôi chịu tải 180kg, vải Nylon 70D thoáng mát. Kèm dây treo và carabiner.', 50000, 14, 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600', '["https:\/\/images.unsplash.com\/photo-1520250497591-112f2f40a3f4?w=600"]', 'available', 5, '2026-04-17 07:24:03', '2026-04-17 07:24:03', 4, 200000);
INSERT INTO "products" ("id", "name", "slug", "description", "price", "stock", "image_url", "images", "status", "category_id", "created_at", "updated_at", "shop_id", "deposit_amount") VALUES (20, 'Túi ngủ mùa đông -10°C', 'tui-ngu-mua-dong-10c', 'Túi ngủ lông vũ 800FP, chịu lạnh -10°C, nặng 1.2kg. Cho trekking mùa đông, leo núi cao.', 100000, 5, 'https://images.unsplash.com/photo-1445308394109-4ec2920981b1?w=600', '["https:\/\/images.unsplash.com\/photo-1445308394109-4ec2920981b1?w=600"]', 'available', 5, '2026-04-17 07:24:03', '2026-04-17 07:24:03', 4, 600000);
INSERT INTO "products" ("id", "name", "slug", "description", "price", "stock", "image_url", "images", "status", "category_id", "created_at", "updated_at", "shop_id", "deposit_amount") VALUES (21, 'Dao đa năng Victorinox Huntsman', 'dao-da-nang-victorinox-huntsman', 'Dao đa năng 15 chức năng: dao, kéo, cưa, mở nút chai, tuốc nơ vít. Swiss Made.', 30000, 12, 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600', '["https:\/\/images.unsplash.com\/photo-1586023492125-27b2c045efd7?w=600"]', 'available', 6, '2026-04-17 07:24:03', '2026-04-17 07:24:03', 4, 200000);
INSERT INTO "products" ("id", "name", "slug", "description", "price", "stock", "image_url", "images", "status", "category_id", "created_at", "updated_at", "shop_id", "deposit_amount") VALUES (22, 'Bộ sơ cứu First Aid Kit Pro', 'bo-so-cuu-first-aid-kit-pro', 'Bộ sơ cứu 120 món: băng gạc, thuốc sát trùng, kéo y tế, nẹp, chỉ khâu. Bắt buộc cho outdoor.', 25000, 20, 'https://images.unsplash.com/photo-1603398938378-e54eab446dde?w=600', '["https:\/\/images.unsplash.com\/photo-1603398938378-e54eab446dde?w=600"]', 'available', 6, '2026-04-17 07:24:03', '2026-04-17 07:24:03', 5, 100000);
INSERT INTO "products" ("id", "name", "slug", "description", "price", "stock", "image_url", "images", "status", "category_id", "created_at", "updated_at", "shop_id", "deposit_amount") VALUES (23, 'Gậy trekking Black Diamond Trail', 'gay-trekking-black-diamond-trail', 'Gậy trekking nhôm 3 khúc, điều chỉnh 63-140cm, tay cầm EVA foam. Giảm tải đầu gối.', 35000, 16, 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=600', '["https:\/\/images.unsplash.com\/photo-1551632811-561732d1e306?w=600"]', 'available', 6, '2026-04-17 07:24:03', '2026-04-17 07:24:03', 4, 200000);
INSERT INTO "products" ("id", "name", "slug", "description", "price", "stock", "image_url", "images", "status", "category_id", "created_at", "updated_at", "shop_id", "deposit_amount") VALUES (24, 'Ống nhòm Nikon Aculon 10x50', 'ong-nhom-nikon-aculon-10x50', 'Ống nhòm 10x50, field of view 6.5°, lớp phủ đa lớp. Xem chim, ngắm cảnh, thiên văn cơ bản.', 45000, 6, 'https://images.unsplash.com/photo-1502472584811-0a2f2feb8968?w=600', '["https:\/\/images.unsplash.com\/photo-1502472584811-0a2f2feb8968?w=600"]', 'available', 6, '2026-04-17 07:24:03', '2026-04-17 07:24:03', 3, 500000);
INSERT INTO "products" ("id", "name", "slug", "description", "price", "stock", "image_url", "images", "status", "category_id", "created_at", "updated_at", "shop_id", "deposit_amount") VALUES (25, 'Ghế xếp Helinox Chair One', 'ghe-xep-helinox-chair-one', 'Ghế gấp siêu nhẹ 960g, chịu tải 145kg, khung DAC nhôm. Setup trong 30 giây.', 60000, 18, 'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=600', '["https:\/\/images.unsplash.com\/photo-1523987355523-c7b5b0dd90a7?w=600"]', 'available', 7, '2026-04-17 07:24:03', '2026-04-17 07:24:03', 4, 300000);
INSERT INTO "products" ("id", "name", "slug", "description", "price", "stock", "image_url", "images", "status", "category_id", "created_at", "updated_at", "shop_id", "deposit_amount") VALUES (26, 'Bàn camping gấp nhôm 90cm', 'ban-camping-gap-nhom-90cm', 'Bàn gấp nhôm khung chắc, mặt bàn cuộn gọn, kích thước 90x53cm. Đủ cho 4 người ăn uống.', 50000, 10, 'https://images.unsplash.com/photo-1517824806704-9040b037703b?w=600', '["https:\/\/images.unsplash.com\/photo-1517824806704-9040b037703b?w=600"]', 'available', 7, '2026-04-17 07:24:03', '2026-04-17 07:24:03', 3, 250000);
INSERT INTO "products" ("id", "name", "slug", "description", "price", "stock", "image_url", "images", "status", "category_id", "created_at", "updated_at", "shop_id", "deposit_amount") VALUES (27, 'Bạt trải sàn Oxford 3x4m', 'bat-trai-san-oxford-3x4m', 'Bạt trải sàn vải Oxford 420D chống nước, kích thước 3x4m. Dùng trải dưới lều hoặc làm khu vực sinh hoạt.', 30000, 25, 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=600', '["https:\/\/images.unsplash.com\/photo-1476514525535-07fb3b4ae5f1?w=600"]', 'available', 7, '2026-04-17 07:24:03', '2026-04-17 07:24:03', 3, 100000);

-- Data for table promotion_targets
INSERT INTO "promotion_targets" ("id", "promotion_id", "target_type", "target_id", "created_at", "updated_at") VALUES (1, 1, 'category', 1, '2026-04-25 09:16:48', '2026-04-25 09:16:48');
INSERT INTO "promotion_targets" ("id", "promotion_id", "target_type", "target_id", "created_at", "updated_at") VALUES (2, 3, 'category', 3, '2026-04-25 09:16:48', '2026-04-25 09:16:48');
INSERT INTO "promotion_targets" ("id", "promotion_id", "target_type", "target_id", "created_at", "updated_at") VALUES (3, 4, 'product', 1, '2026-04-25 09:16:48', '2026-04-25 09:16:48');

-- Data for table promotions
INSERT INTO "promotions" ("id", "name", "code", "type", "value", "scope", "start_date", "end_date", "usage_limit", "per_user_limit", "min_order_value", "new_user_only", "status", "is_active", "created_at", "updated_at") VALUES (1, 'Giam 15% leu cuoi tuan', NULL, 'percent', 15, 'category', '2026-04-24 09:16:48', '2026-05-25 09:16:48', NULL, NULL, 0, 0, 'active', 1, '2026-04-25 09:16:48', '2026-04-25 09:16:48');
INSERT INTO "promotions" ("id", "name", "code", "type", "value", "scope", "start_date", "end_date", "usage_limit", "per_user_limit", "min_order_value", "new_user_only", "status", "is_active", "created_at", "updated_at") VALUES (2, 'Voucher CAMP50K', 'CAMP50K', 'fixed', 50000, 'all', '2026-04-24 09:16:48', '2026-06-09 09:16:48', 100, 2, 500000, 0, 'active', 1, '2026-04-25 09:16:48', '2026-04-25 09:16:48');
INSERT INTO "promotions" ("id", "name", "code", "type", "value", "scope", "start_date", "end_date", "usage_limit", "per_user_limit", "min_order_value", "new_user_only", "status", "is_active", "created_at", "updated_at") VALUES (3, 'Mua 1 tang 1 bo nau an', NULL, 'bogo', 1, 'category', '2026-04-24 09:16:48', '2026-05-09 09:16:48', NULL, NULL, 0, 0, 'active', 1, '2026-04-25 09:16:48', '2026-04-25 09:16:48');
INSERT INTO "promotions" ("id", "name", "code", "type", "value", "scope", "start_date", "end_date", "usage_limit", "per_user_limit", "min_order_value", "new_user_only", "status", "is_active", "created_at", "updated_at") VALUES (4, 'Flash sale leu Naturehike', NULL, 'fixed', 30000, 'product', '2026-04-25 07:16:48', '2026-04-25 17:16:48', 20, NULL, 0, 0, 'active', 1, '2026-04-25 09:16:48', '2026-04-25 09:16:48');

-- Data for table sessions
INSERT INTO "sessions" ("id", "user_id", "ip_address", "user_agent", "payload", "last_activity") VALUES ('ruwKaA3r0CH3zy4rpPMo7VIEb9NXkovEaV8G5ICn', NULL, '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/147.0.0.0 Safari/537.36 Edg/147.0.0.0', 'YTozOntzOjY6Il90b2tlbiI7czo0MDoiazBUNkJ5czU2TDhYN0ZhMVJZcWVjaTBBdEdtRUpJVW9XVmRCbU0zQSI7czo5OiJfcHJldmlvdXMiO2E6Mjp7czozOiJ1cmwiO3M6MjE6Imh0dHA6Ly8xMjcuMC4wLjE6ODAwMCI7czo1OiJyb3V0ZSI7Tjt9czo2OiJfZmxhc2giO2E6Mjp7czozOiJvbGQiO2E6MDp7fXM6MzoibmV3IjthOjA6e319fQ==', 1776411526);

-- Data for table users
INSERT INTO "users" ("id", "name", "email", "email_verified_at", "password", "remember_token", "created_at", "updated_at", "role", "stripe_id", "pm_type", "pm_last_four", "trial_ends_at", "address", "facebook_id", "avatar", "google_id") VALUES (1, 'Admin CampRent', 'admin@camprent.vn', NULL, '$2y$12$bn5rfn9J04Gs9U2VmeCwNeqUqe4ijMbizHvkPQVahAVvwK0QFBGhG', NULL, '2026-04-17 07:24:02', '2026-04-17 07:24:02', 'admin', NULL, NULL, NULL, NULL, 'Khu phố 6, P.Linh Trung, TP.Thủ Đức, TP.HCM', NULL, NULL, NULL);
INSERT INTO "users" ("id", "name", "email", "email_verified_at", "password", "remember_token", "created_at", "updated_at", "role", "stripe_id", "pm_type", "pm_last_four", "trial_ends_at", "address", "facebook_id", "avatar", "google_id") VALUES (2, 'Outdoor Sài Gòn', 'outdoor.saigon@camprent.vn', NULL, '$2y$12$06lch28/04Eyq4CMTGxL/uuJ0JKngvzXqjGdB5BQsvQ9MBexm2yk.', NULL, '2026-04-17 07:24:03', '2026-04-17 07:24:03', 'shop', NULL, NULL, NULL, NULL, '45 Nguyễn Trãi, Q1, TP.HCM', NULL, NULL, NULL);
INSERT INTO "users" ("id", "name", "email", "email_verified_at", "password", "remember_token", "created_at", "updated_at", "role", "stripe_id", "pm_type", "pm_last_four", "trial_ends_at", "address", "facebook_id", "avatar", "google_id") VALUES (3, 'Camp Đà Lạt Store', 'camp.dalat@camprent.vn', NULL, '$2y$12$3/axxB6D6Pa8Nn1Gen8xu.g9HNKLNd2WNf4DbMbLmGmzq5oG.667C', NULL, '2026-04-17 07:24:03', '2026-04-17 07:24:03', 'shop', NULL, NULL, NULL, NULL, '12 Phan Đình Phùng, Đà Lạt, Lâm Đồng', NULL, NULL, NULL);
INSERT INTO "users" ("id", "name", "email", "email_verified_at", "password", "remember_token", "created_at", "updated_at", "role", "stripe_id", "pm_type", "pm_last_four", "trial_ends_at", "address", "facebook_id", "avatar", "google_id") VALUES (4, 'Phượt Gear Hà Nội', 'phuot.hanoi@camprent.vn', NULL, '$2y$12$x/eHHgaYjNzY.D/Suo8PXOg5jrYeogs8vqJ.DdZvdALP8UVbWHrTO', NULL, '2026-04-17 07:24:03', '2026-04-17 07:24:03', 'shop', NULL, NULL, NULL, NULL, '88 Bạch Mai, Hai Bà Trưng, Hà Nội', NULL, NULL, NULL);
INSERT INTO "users" ("id", "name", "email", "email_verified_at", "password", "remember_token", "created_at", "updated_at", "role", "stripe_id", "pm_type", "pm_last_four", "trial_ends_at", "address", "facebook_id", "avatar", "google_id") VALUES (5, 'Adventure Hub Nha Trang', 'adventure.nhatrang@camprent.vn', NULL, '$2y$12$Rs0E6oFlCh.k9y5xGYr5senBfMgI8VOgvGW9CCm2dcPi.Jyivq5mC', NULL, '2026-04-17 07:24:03', '2026-04-17 07:24:03', 'shop', NULL, NULL, NULL, NULL, '23 Trần Phú, Nha Trang, Khánh Hòa', NULL, NULL, NULL);
INSERT INTO "users" ("id", "name", "email", "email_verified_at", "password", "remember_token", "created_at", "updated_at", "role", "stripe_id", "pm_type", "pm_last_four", "trial_ends_at", "address", "facebook_id", "avatar", "google_id") VALUES (6, 'Khách Hàng Demo', 'customer@camprent.vn', NULL, '$2y$12$lQl8rNmoAsh1RcTjRbCrJ.gOJq0zaaO8rRvx7vUTmh.JW4TdmMyCK', NULL, '2026-04-17 07:24:03', '2026-04-17 07:24:03', 'customer', NULL, NULL, NULL, NULL, '227 Nguyễn Văn Cừ, Q5, TP.HCM', NULL, NULL, NULL);

CREATE UNIQUE INDEX "categories_slug_unique" on "categories" ("slug");

CREATE UNIQUE INDEX "failed_jobs_uuid_unique" on "failed_jobs" ("uuid");

CREATE INDEX "jobs_queue_index" on "jobs" ("queue");

CREATE INDEX "notifications_user_read_created_index" on "internal_notifications" ("user_id", "read_at", "created_at");

CREATE INDEX "order_discounts_order_id_index" on "order_discounts" ("order_id");

CREATE INDEX "order_items_product_dates_index" on "order_items" ("product_id", "start_date", "end_date");

CREATE INDEX "order_status_histories_new_status_index" on "order_status_histories" ("new_status");

CREATE INDEX "order_status_histories_order_created_index" on "order_status_histories" ("order_id", "created_at");

CREATE INDEX "orders_completed_at_index" on "orders" ("completed_at");

CREATE INDEX "orders_paid_at_index" on "orders" ("paid_at");

CREATE INDEX "orders_status_created_at_index" on "orders" ("status", "created_at");

CREATE INDEX "payments_status_created_at_index" on "payments" ("status", "created_at");

CREATE INDEX "personal_access_tokens_expires_at_index" on "personal_access_tokens" ("expires_at");

CREATE UNIQUE INDEX "personal_access_tokens_token_unique" on "personal_access_tokens" ("token");

CREATE INDEX "personal_access_tokens_tokenable_type_tokenable_id_index" on "personal_access_tokens" ("tokenable_type", "tokenable_id");

CREATE INDEX "product_price_history_product_id_index" on "product_price_history" ("product_id");

CREATE UNIQUE INDEX "products_slug_unique" on "products" ("slug");

CREATE INDEX "promotion_targets_lookup_index" on "promotion_targets" ("target_type", "target_id");

CREATE UNIQUE INDEX "promotion_targets_unique" on "promotion_targets" ("promotion_id", "target_type", "target_id");

CREATE UNIQUE INDEX "promotion_usages_promotion_order_unique" on "promotion_usages" ("promotion_id", "order_id");

CREATE INDEX "promotion_usages_promotion_user_index" on "promotion_usages" ("promotion_id", "user_id");

CREATE INDEX "promotions_active_window_index" on "promotions" ("status", "is_active", "start_date", "end_date");

CREATE UNIQUE INDEX "promotions_code_unique" on "promotions" ("code");

CREATE INDEX "promotions_scope_status_index" on "promotions" ("scope", "status");

CREATE INDEX "reservations_order_status_index" on "inventory_reservations" ("order_id", "status");

CREATE INDEX "reservations_product_dates_status_index" on "inventory_reservations" ("product_id", "start_date", "end_date", "status");

CREATE INDEX "sessions_last_activity_index" on "sessions" ("last_activity");

CREATE INDEX "sessions_user_id_index" on "sessions" ("user_id");

CREATE UNIQUE INDEX "subscription_items_stripe_id_unique" on "subscription_items" ("stripe_id");

CREATE INDEX "subscription_items_subscription_id_stripe_price_index" on "subscription_items" ("subscription_id", "stripe_price");

CREATE UNIQUE INDEX "subscriptions_stripe_id_unique" on "subscriptions" ("stripe_id");

CREATE INDEX "subscriptions_user_id_stripe_status_index" on "subscriptions" ("user_id", "stripe_status");

CREATE UNIQUE INDEX "users_email_unique" on "users" ("email");

CREATE UNIQUE INDEX "users_google_id_unique" on "users" ("google_id");

CREATE INDEX "users_stripe_id_index" on "users" ("stripe_id");

COMMIT;
PRAGMA foreign_keys=ON;
