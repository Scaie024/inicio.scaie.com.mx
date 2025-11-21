#!/bin/bash
# Script para iniciar los contenedores Docker

echo "🚀 Starting Docker containers..."
docker-compose up -d

if [ $? -eq 0 ]; then
  echo "✅ Containers started successfully!"
  echo ""
  echo "📊 Container status:"
  docker-compose ps
  echo ""
  echo "🌐 Application available at: http://localhost:3003"
  echo "🔗 Cloudflare Tunnel: https://inicio.scaie.com.mx"
else
  echo "❌ Failed to start containers"
  exit 1
fi
