#!/usr/bin/env bash
set -euo pipefail

echo "🔧 Deploy script - build and run the Docker Compose stack"

if [ ! -f .env ]; then
  echo "Error: .env not found. Copy .env.example to .env and fill the secrets."
  exit 1
fi

echo "Building frontend and backend images..."
npm run docker:build

echo "Starting containers..."
npm run docker:start

echo "Deployment complete. Use 'npm run docker:logs' to view logs or 'npm run docker:stop' to stop containers."

echo "To run Post-deploy checks: ./scripts/check-deploy.sh"
