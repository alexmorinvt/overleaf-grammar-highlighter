window.BENCH = window.BENCH || [];
BENCH.push({ name: 'readme', about: 'paragraphs and list items of the README of this repository', lines: String.raw`
A Chrome extension that colors the grammar of English prose in the Overleaf editor. <s>It</s> <v>works</v> in the Code Editor and in the Visual Editor. <s>Overleaf's own LaTeX colors</s> <v>stay</v> as they are.
<s>Math, citations, references, comments, section headings, tables, and the preamble</s> <v>get</v> no grammar color.
<s>The parser</s> <v>runs</v> inside the browser. <s>The extension</s> <v>sends</v> nothing over the network.
<s>You</s> <v>need</v> Chrome 111 or later.
<v>Download</v> this repository. <v>Use</v> Code → Download ZIP on GitHub and <v>unzip</v> the file, or <v>clone</v> the repository:
<v>Open</v> Xxxxxxxxxxxxxxxxxxxxx in Chrome.
<v>Turn</v> on Developer mode. <s>The switch</s> <v>is</v> at the top right of the page.
<v>Click</v> Load unpacked and <v>pick</v> the folder that holds Xxxxxxxxxxxxxxx.
<v>Open</v> a project on Xxxxxxxxxxxxxxxxxxxxxxxxxx. If a project is open already, <v>reload</v> the tab.
<s>The colors</s> <v>appear</v> in each Xxxxxx file after Overleaf loads the editor. <s>Chrome</s> <v>keeps</v> the extension until you remove it. <v>Keep</v> the folder in place, because Chrome loads the files from it each time.
<v>Press</v> F12 on the Overleaf tab, <v>open</v> the Console, <v>type</v> Xxxxxxxxxxxxxxxxxx, and <v>press</v> Enter. <s>An object</s> <v>means</v> the extension loaded. <s>Xxxxxxxxxxx</s> <v>means</v> it did not: <v>check</v> that the extension is on at Xxxxxxxxxxxxxxxxxxxxx and that the address of the tab starts with Xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx.
<v>Replace</v> the files in the folder, or <v>run</v> Xxxxxxxxxx in it.
<v>Open</v> Xxxxxxxxxxxxxxxxxxxxx and <v>click</v> the reload arrow on the card of the extension.
<v>Reload</v> the Overleaf tab.
<v>Do</v> the same after you change a setting.
<s>The settings</s> <v>are</v> at the top of Xxxxxxxxxxxxxx.
Xxxxxxxx:
<s>Xxxxxxxxx</s> <v>holds</v> the colors. <s>The Xxxxxxx set</s> <v>applies</v> with a light editor theme and the Xxxxxx set with a dark one. <v>Pick</v> the editor theme in Overleaf under Menu → Settings.
<s>The parser</s> <v>works</v> by rules on top of two part-of-speech taggers. <v>Expect</v> some missing colors and a few wrong ones, mostly in long sentences.
<s>The extension</s> <v>depends</v> on a hook that Overleaf marks as unsupported. <s>An Overleaf update</s> <v>can break</v> the extension without notice.
<s>The extension</s> <v>runs</v> on Xxxxxxxxxxxxxxxxxx only. For a self-hosted Overleaf, <v>add</v> its address to Xxxxxxxxx in Xxxxxxxxxxxxxxx.
Only <s>English prose</s> <v>is parsed</v>.
<s>The tests</s> <v>run</v> in headless Chrome, from Git Bash in this folder:
<s>The folder Xxxxxxxxx</s> <v>holds</v> two MIT-licensed libraries: Xxxxxxxxxxxx 14.21.0, and Xxxxxxxxxx 2.4.0 with Xxxxxxxxxxxxxxxxxxxxxxxxx 1.8.1. <s>The unchanged downloads</s> <v>are</v> in Xxxxxxxxxxxxxxxxxx. <s>Xxxxxxxxxxxxxxxxx</s> <v>wraps</v> each library in a function, so that it defines no global name inside the Overleaf page.
` });
