#!/bin/bash
# Rebuild every logo PNG and marketing/logo/AppIcon.icns from the SVGs.
# Needs Node (renders with resvg) and macOS iconutil.
set -euo pipefail
cd "$(dirname "$0")/../marketing/logo"

[ -d node_modules ] || npm ci --silent
node render.js

ICONSET="$(mktemp -d)/AppIcon.iconset"
mkdir -p "$ICONSET"
for s in 16 32 128 256 512; do
  cp "png/app-icon-$s.png" "$ICONSET/icon_${s}x${s}.png"
  cp "png/app-icon-$((s * 2)).png" "$ICONSET/icon_${s}x${s}@2x.png"
done
iconutil -c icns "$ICONSET" -o AppIcon.icns
rm -r "$(dirname "$ICONSET")"
echo "Wrote marketing/logo/AppIcon.icns"
