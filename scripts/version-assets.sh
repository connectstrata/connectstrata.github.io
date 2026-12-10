#!/usr/bin/env bash
# Stamp /assets/*.css and /assets/*.js links in every HTML page with a content hash
# (?v=<hash>), so browsers fetch the new file after a change instead of a cached copy.
# GitHub Pages caches assets for 10 minutes. Run this before committing asset changes.
set -euo pipefail
cd "$(dirname "$0")/.."

for asset in assets/*.css assets/*.js; do
  hash=$(shasum "$asset" | cut -c1-8)
  find . -name '*.html' -not -path './.git/*' -print0 |
    xargs -0 sed -i '' -E "s#(/${asset})(\\?v=[0-9a-f]+)?\"#\\1?v=${hash}\"#g"
done

grep -rhoE '/assets/[^"]+\?v=[0-9a-f]+' --include='*.html' . | sort -u
