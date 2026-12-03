#!/usr/bin/env bash
# Saves a WaveSpeed key for someone who skipped it during install.
set -euo pipefail

KEY_FILE="$HOME/.wavespeed/api_key"
printf "Paste your WaveSpeed API key (hidden): "
read -rs key
echo
[ -n "$key" ] || { echo "No key entered."; exit 1; }
mkdir -p "$HOME/.wavespeed"
(umask 077 && printf '%s' "$key" > "$KEY_FILE")
"$HOME/.claude/skills/generate-minds-scene/.venv/bin/python" \
  "$HOME/.claude/skills/generate-minds-scene/scripts/check_setup.py"
