"""Downloads the neural tagger of the grammar colors into vendor/neural/.

The model and its runtime are 45 MB, too large to keep in the repository. Run this once:

    python fetch_neural.py

It needs only the Python standard library. The Markdown editor of the utils repository
calls fetch() by itself when the files are missing. Each file is checked against a known
hash, so a changed or broken download is never used.
"""
import hashlib
import sys
import urllib.request
from pathlib import Path

FOLDER = Path(__file__).resolve().parent / "vendor" / "neural"

# The model is the q4 build for the browser of a MobileBERT part-of-speech tagger (MIT).
# The smaller "quantized" build of the same model gives no usable tags.
MODEL = "https://huggingface.co/onnx-community/mobilebert-finetuned-pos-ONNX/resolve/5b7653c4e2078ca6e6a7fd099c1f558eb066315b/"
# The runtime that runs the model: onnxruntime-web 1.31.1 (MIT).
RUNTIME = "https://cdn.jsdelivr.net/npm/onnxruntime-web@1.31.1/dist/"

# name, address, size in bytes, SHA-256
FILES = [
    ("vocab.txt", MODEL + "vocab.txt", 231508, "07eced375cec144d27c900241f3e339478dec958f92fddbc551f295c992038a3"),
    ("ort.wasm.min.mjs", RUNTIME + "ort.wasm.min.mjs", 53725, "c21d9c326d453a4a61398270c804d5979e118540597cb0c07f7b3d64e6098234"),
    ("ort-wasm-simd-threaded.mjs", RUNTIME + "ort-wasm-simd-threaded.mjs", 24738, "30ed0b5cd1182ede931fea448afb567d4dc705ec957af09f108a2be5f770dac3"),
    ("ort-wasm-simd-threaded.wasm", RUNTIME + "ort-wasm-simd-threaded.wasm", 14848852, "4b884c203b0fa48d057be3332c65513ff85aa3c5bddd6946acc0fab7ecda001d"),
    ("model_q4.onnx", MODEL + "onnx/model_q4.onnx", 30675632, "a36fc1f590fd5d871c2844b1c193899a07adf6c85c6305ebe9836d074057d4cd"),
]


def ready():
    """True when every file is in place with its full size."""
    return all((FOLDER / name).is_file() and (FOLDER / name).stat().st_size == size for name, _, size, _ in FILES)


def fetch(say=print):
    """Downloads the files that are missing. Raises OSError when one cannot be fetched or is not the expected file."""
    FOLDER.mkdir(parents=True, exist_ok=True)
    for name, address, size, digest in FILES:
        target = FOLDER / name
        if target.is_file() and target.stat().st_size == size:
            continue
        say("Downloading %s (%.1f MB)" % (name, size / 1e6))
        request = urllib.request.Request(address, headers={"User-Agent": "overleaf-grammar-highlighter"})
        with urllib.request.urlopen(request, timeout=60) as response:
            data = response.read()
        if hashlib.sha256(data).hexdigest() != digest:
            raise OSError("%s is not the expected file. Nothing was saved." % name)
        part = target.with_name(name + ".part")
        part.write_bytes(data)
        part.replace(target)


if __name__ == "__main__":
    try:
        fetch()
    except OSError as error:
        sys.exit("The download failed: %s" % error)
    print("The neural tagger is in %s" % FOLDER)
