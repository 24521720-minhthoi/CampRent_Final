#!/bin/sh
set -e

PORT="${PORT:-80}"

# Install dependencies if vendor/ doesn't exist
if [ ! -f /var/www/html/vendor/autoload.php ]; then
    echo "Installing composer dependencies..."
    composer install --no-interaction --no-dev --optimize-autoloader
fi

# Wait for MySQL to be ready
echo "Waiting for database to be ready..."
DB_HOST="${DB_HOST:-db}"
DB_PORT="${DB_PORT:-3306}"
DB_USER="${DB_USERNAME:-camprent_user}"
DB_PASS="${DB_PASSWORD:-camprent_password}"
DB_NAME="${DB_DATABASE:-camprent_db}"

until php -r "
try {
    \$pdo = new PDO('mysql:host=${DB_HOST};port=${DB_PORT};dbname=${DB_NAME}', '${DB_USER}', '${DB_PASS}');
    exit(0);
} catch (Exception \$e) {
    exit(1);
}
" 2>/dev/null; do
    echo "  Database not ready yet, retrying in 3s..."
    sleep 3
done
echo "Database is ready!"

php artisan config:clear >/dev/null 2>&1 || true
php artisan config:cache >/dev/null 2>&1 || true
php artisan route:cache >/dev/null 2>&1 || true
php artisan view:cache >/dev/null 2>&1 || true

echo "Running migrations..."
php artisan migrate --force

# Only seed if database is empty (tránh duplicate khi restart)
USER_COUNT=$(php artisan tinker --execute="echo App\Models\User::count();" 2>/dev/null | tr -d '\r\n' | tail -c 5)
if [ "$USER_COUNT" = "0" ] || [ -z "$USER_COUNT" ]; then
    echo "Seeding database with demo data..."
    php artisan db:seed --force
else
    echo "Database already has data (users: ${USER_COUNT}), skipping seed."
fi

echo "Starting PHP-FPM..."
php-fpm -D

echo "Starting Nginx..."
nginx -g "daemon off;"
