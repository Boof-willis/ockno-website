#!/usr/bin/env bash
# Turns a screen recording into the two files the /mcp page plays for an AI app's connect steps:
# a silent 1600 pixel wide mp4 and its first frame as the poster.
#   scripts/build-mcp-video.sh <recording> <name>     e.g.  ~/Desktop/claude.mov claude-connect
# The files land in public/videos/mcp; lib/mcp.ts names them on the app's `video`.
set -euo pipefail
in="$1"
name="$2"
out="$(cd "$(dirname "$0")/.." && pwd)/public/videos/mcp"
mkdir -p "$out"
ffmpeg -y -hide_banner -loglevel error -i "$in" -an \
  -vf "scale=1600:-2:flags=lanczos,fps=30,format=yuv420p" \
  -c:v libx264 -preset slow -crf 24 -movflags +faststart "$out/$name.mp4"
ffmpeg -y -hide_banner -loglevel error -i "$out/$name.mp4" -frames:v 1 -c:v libwebp -quality 82 "$out/$name-poster.webp"
ls -la "$out/$name.mp4" "$out/$name-poster.webp"
