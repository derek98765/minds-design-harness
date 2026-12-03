#!/usr/bin/env bash
# Installs the Minds scene skill into Claude Code. Safe to re-run: it stops if
# the skill is already there rather than touching someone's copy.
set -euo pipefail

HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DEST="$HOME/.claude/skills/generate-minds-scene"
KEY_FILE="$HOME/.wavespeed/api_key"

if [ -e "$DEST" ]; then
  echo "Already installed at $DEST"
  echo "To upgrade, move that folder somewhere else and run this again."
  exit 1
fi

command -v python3 >/dev/null || { echo "python3 is required."; exit 1; }

mkdir -p "$HOME/.claude/skills"
cp -R "$HERE" "$DEST"
echo "Skill copied."

# Its own environment, so this works whatever Python the machine has.
python3 -m venv "$DEST/.venv"
"$DEST/.venv/bin/pip" install --quiet --disable-pip-version-check "requests==2.32.5"
echo "Python environment ready."

if [ -n "${WAVESPEED_API_KEY:-}" ] || [ -s "$KEY_FILE" ]; then
  echo "WaveSpeed key already set up."
elif [ -t 0 ]; then
  printf "Paste your WaveSpeed API key (hidden), or press Enter to skip: "
  read -rs key
  echo
  if [ -n "$key" ]; then
    mkdir -p "$HOME/.wavespeed"
    (umask 077 && printf '%s' "$key" > "$KEY_FILE")
    echo "Key saved to $KEY_FILE."
  fi
fi

if [ -n "${WAVESPEED_API_KEY:-}" ] || [ -s "$KEY_FILE" ]; then
  "$DEST/.venv/bin/python" "$DEST/scripts/check_setup.py"
  echo "Done. Start a new Claude Code session and ask for a Minds image."
else
  echo "Installed, but no key yet. Run: bash \"$HERE/add-key.sh\""
fi
