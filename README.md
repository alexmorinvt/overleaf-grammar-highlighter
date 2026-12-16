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

## Install

You need Chrome 111 or later.

1. Download this repository. Use **Code → Download ZIP** on GitHub and unzip the file, or
   clone the repository:

   ```bash
   git clone https://github.com/alexmorinvt/overleaf-grammar-highlighter.git
   ```

2. Open `chrome://extensions` in Chrome.
3. Turn on **Developer mode**. The switch is at the top right of the page.
4. Click **Load unpacked** and pick the folder that holds `manifest.json`.
5. Open a project on `https://www.overleaf.com`. If a project is open already, reload the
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

`PALETTE` holds the colors. The `light` set applies with a light editor theme and the `dark`
set with a dark one. Pick the editor theme in Overleaf under **Menu → Settings**.

## Limits

- The parser works by rules on top of two part-of-speech taggers. Expect some missing colors
  and a few wrong ones, mostly in long sentences.
- The parser also reads the short forms of notes: questions, commands, and sentences that
  leave the subject out ("Could try a deposit."). A label that opens with a word that is also
  a verb ("Update from the Tuesday meeting") can get a verb color by mistake.
- The extension depends on a hook that Overleaf marks as unsupported. An Overleaf update can
  break the extension without notice.
- The extension runs on `www.overleaf.com` only. For a self-hosted Overleaf, add its address
  to `matches` in `manifest.json`.
- Only English prose is parsed.

## Tests

The tests run in headless Chrome, from Git Bash in this folder:

```bash
./run-test.sh           # score the parser against a hand-colored sample and a set of note bullets
./run-test.sh plugin    # check highlight.js against a stand-in editor
./run-test.sh bench     # score the parser on the larger labeled sets in bench/
```

`bench/README.md` describes those sets and gives the current scores.

## Third-party code

The folder `vendor/` holds two MIT-licensed libraries: `compromise` 14.21.0, and `wink-nlp`
2.4.0 with `wink-eng-lite-web-model` 1.8.1. The unchanged downloads are in
`vendor/original/`. `build-vendor.py` wraps each library in a function, so that it defines no
global name inside the Overleaf page.
