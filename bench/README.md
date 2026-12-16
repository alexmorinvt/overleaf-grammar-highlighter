# Benchmark

Labeled text for measuring the parser: 952 items, about 14,500 words. Each item is one
paragraph, list item, or note bullet with its subjects and main verbs marked.

Run it from Git Bash in the folder above this one:

```bash
./run-test.sh bench            # one line of scores per set
./run-test.sh bench notes-a    # also list the items of that set that differ from the key
./run-test.sh neural           # the same scores with the neural tagger
```

## Sets

| Set | Items | Words | What it is |
|---|---|---|---|
| `notes-tuning` | 265 | 1,423 | Note bullets written by hand while the note rules were written. Scores on this set flatter the parser. |
| `notes-a` | 130 | 1,170 | Research-note bullets, written and labeled apart from the rules |
| `notes-b` | 130 | 1,055 | Project-note bullets, written and labeled apart from the rules |
| `readme` | 24 | 396 | Paragraphs and list items of the README of this repository |
| `corpus-*` | 403 | 10,510 | Public technical writing from twelve sources, listed below |

`test.html` holds two more samples: a paper passage with a full answer key, and 25 note
bullets that the parser must get right.

## How the text was labeled

`guide.md` holds the rules. In short: `<s>` marks the subject and `<v>` the finite verb group
of each main clause, a command or a dropped subject gets a verb only, and a subordinate
clause or a fragment gets nothing.

Claude wrote `notes-a` and `notes-b` and labeled every set except `notes-tuning`, working
from the guide without the parser. The labels were spot-checked, not audited line by line, so
read the absolute scores as approximate. A comparison between two versions of the parser on
the same set is reliable.

In the corpus and the README set, code and web addresses are replaced by a placeholder such
as `Xxxxxx`, as the editors do before they call the parser.

## How an item is scored

The page compares the parser's subject and verb marks with the key, word by word. It leaves
out conjunctions and placeholders.

- **right**: items where every word agrees with the key
- **precision**: the share of the parser's marks that the key has too
- **recall**: the share of the key's marks that the parser found
- **wrong marks**: words that the parser marked and the key did not, or marked as the other kind

## Scores

With the parser of the commit that added this folder:

| Set | Items | Right | Precision | Recall | F1 |
|---|---|---|---|---|---|
| `notes-tuning` | 265 | 215 | 83.4 | 89.0 | 86.1 |
| `notes-a` | 130 | 108 | 93.3 | 88.0 | 90.6 |
| `notes-b` | 130 | 110 | 91.3 | 93.2 | 92.3 |
| `readme` | 24 | 15 | 87.6 | 79.6 | 83.4 |
| `corpus-nodetsc` | 74 | 44 | 81.5 | 74.3 | 77.8 |
| `corpus-psc` | 36 | 30 | 89.0 | 98.1 | 93.3 |
| `corpus-til` | 51 | 26 | 91.3 | 74.6 | 82.1 |
| `corpus-flask` | 48 | 25 | 80.7 | 76.3 | 78.5 |
| `corpus-tuning` | 42 | 31 | 90.6 | 92.8 | 91.7 |
| `corpus-karpathy` | 17 | 2 | 85.0 | 77.6 | 81.2 |
| `corpus-cs231n` | 23 | 12 | 75.9 | 76.4 | 76.1 |
| `corpus-engpractices` | 18 | 7 | 83.2 | 72.3 | 77.3 |
| `corpus-twelvefactor` | 10 | 3 | 77.5 | 88.5 | 82.6 |
| `corpus-rustrfc` | 26 | 15 | 87.4 | 93.3 | 90.3 |
| `corpus-pep8` | 35 | 21 | 88.6 | 85.9 | 87.2 |
| `corpus-arxiv` | 23 | 11 | 71.5 | 72.7 | 72.1 |
| all | 952 | 675 | 85.6 | 83.8 | 84.7 |

Before the note rules, `notes-a` scored 59.1 and `notes-b` 58.9.

With the neural tagger (`./run-test.sh neural`), over all 952 items:

| Taggers | Right | Precision | Recall | F1 | Wrong marks |
|---|---|---|---|---|---|
| The two small taggers | 675 | 85.6 | 83.8 | 84.7 | 429 |
| The neural tagger | 714 | 90.6 | 84.7 | 87.6 | 267 |

The gain is largest on dense prose: `corpus-arxiv` goes from 72.1 to 88.1, and `corpus-flask`
from 78.5 to 87.8. The note sets stay about where they were.

## Sources of the corpus

The corpus holds short excerpts, sampled at random on 2026-12-15. The text belongs to its
authors and is here only to test the parser.

| Set | Source |
|---|---|
| `corpus-nodetsc` | Node.js Technical Steering Committee meeting minutes of 2016-02-11, 2018-03-07, 2020-08-13, 2021-12-08 and 2025-03-05, <https://github.com/nodejs/TSC/tree/main/meetings> |
| `corpus-psc` | Python Steering Council updates of 2020-01, 2022-08 and 2022-09, <https://github.com/python/steering-council/tree/main/updates> |
| `corpus-til` | Eight notes from Simon Willison's TIL, <https://github.com/simonw/til> |
| `corpus-flask` | The Flask changelog, <https://github.com/pallets/flask/blob/main/CHANGES.rst> |
| `corpus-tuning` | Deep Learning Tuning Playbook, <https://github.com/google-research/tuning_playbook> |
| `corpus-karpathy` | Andrej Karpathy, "A Recipe for Training Neural Networks", <https://karpathy.github.io/2019/04/25/recipe/> |
| `corpus-cs231n` | CS231n course notes, "Neural Networks Part 3", <https://cs231n.github.io/neural-networks-3/> |
| `corpus-engpractices` | Google Engineering Practices, "What to look for in a code review", <https://google.github.io/eng-practices/review/reviewer/looking-for.html> |
| `corpus-twelvefactor` | The Twelve-Factor App, "Config", <https://12factor.net/config> |
| `corpus-rustrfc` | Rust RFC 2094, "Non-lexical lifetimes", <https://rust-lang.github.io/rfcs/2094-nll.html> |
| `corpus-pep8` | PEP 8, "Style Guide for Python Code", <https://peps.python.org/pep-0008/> |
| `corpus-arxiv` | Abstracts of arXiv cs.LG papers 2612.22822, 2612.22881, 2612.22896, 2612.22908, 2612.22912, 2612.22916, 2612.22920, 2612.22921, 2612.22929, 2612.22953, 2612.22960 and 2612.22962 |
