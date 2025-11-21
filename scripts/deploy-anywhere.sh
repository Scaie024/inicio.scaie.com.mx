#!/usr/bin/env bash
set -euo pipefail

# =============================================================================
# scAIe Universal Deployment Script
# =============================================================================
# This script deploys scAIe Chat to any server environment
# Supports: Local, VPS, Cloud providers, with or without Cloudflare Tunnel
# =============================================================================

echo "🚀 scAIe Universal Deployment Script"
echo "===================================="
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if .env exists
if [ ! -f .env ]; then
  echo -e "${RED}❌ Error: .env not found${NC}"
  echo ""
  echo "Please create .env from .env.example:"
  echo "  cp .env.example .env"
  echo "  # Then edit .env with your secrets"
  echo ""
  exit 1
fi

echo -e "${GREEN}✅ Found .env${NC}"

# Load environment variables to check configuration
set -o allexport
source .env 2>/dev/null || true
set +o allexport

# =============================================================================
# Validate Required Environment Variables
# =============================================================================
echo ""
echo "📋 Validating configuration..."

REQUIRED_VARS=(
  "CHATWOOT_BASE_URL"
  "CHATWOOT_API_KEY"
  "CHATWOOT_ACCOUNT_ID"
  "CHATWOOT_INBOX_ID"
)

MISSING_VARS=()

for var in "${REQUIRED_VARS[@]}"; do
  if [ -z "${!var:-}" ]; then
    MISSING_VARS+=("$var")
  else
    echo -e "${GREEN}  ✓${NC} $var is set"
  fi
done

if [ ${#MISSING_VARS[@]} -gt 0 ]; then
  echo ""
  echo -e "${RED}❌ Missing required environment variables:${NC}"
  for var in "${MISSING_VARS[@]}"; do
    echo -e "${RED}   - $var${NC}"
  done
  echo ""
  echo "Please update your .env file"
  exit 1
fi

# =============================================================================
# Check Deployment Mode
# =============================================================================
echo ""
echo "🔍 Detecting deployment mode..."

USE_TUNNEL=false
COMPOSE_FILE="docker-compose.yml"

if [ -n "${CLOUDFLARE_TUNNEL_TOKEN:-}" ]; then
  echo -e "${GREEN}✓ Cloudflare Tunnel token detected${NC}"
  echo "  Will deploy with Cloudflare Tunnel (docker-compose.tunnel.yml)"
  USE_TUNNEL=true
  COMPOSE_FILE="docker-compose.tunnel.yml"
else
  echo -e "${YELLOW}ℹ Cloudflare Tunnel not configured${NC}"
  echo "  Will deploy basic mode (docker-compose.yml)"
  echo "  App will be available on port ${PORT:-3003}"
fi

# =============================================================================
# Build Docker Image
# =============================================================================
echo ""
echo "🔨 Building Docker image..."

if ! docker build -t scaie-chat:latest .; then
  echo -e "${RED}❌ Docker build failed${NC}"
  exit 1
fi

echo -e "${GREEN}✅ Docker image built successfully${NC}"

# =============================================================================
# Stop Existing Containers
# =============================================================================
echo ""
echo "🛑 Stopping existing containers (if any)..."

docker-compose -f "$COMPOSE_FILE" down 2>/dev/null || true

# =============================================================================
# Start Services
# =============================================================================
echo ""
echo "🚀 Starting services with $COMPOSE_FILE..."

if ! docker-compose -f "$COMPOSE_FILE" up -d; then
  echo -e "${RED}❌ Failed to start containers${NC}"
  exit 1
fi

# =============================================================================
# Wait for Health Check
# =============================================================================
echo ""
echo "⏳ Waiting for health check..."

MAX_RETRIES=30
RETRY_COUNT=0

while [ $RETRY_COUNT -lt $MAX_RETRIES ]; do
  if docker inspect scaie-chat --format='{{.State.Health.Status}}' 2>/dev/null | grep -q "healthy"; then
    echo -e "${GREEN}✅ Container is healthy!${NC}"
    break
  fi
  
  echo -n "."
  sleep 2
  RETRY_COUNT=$((RETRY_COUNT + 1))
done

if [ $RETRY_COUNT -eq $MAX_RETRIES ]; then
  echo -e "${RED}❌ Health check timeout${NC}"
  echo "Check logs with: docker logs scaie-chat"
  exit 1
fi

# =============================================================================
# Final Status
# =============================================================================
echo ""
echo "========================================" 
echo -e "${GREEN}✅ Deployment Complete!${NC}"
echo "========================================"
echo ""

if [ "$USE_TUNNEL" = true ]; then
  echo "🌐 Application accessible via Cloudflare Tunnel"
  echo "   URL: ${BASE_URL:-https://inicio.scaie.com.mx}"
else
  echo "🌐 Application running on:"
  echo "   Local: http://localhost:${PORT:-3003}"
  if command -v ip &> /dev/null; then
    LOCAL_IP=$(ip route get 1 | awk '{print $7}' | head -1)
    echo "   Network: http://$LOCAL_IP:${PORT:-3003}"
  fi
fi

echo ""
echo "📊 Container status:"
docker ps --filter "name=scaie"

echo ""
echo "📝 Useful commands:"
echo "   View logs:    docker logs -f scaie-chat"
echo "   Stop:         docker-compose -f $COMPOSE_FILE down"
echo "   Restart:      docker-compose -f $COMPOSE_FILE restart"
echo "   Health check: curl http://localhost:${PORT:-3003}/api/health"
echo ""
