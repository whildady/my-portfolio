#!/usr/bin/env bash
set -euo pipefail

SERVER_NAME="${1:-jimson.top www.jimson.top 138.68.145.80}"
APP_DIR="/var/www/portfolio"
REPO_URL="https://github.com/whildady/my-portfolio.git"

echo "==> Installing system dependencies..."
apt-get update -y
apt-get install -y nginx git python3-venv python3-pip ufw

echo "==> Cloning or updating repository in ${APP_DIR}..."
if [ -d "${APP_DIR}/.git" ]; then
  git -C "${APP_DIR}" fetch origin main
  git -C "${APP_DIR}" reset --hard origin/main
else
  rm -rf "${APP_DIR}"
  git clone "${REPO_URL}" "${APP_DIR}"
fi

echo "==> Setting up Python virtual environment..."
cd "${APP_DIR}/backend"
if [ ! -d "venv" ]; then
  python3 -m venv venv
fi
"${APP_DIR}/backend/venv/bin/pip" install --upgrade pip
"${APP_DIR}/backend/venv/bin/pip" install -r requirements.txt

echo "==> Ensuring systemd service (jimson-api.service)..."
cat >/etc/systemd/system/jimson-api.service <<EOF
[Unit]
Description=Jimson Portfolio Flask API (Gunicorn)
After=network.target

[Service]
User=www-data
Group=www-data
WorkingDirectory=${APP_DIR}/backend
Environment="PATH=${APP_DIR}/backend/venv/bin"
ExecStart=${APP_DIR}/backend/venv/bin/gunicorn --workers 2 --bind 127.0.0.1:5000 app:app
Restart=always
RestartSec=3

[Install]
WantedBy=multi-user.target
EOF

chown -R www-data:www-data "${APP_DIR}"
if [ -f "${APP_DIR}/backend/.env" ]; then
  chmod 600 "${APP_DIR}/backend/.env"
fi

systemctl daemon-reload
systemctl enable --now jimson-api
systemctl restart jimson-api

echo "==> Configuring Nginx (blocking /backend and dotfiles)..."
cat >/etc/nginx/sites-available/portfolio <<EOF
server {
    listen 80;
    listen [::]:80;
    server_name ${SERVER_NAME};

    root ${APP_DIR};
    index index.html;
    error_page 404 /404.html;

    # Block direct HTTP access to backend code, .env, and hidden dotfiles (.git, etc.)
    location ^~ /backend {
        deny all;
        return 404;
    }

    location ^~ /deploy {
        deny all;
        return 404;
    }

    location ~ /\. {
        deny all;
        return 404;
    }

    # Reverse proxy Flask API
    location /api/ {
        proxy_pass http://127.0.0.1:5000;
        proxy_http_version 1.1;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        proxy_read_timeout 30s;
    }

    # Static portfolio assets
    location / {
        try_files \$uri \$uri/ =404;
    }
}
EOF

ln -sf /etc/nginx/sites-available/portfolio /etc/nginx/sites-enabled/portfolio
rm -f /etc/nginx/sites-enabled/default
nginx -t
systemctl reload nginx

echo "==> Configuring UFW firewall..."
ufw allow OpenSSH
ufw allow 'Nginx Full'
ufw --force enable

echo "==> Deployment complete! Checking services..."
systemctl is-active jimson-api
systemctl is-active nginx
echo "Live URL: http://${SERVER_NAME}/"
