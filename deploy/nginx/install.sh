#!/usr/bin/env bash
# Installe deploy/nginx/pasquelin.com.conf sur le serveur, à lancer depuis la
# racine du dépôt :  bash deploy/nginx/install.sh
#
# Le fichier en place est sauvegardé ; si `nginx -t` refuse le nouveau, la
# sauvegarde est remise et nginx n'est pas rechargé. Le site ne s'arrête donc
# jamais, même sur une erreur de syntaxe.
set -euo pipefail
HOST=${1:-gosecure}
scp -q deploy/nginx/pasquelin.com.conf "$HOST:/tmp/pasquelin.com.conf"
ssh -t "$HOST" '
  set -e
  live=/etc/nginx/sites-available/pasquelin.com
  backup=$live.bak-$(date +%Y%m%d-%H%M%S)
  sudo cp "$live" "$backup"
  sudo cp /tmp/pasquelin.com.conf "$live"
  if sudo nginx -t; then
    sudo systemctl reload nginx
    echo "✔ nginx rechargé — sauvegarde : $backup"
  else
    sudo cp "$backup" "$live"
    echo "✘ nginx -t a refusé la config : ancienne version remise, rien rechargé." >&2
    exit 1
  fi
  rm -f /tmp/pasquelin.com.conf
'
