# Overleaf Grammar Colors

A Chrome extension that colors the grammar of English prose in the Overleaf editor. It works
in the Code Editor and in the Visual Editor. Overleaf's own LaTeX colors stay as they are.

| Mark | What gets the color |
|---|---|
| Subject | The noun phrase that does the action of an independent clause |
| Main verb | The verb of that clause, with its auxiliaries |
| Conjunction | `and`, `but`, `or`, `so`, `if`, `because`, `when`, `that`, and similar words |
| Punctuation | `, ; : . ! ?`, parentheses, and the LaTeX dashes `--` and `---` |

Math, citations, references, comments, section headings, tables, and the preamble get no
grammar color.

The parser runs inside the browser. The extension sends nothing over the network.

The colors appear at once, from two small taggers. If the neural tagger is installed, it then
reads the visible paragraphs in the background, and the colors are painted again with its
tags, which are more exact. See [Neural tagger](#neural-tagger).

## Install

You need Chrome 111 or later.

1. Download this repository. Use **Code → Download ZIP** on GitHub and unzip the file, or
   clone the repository:

   ```bash
   git clone https://github.com/alexmorinvt/overleaf-grammar-highlighter.git
   ```

2. Optional, for the [neural tagger](#neural-tagger): run `python fetch_neural.py` in the
   folder. It downloads 45 MB once and needs only the Python standard library. Without it
   the extension uses the two small taggers.
3. Open `chrome://extensions` in Chrome.
4. Turn on **Developer mode**. The switch is at the top right of the page.
5. Click **Load unpacked** and pick the folder that holds `manifest.json`.
6. Open a project on `https://www.overleaf.com`. If a project is open already, reload the
   tab.

The colors appear in each `.tex` file after Overleaf loads the editor. Chrome keeps the
extension until you remove it. Keep the folder in place, because Chrome loads the files from
it each time.

### Check that it loaded

Press F12 on the Overleaf tab, open the **Console**, type `window.OLGrammar`, and press
Enter. An object means the extension loaded. `undefined` means it did not: check that the
extension is on at `chrome://extensions` and that the address of the tab starts with
`https://www.overleaf.com/project/`.

## Update

1. Replace the files in the folder, or run `git pull` in it.
2. Open `chrome://extensions` and click the reload arrow on the card of the extension.
3. Reload the Overleaf tab.

Do the same after you change a setting.

## Settings

The settings are at the top of `highlight.js`.

`CONFIG`:

| Key | Default | Effect |
|---|---|---|
| `subject` | `true` | Color subjects |
| `verb` | `true` | Color main verbs |
| `conj` | `true` | Color conjunctions |
| `punct` | `true` | Color punctuation |
| `punctFill` | `true` | Also give each punctuation mark a pale background |
| `placeholders` | `true` | Let inline math and `\citet{...}` stand in as a noun, so the parser can find the verb of `$x$ converges`. They never get a color. |
| `neural` | `true` | Use the neural tagger as well. Set it to `false` to keep the two small taggers only. |

`PALETTE` holds the colors. The `light` set applies with a light editor theme and the `dark`
set with a dark one. Pick the editor theme in Overleaf under **Menu → Settings**.

## Neural tagger

The two small taggers often misread dense prose: on paper abstracts that the rules were never
tuned on, about one colored word in four is wrong. The neural tagger is a MobileBERT model
that tags each word with its part of speech. With its tags the same rules make about a third
fewer wrong marks over the whole benchmark, and on those abstracts about one colored word in
twenty is wrong. `bench/README.md` has the numbers.

- **Files.** The model and its runtime are 45 MB, too large for this repository.
  `python fetch_neural.py` downloads them into `vendor/neural/` and checks each file against a
  known hash. Without them everything works on the two small taggers.
- **Cost.** The model starts with the first paragraph it is asked about, in about a second. A
  sentence takes about 40 ms, or about 20 ms on a page that lets it use several threads.
- **While you type.** The model waits for a pause of a third of a second, and then tags only
  the sentence that changed.
- **Where it runs.** Overleaf's page does not allow WebAssembly, and Chrome applies that rule
  to the extension's content scripts too. So the model runs in a hidden page of the extension
  (`tagger-frame.html`) that `tagger-host.js` puts in the tab, and the tags are passed to the
  editor from there. Another page can load `tagger.js` itself, as the Markdown editor in the
  `utils` repository does.
- **If it fails.** The colors stay as the two small taggers gave them.

## Limits

- The parser works by rules on top of two part-of-speech taggers. Expect some missing colors
  and a few wrong ones, mostly in long sentences.
- The parser also reads the short forms of notes: questions, commands, and sentences that
  leave the subject out ("Could try a deposit."). A label that opens with a word that is also
  a verb ("Update from the Tuesday meeting") can get a verb color by mistake.
- The extension depends on a hook that Overleaf marks as unsupported. An Overleaf update can
  break the extension without notice.
- The neural tagger was tested in the Markdown editor. On Overleaf itself, check the Console
  after a change: a line that starts with `[overleaf-grammar] the neural tagger failed` means
  the colors come from the two small taggers only.
- The rules were tuned with the two small taggers. On the tuned paper sample of `test.html`
  they score 99 with those taggers and 94.5 with the neural one, although the neural tagger
  is better on other text.
- The extension runs on `www.overleaf.com` only. For a self-hosted Overleaf, add its address
  to `matches` in `manifest.json`.
- Only English prose is parsed.

## Tests

The tests run in headless Chrome, from Git Bash in this folder:

```bash
./run-test.sh           # score the parser against a hand-colored sample and a set of note bullets
./run-test.sh plugin    # check highlight.js against a stand-in editor
./run-test.sh bench     # score the parser on the larger labeled sets in bench/
./run-test.sh neural    # the same with the neural tagger; takes a minute, needs Python and the files of fetch_neural.py
```

`bench/README.md` describes those sets and gives the current scores.

## Third-party code

`fetch_neural.py` downloads the neural tagger's files into `vendor/neural/`, unchanged:

- `model_q4.onnx` and `vocab.txt` from
  [onnx-community/mobilebert-finetuned-pos-ONNX](https://huggingface.co/onnx-community/mobilebert-finetuned-pos-ONNX)
  (MIT). It is a build for the browser of
  [mrm8488/mobilebert-finetuned-pos](https://huggingface.co/mrm8488/mobilebert-finetuned-pos),
  a part-of-speech tagger trained from Google's MobileBERT. Use this `q4` build: the
  smaller `quantized` build of the same model gives no usable tags.
- `ort.wasm.min.mjs`, `ort-wasm-simd-threaded.mjs` and `ort-wasm-simd-threaded.wasm` from
  `onnxruntime-web` 1.31.1 (MIT), the runtime that runs the model.

The folder `vendor/` holds two MIT-licensed libraries: `compromise` 14.21.0, and `wink-nlp`
2.4.0 with `wink-eng-lite-web-model` 1.8.1. The unchanged downloads are in
`vendor/original/`. `build-vendor.py` wraps each library in a function, so that it defines no
global name inside the Overleaf page.
