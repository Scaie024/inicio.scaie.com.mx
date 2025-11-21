#!/bin/zsh
# Script para iniciar Cloudflare Tunnel (usa config o tunnel name).

# Cargar .env si existe
if [ -f .env ]; then
  source .env
fi

if ! command -v cloudflared &> /dev/null; then
  echo "cloudflared no está instalado. Instala con: brew install cloudflare/cloudflare/cloudflared"
  exit 1
fi

# Preferir config en $HOME/.cloudflared/config.yml
if [ -f "$HOME/.cloudflared/config.yml" ]; then
  echo "Usando config en $HOME/.cloudflared/config.yml"
  cloudflared tunnel --config "$HOME/.cloudflared/config.yml" run
  exit $?
fi

# Si se definió un nombre de tunnel en env, úsalo
if [ -n "$TUNNEL_NAME" ]; then
  echo "Iniciando tunnel por nombre: $TUNNEL_NAME"
  cloudflared tunnel run "$TUNNEL_NAME"
  exit $?
fi

cat <<'EOF'
No se encontró configuración de Cloudflared.
Para exponer `localhost:3003` en `inicio.scaie.com.mx` sigue estos pasos (una sola vez):

1) Inicia sesión y autoriza:
   cloudflared login

2) Crea el tunnel (nombre: scaie-backend):
   cloudflared tunnel create scaie-backend
   # esto generará credenciales en ~/.cloudflared/<UUID>.json

3) Mapea el DNS de tu zona a ese tunnel:
   cloudflared tunnel route dns scaie-backend inicio.scaie.com.mx

4) Crea el config en ~/.cloudflared/config.yml con el tunnel UUID y el mapping:
   tunnel: <TUNNEL-UUID>
   credentials-file: $HOME/.cloudflared/<TUNNEL-UUID>.json
   ingress:
     - hostname: inicio.scaie.com.mx
       service: http://localhost:3003
     - service: http_status:404

5) Luego ejecuta este script de nuevo:
   ./scripts/start-tunnel.sh

EOF
exit 1
