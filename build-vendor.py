"""Wrap the parser libraries so they can run inside the Overleaf page.

The extension runs in the page's own JavaScript world. A library that defines
global names there could clash with Overleaf's code. This script wraps each
library in a function and stores its one export on `window.__olg`.

Inputs, unchanged downloads in vendor/original/:
  compromise.js                 unpkg.com/compromise@14.21.0/builds/compromise.js
  wink-nlp.mjs                  cdn.jsdelivr.net/npm/wink-nlp@2.4.0/+esm
  wink-eng-lite-web-model.mjs   cdn.jsdelivr.net/npm/wink-eng-lite-web-model@1.8.1/+esm

Outputs, in vendor/: compromise.js, wink-nlp.js, wink-model.js

Run:  python build-vendor.py
"""
import io
import os
import re

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, "vendor", "original")
OUT = os.path.join(HERE, "vendor")

EXPORT = re.compile(r"export\s*\{\s*([\w$]+)\s+as\s+default\s*\}\s*;?")
SOURCE_MAP = re.compile(r"^//# sourceMappingURL=.*$", re.M)


def read(name):
    with io.open(os.path.join(SRC, name), encoding="utf-8") as f:
        return f.read()


def write(name, text):
    with io.open(os.path.join(OUT, name), "w", encoding="utf-8", newline="\n") as f:
        f.write(text)
    print("wrote vendor/%s (%d bytes)" % (name, len(text.encode("utf-8"))))


def wrap_esm(source, key):
    """An ES module with one default export -> a plain script that sets window.__olg[key]."""
    found = EXPORT.findall(source)
    if len(found) != 1:
        raise SystemExit("expected one default export for %s, found %d" % (key, len(found)))
    body = EXPORT.sub("window.__olg.%s = %s;" % (key, found[0]), source)
    body = SOURCE_MAP.sub("", body)
    return "(function () {\nwindow.__olg = window.__olg || {};\n%s\n})();\n" % body


def wrap_umd(source, name, key):
    """A UMD build that sets globalThis[name] -> a plain script that sets window.__olg[key]."""
    return (
        "(function () {\n"
        "var holder = {};\n"
        "(function (globalThis, self, define, module, exports) {\n"
        "%s\n"
        "}).call(holder, holder, holder);\n"
        "window.__olg = window.__olg || {};\n"
        "window.__olg.%s = holder.%s;\n"
        "})();\n" % (SOURCE_MAP.sub("", source), key, name)
    )


write("compromise.js", wrap_umd(read("compromise.js"), "nlp", "nlp"))
write("wink-nlp.js", wrap_esm(read("wink-nlp.mjs"), "winkNLP"))
write("wink-model.js", wrap_esm(read("wink-eng-lite-web-model.mjs"), "winkModel"))
