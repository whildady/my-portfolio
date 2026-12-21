#!/usr/bin/env bash
set -euo pipefail

APP_DIR="/var/www/portfolio"

echo "==> Pulling latest updates from GitHub..."
cd "${APP_DIR}"
git pull origin main

echo "==> Installing Python dependencies..."
"${APP_DIR}/backend/venv/bin/pip" install -r "${APP_DIR}/backend/requirements.txt"

echo "==> Fixing permissions & restarting services..."
chown -R www-data:www-data "${APP_DIR}"
if [ -f "${APP_DIR}/backend/.env" ]; then
  chmod 600 "${APP_DIR}/backend/.env"
fi

systemctl restart jimson-api
systemctl reload nginx

echo "==> Updated successfully!"
systemctl is-active jimson-api
systemctl is-active nginx
