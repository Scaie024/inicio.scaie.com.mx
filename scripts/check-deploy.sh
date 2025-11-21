#!/usr/bin/env bash
set -euo pipefail

echo "🔎 Post-deploy checks for https://inicio.scaie.com.mx"

BASE_URL=${BASE_URL:-https://inicio.scaie.com.mx}

echo "1) Checking /api/health"
curl --fail -s -S "$BASE_URL/api/health" | jq .

echo "2) Creating identify to generate identifier_hash"
IDENTIFY_RES=$(curl --fail -s -X POST "$BASE_URL/api/identify" -H 'Content-Type: application/json' -d '{"name":"E2E Smoke","phone":"5512345678","acceptedTerms":true}')
echo "$IDENTIFY_RES" | jq .

HASH=$(echo "$IDENTIFY_RES" | jq -r '.identifier_hash')
ID=$(echo "$IDENTIFY_RES" | jq -r '.identifier')

if [ -z "$HASH" ] || [ "$HASH" == "null" ]; then
  echo "❌ identifier_hash not present, aborting"
  exit 1
fi

echo "3) Posting a widget conversation"
curl --fail -s -X POST "$BASE_URL/api/widget/conversations" -H 'Content-Type: application/json' -d "{\"visitor\":{\"identifier\":\"$ID\",\"identifier_hash\":\"$HASH\",\"name\":\"Smoke\"},\"message\":\"Smoke test from script\"}" | jq .

echo "4) Optional: run Playwright tests against $BASE_URL"
echo "If you have Playwright installed and node env ready, run: BASE_URL=$BASE_URL npx playwright test"

echo "✅ Post-deploy checks done."
