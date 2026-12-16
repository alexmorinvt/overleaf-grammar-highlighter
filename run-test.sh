#!/usr/bin/env bash
# Runs test.html in headless Chrome and prints the report.
# Usage: ./run-test.sh              score the parser against the answer key
#        ./run-test.sh tags         list the part of speech of each word of the sample
#        ./run-test.sh holdout      show the marks on an unseen passage (also holdout2 to holdout4)
#        ./run-test.sh plugin       check highlight.js against a stand-in editor
#        ./run-test.sh bench        score the parser on the sets in bench/ (add a set name to list its misses)
#        ./run-test.sh neural       the same with the neural tagger; takes about a minute and needs Python
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd -W 2>/dev/null || pwd)"
chrome="/c/Program Files/Google/Chrome/Application/chrome.exe"
profile="${TEMP:-/tmp}/overleaf-grammar-test-profile"
mode="${1:-score}"
page="test.html?mode=$mode"
if [ "$mode" = "plugin" ]; then page="test-plugin.html"; fi
if [ "$mode" = "bench" ]; then page="bench/bench.html?show=${2:-}"; fi
url="file:///$here/$page"
if [ "$mode" = "neural" ]; then
  [ -f "$here/vendor/neural/model_q4.onnx" ] || { echo "The neural tagger is not here. Run: python fetch_neural.py"; exit 1; }
  # The model loads over http only: serve this folder for the length of the test.
  "$(command -v python || command -v python3)" -m http.server 8799 --bind 127.0.0.1 --directory "$here" >/dev/null 2>&1 &
  server=$!
  trap 'kill $server 2>/dev/null' EXIT
  sleep 1
  url="http://127.0.0.1:8799/bench/bench.html?backend=neural&show=${2:-}"
fi
"$chrome" --headless=new --disable-gpu --no-first-run --user-data-dir="$profile" \
  --virtual-time-budget=600000 \
  --dump-dom "$url" 2>/dev/null \
  | sed -n '/@@REPORT-START@@/,/@@REPORT-END@@/p' \
  | sed 's/&amp;/\&/g; s/&lt;/</g; s/&gt;/>/g' \
  | grep -v '@@REPORT'
