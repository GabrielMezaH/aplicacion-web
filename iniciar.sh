#!/usr/bin/env bash
set -e

export NVM_DIR="$HOME/.nvm"
if [ -s "$NVM_DIR/nvm.sh" ]; then
  . "$NVM_DIR/nvm.sh"
else
  echo "Instale nvm o use Node.js 18+ con npm en el PATH."
  exit 1
fi

ROOT="$(cd "$(dirname "$0")" && pwd)"

echo "→ Back-end http://localhost:3001 (Swagger: /api-docs)"
(cd "$ROOT/backend" && npm run dev) &
BACK_PID=$!

echo "→ Front-end http://localhost:5173"
(cd "$ROOT/frontend" && npm run dev) &
FRONT_PID=$!

trap 'kill $BACK_PID $FRONT_PID 2>/dev/null' EXIT INT TERM

echo ""
echo "Pulse Ctrl+C para detener ambos servidores."
wait
