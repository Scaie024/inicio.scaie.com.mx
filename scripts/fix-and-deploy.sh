#!/usr/bin/env bash
set -e

echo "🔧 Reparando entorno Docker..."

# 1. Limpiar contenedores y networks viejos
echo "🧹 Limpiando recursos viejos..."
docker-compose down --remove-orphans 2>/dev/null || true
docker-compose -f docker-compose.tunnel.yml down --remove-orphans 2>/dev/null || true

# 2. Eliminar imagen previa para forzar rebuild limpio
echo "🗑️ Eliminando imagen previa..."
docker rmi scaie-chat:latest 2>/dev/null || true

# 3. Reconstruir sin cache
echo "🔨 Reconstruyendo imagen (esto puede tardar unos minutos la primera vez)..."
docker build --no-cache -t scaie-chat:latest .

echo "✅ Build completado exitosamente."
echo "🚀 Iniciando deployment..."

# 4. Ejecutar script de deployment normal
bash scripts/deploy-anywhere.sh
