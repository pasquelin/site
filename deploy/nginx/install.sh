#!/usr/bin/env bash
# Installe deploy/nginx/<site>.conf sur le serveur, à lancer depuis la racine
# du dépôt :
#   bash deploy/nginx/install.sh                               # pasquelin.com
#   bash deploy/nginx/install.sh gosecure aidesktopstudio.com
#
# Le fichier en place est sauvegardé ; si `nginx -t` refuse le nouveau, la
# sauvegarde est remise et nginx n'est pas rechargé. Le site ne s'arrête donc
# jamais, même sur une erreur de syntaxe.
set -euo pipefail
HOST=${1:-gosecure}
SITE=${2:-pasquelin.com}
# Le nom part dans une commande distante : lettres, chiffres, points et tirets.
[[ $SITE =~ ^[a-z0-9.-]+$ ]] || { echo "✘ nom de site invalide : $SITE" >&2; exit 1; }
[ -f "deploy/nginx/$SITE.conf" ] || { echo "✘ deploy/nginx/$SITE.conf est introuvable." >&2; exit 1; }
scp -q "deploy/nginx/$SITE.conf" "$HOST:/tmp/$SITE.conf"
ssh -t "$HOST" "site=$SITE; "'
  set -e
  live=/etc/nginx/sites-available/$site
  backup=$live.bak-$(date +%Y%m%d-%H%M%S)
  sudo cp "$live" "$backup"
  sudo cp "/tmp/$site.conf" "$live"
  if sudo nginx -t; then
    sudo systemctl reload nginx
    echo "✔ nginx rechargé — sauvegarde : $backup"
  else
    sudo cp "$backup" "$live"
    echo "✘ nginx -t a refusé la config : ancienne version remise, rien rechargé." >&2
    exit 1
  fi
  rm -f "/tmp/$site.conf"
'
