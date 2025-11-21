#!/bin/bash
# Script para construir y ejecutar en producción

echo "🏗️  Building and running scAIe in production mode..."

# Build Docker images
./scripts/docker-build.sh

if [ $? -ne 0 ]; then
  echo "❌ Build failed, aborting..."
  exit 1
fi

# Start containers
./scripts/docker-start.sh

echo ""
echo "✅ scAIe is now running!"
echo "📝 View logs with: docker-compose logs -f"
