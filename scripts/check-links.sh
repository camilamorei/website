#!/usr/bin/env bash
# Checks every link in the built site with lychee: local files (laid out the way GitHub Pages
# serves them, under BASE_PATH) and external URLs. Run after `npm run build`, with the same BASE_PATH.
set -euo pipefail

root=$(mktemp -d)
trap 'rm -rf "$root"' EXIT
mkdir -p "$root${BASE_PATH:-}"
cp -R dist/. "$root${BASE_PATH:-}/"

# Skipped: the site's own absolute URLs (language alternates point at pages that only exist
# once deployed) and LinkedIn, which rejects automated requests.
lychee --no-progress --root-dir "$root" \
  --exclude 'linkedin\.com' \
  --exclude '^https://camilamorei\.github\.io' \
  --exclude '^https://(www\.)?camilasec\.dev' \
  "$root/**/*.html"
