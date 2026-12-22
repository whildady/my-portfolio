#!/usr/bin/env bash
set -euo pipefail

DOMAIN="${1:-jimson.top}"
EMAIL="${2:-jimsonjohn014@gmail.com}"
DROPLET_IP="138.68.145.80"
NGINX_SITE="/etc/nginx/sites-available/portfolio"

export DEBIAN_FRONTEND=noninteractive

echo "==> Installing Certbot & Nginx plugin..."
apt-get update -y
apt-get install -y certbot python3-certbot-nginx

echo "==> Updating Nginx server_name for ${DOMAIN}..."
if [ -f "${NGINX_SITE}" ]; then
  sed -i "s|server_name .*;|server_name ${DOMAIN} www.${DOMAIN} ${DROPLET_IP};|" "${NGINX_SITE}"
  nginx -t
  systemctl reload nginx
else
  echo "ERROR: ${NGINX_SITE} not found. Run setup-droplet.sh first."
  exit 1
fi

echo "==> Checking DNS for ${DOMAIN} and www.${DOMAIN}..."
WWW_IP="$(getent ahostsv4 "www.${DOMAIN}" | awk '{print $1; exit}' || true)"

if [ "${WWW_IP}" = "${DROPLET_IP}" ]; then
  echo "==> Both ${DOMAIN} and www.${DOMAIN} point to ${DROPLET_IP}. Issuing SSL certificate for both..."
  certbot --nginx --non-interactive --agree-tos --redirect -m "${EMAIL}" -d "${DOMAIN}" -d "www.${DOMAIN}"
else
  echo "==> www.${DOMAIN} does not yet resolve to ${DROPLET_IP} (got: '${WWW_IP}'). Issuing SSL for ${DOMAIN} first..."
  certbot --nginx --non-interactive --agree-tos --redirect -m "${EMAIL}" -d "${DOMAIN}"
  echo "NOTE: Once www.${DOMAIN} A record points to ${DROPLET_IP}, re-run this script to cover www too."
fi

echo "==> Checking Certbot auto-renewal timer..."
systemctl list-timers | grep -i certbot || true

echo "==> Verifying HTTPS endpoint..."
curl -fsS "https://${DOMAIN}/api/status" && echo ""
echo "LIVE HTTPS URL: https://${DOMAIN}/"
