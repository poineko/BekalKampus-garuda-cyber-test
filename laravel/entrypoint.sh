#!/bin/sh
set -e

# Hapus .env bawaan biar Laravel murni pake environment Docker Compose (PostgreSQL)
rm -f .env
php artisan config:clear

# Generate APP_KEY baru di runtime jika belum diset
if [ -z "$APP_KEY" ]; then
    export APP_KEY=$(php artisan key:generate --show --no-interaction)
fi

php artisan migrate --force --no-interaction

exec php artisan serve --host=0.0.0.0 --port=8000