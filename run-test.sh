#!/usr/bin/env bash
# Runs test.html in headless Chrome and prints the report.
# Usage: ./run-test.sh              score the parser against the answer key
#        ./run-test.sh tags         list the part of speech of each word of the sample
#        ./run-test.sh holdout      show the marks on an unseen passage (also holdout2 to holdout4)
#        ./run-test.sh plugin       check highlight.js against a stand-in editor
#        ./run-test.sh bench        score the parser on the sets in bench/ (add a set name to list its misses)
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd -W 2>/dev/null || pwd)"
chrome="/c/Program Files/Google/Chrome/Application/chrome.exe"
profile="${TEMP:-/tmp}/overleaf-grammar-test-profile"
mode="${1:-score}"
page="test.html?mode=$mode"
if [ "$mode" = "plugin" ]; then page="test-plugin.html"; fi
if [ "$mode" = "bench" ]; then page="bench/bench.html?show=${2:-}"; fi
"$chrome" --headless=new --disable-gpu --no-first-run --user-data-dir="$profile" \
  --virtual-time-budget=60000 \
  --dump-dom "file:///$here/$page" 2>/dev/null \
  | sed -n '/@@REPORT-START@@/,/@@REPORT-END@@/p' \
  | sed 's/&amp;/\&/g; s/&lt;/</g; s/&gt;/>/g' \
  | grep -v '@@REPORT'
