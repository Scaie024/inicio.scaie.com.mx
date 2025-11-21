#!/bin/bash
# Script para probar la aplicación localmente antes de Docker

echo "🧪 Testing scAIe Application Locally"
echo "===================================="
echo ""

# Check if dist exists
if [ ! -d "dist" ]; then
  echo "❌ dist folder not found. Building frontend..."
  npm run build
  if [ $? -ne 0 ]; then
    echo "❌ Frontend build failed!"
    exit 1
  fi
  echo "✅ Frontend built successfully"
fi

# Check if backend dependencies are installed
if [ ! -d "backend/node_modules" ]; then
  echo "📦 Installing backend dependencies..."
  cd backend && npm install && cd ..
fi

# Kill any existing process on port 3003
echo "🧹 Cleaning up port 3003..."
lsof -ti:3003 | xargs kill -9 2>/dev/null || true
sleep 1

# Start backend
echo "🚀 Starting backend server..."
node backend/index.js &
BACKEND_PID=$!

# Wait for server to start
sleep 3

# Test health endpoint
echo ""
echo "🏥 Testing health endpoint..."
HEALTH=$(curl -s http://localhost:3003/api/health)

if [ $? -eq 0 ]; then
  echo "✅ Health check passed:"
  echo "$HEALTH" | jq . 2>/dev/null || echo "$HEALTH"
else
  echo "❌ Health check failed!"
  kill $BACKEND_PID 2>/dev/null
  exit 1
fi

echo ""
echo "✅ Application is running!"
echo "📍 URL: http://localhost:3003"
echo "🛑 To stop: kill $BACKEND_PID"
echo ""
echo "Press Ctrl+C to stop the server..."

# Wait for Ctrl+C
trap "kill $BACKEND_PID 2>/dev/null; echo ''; echo '🛑 Server stopped'; exit 0" INT
wait $BACKEND_PID
