#!/usr/bin/env bash
set -euo pipefail

# =============================================================================
# Environment Validation Script for scAIe
# =============================================================================

echo "🔍 Validating .env configuration..."
echo ""

# Check if .env exists
if [ ! -f backend/.env ]; then
  echo "❌ backend/.env not found"
  echo "   Create it from: cp backend/.env.example backend/.env"
  exit 1
fi

# Load environment
set -o allexport
source backend/.env
set +o allexport

# Required variables
REQUIRED=(
  "CHATWOOT_BASE_URL:Chatwoot server URL"
  "CHATWOOT_API_KEY:Chatwoot API key"
  "CHATWOOT_ACCOUNT_ID:Chatwoot account ID"
  "CHATWOOT_INBOX_ID:Chatwoot inbox ID"
)

# Optional but recommended
OPTIONAL=(
  "CHATWOOT_INBOX_IDENTIFIER:For website widget"
  "CHATWOOT_IDENTITY_VALIDATION_KEY:For user verification"
  "ALLOWED_ORIGINS:CORS configuration"
  "PORT:Server port (default: 3003)"
)

ERRORS=0
WARNINGS=0

echo "✅ Required variables:"
for entry in "${REQUIRED[@]}"; do
  VAR_NAME="${entry%%:*}"
  VAR_DESC="${entry#*:}"
  
  if [ -z "${!VAR_NAME:-}" ]; then
    echo "   ❌ $VAR_NAME ($VAR_DESC) - MISSING"
    ERRORS=$((ERRORS + 1))
  else
    # Mask sensitive values
    VALUE="${!VAR_NAME}"
    if [[ "$VAR_NAME" == *"KEY"* || "$VAR_NAME" == *"TOKEN"* ]]; then
      DISPLAY_VALUE="${VALUE:0:10}..."
    else
      DISPLAY_VALUE="$VALUE"
    fi
    echo "   ✓ $VAR_NAME = $DISPLAY_VALUE"
  fi
done

echo ""
echo "ℹ️  Optional variables:"
for entry in "${OPTIONAL[@]}"; do
  VAR_NAME="${entry%%:*}"
  VAR_DESC="${entry#*:}"
  
  if [ -z "${!VAR_NAME:-}" ]; then
    echo "   ⚠ $VAR_NAME ($VAR_DESC) - not set"
    WARNINGS=$((WARNINGS + 1))
  else
    VALUE="${!VAR_NAME}"
    if [[ "$VAR_NAME" == *"KEY"* || "$VAR_NAME" == *"TOKEN"* ]]; then
      DISPLAY_VALUE="${!VAR_NAME:0:10}..."
    else
      DISPLAY_VALUE="$VALUE"
    fi
    echo "   ✓ $VAR_NAME = $DISPLAY_VALUE"
  fi
done

echo ""
echo "========================================" 

if [ $ERRORS -gt 0 ]; then
  echo "❌ Validation FAILED: $ERRORS required variable(s) missing"
  exit 1
else
  echo "✅ Validation PASSED"
  if [ $WARNINGS -gt 0 ]; then
    echo "⚠  $WARNINGS optional variable(s) not set (may cause issues)"
  fi
  exit 0
fi
