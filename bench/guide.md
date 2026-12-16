# Labeling guide: subject and main verb

You mark the grammatical skeleton of English text. Two tags only:

- `<s>...</s>` around the **subject** of each main clause.
- `<v>...</v>` around the **finite verb group** of each main clause.

Mark what is grammatically true. Do not guess what a tool would produce.

## Rules

1. **Main clauses only.** A main (independent) clause can stand as a sentence. A sentence can hold several, joined by "and", "but", "or", "so", a semicolon, or a colon. Mark each one.

2. **Subordinate clauses get no marks at all**, neither subject nor verb. That covers clauses opened by: if, when, once, because, although, though, while, since, unless, until, as, after, before, whereas, where, that, whether, which, who, whom, whose, what, how, why. It includes relative clauses, embedded questions, and "that" clauses.
   - `<s>We</s> <v>show</v> that this collusion makes the scheme unusable.`
   - `<s>We</s> <v>asked</v> which reviews cost more.`
   - `When the paper is accepted, <s>we</s> <v>pay</v>.`
   - `Once the fee is paid <s>the venue</s> <v>assigns</v> three reviewers.` (no comma, same marks)

3. **Subject span.** The whole noun phrase: determiner, adjectives, noun modifiers, attached "of/for/in ..." phrases, and participle modifiers. Coordinated subjects are one span. Stop before a relative clause (that/which/who ...). Leave out adverbs and asides.
   - `<s>The cost of a careful review</s> <v>is</v> the unit.`
   - `<s>Full effort and honest reporting</s> <v>form</v> an equilibrium.`
   - `<s>A review</s> that forwards the output <v>costs</v> 0.05.`

4. **Verb span.** Auxiliaries, the main verb, and "not" / "n't". Leave adverbs out, even inside the group, by closing and reopening the tag. Do not mark a "to" infinitive that follows.
   - `<s>The scores</s> <v>are generated</v> with little effort.`
   - `<s>We</s> <v>do not want</v> to ask reviewers again.`
   - `<s>A careful reviewer</s> still <v>gains</v> 0.016.`
   - `<s>We</s> <v>could</v> also <v>use</v> the venue data.`

5. **Several verbs, one subject.** Mark the subject once and every verb group.
   - `<s>Each reviewer</s> <v>predicts</v> the scores, <v>sees</v> a third's, and <v>predicts</v> again.`

6. **Commands.** Mark the verb. There is no subject.
   - `<v>Take</v> the first score of each reviewer.`
   - `If the fee fails, <v>try</v> a deposit.`
   - `<v>Do not use</v> the old key.`

7. **Dropped subject.** Notes often leave the subject out. Mark the finite verb group.
   - `<v>Could take</v> properties of LLMs.`
   - `<v>Seems</v> fine to me.`
   - `<v>Ran</v> the audit on 50 papers.`
   - `<v>Was fixed</v> in the last commit.`

8. **Questions.** Mark the true subject and the verb group wherever they stand.
   - `<s>Which reviews</s> <v>cost</v> more?`
   - `<s>Who</s> <v>pays</v> the fee?`
   - `What <v>do</v> <s>we</s> <v>want</v>?`
   - `<v>Does</v> <s>the venue</s> <v>pay</v>?`
   - `Why <v>would</v> <s>reviewers</s> <v>cheat</v>?`
   - Convention for "wh-word + be + noun phrase": the wh-word is the subject. `<s>What</s> <v>is</v> the best approach?`

9. **No finite main verb, no marks.** Noun-phrase labels, headings, and phrases built on a participle, an -ing word or an infinitive get nothing.
   - `Test results for the holdout set`
   - `Related work on peer prediction`
   - `Based on the holdout results`
   - `Steps to reproduce`
   - `Running the audit now`

10. **Label, then a clause.** The label gets nothing. Mark the clause after it by the rules above.
    - `TODO: <v>take</v> the first score of each reviewer.`
    - `Problem: <s>the parser</s> <v>misses</v> the subject.`
    - `Test set: 200 papers from ICLR 2025` (no verb, no marks)

11. A word made of one capital X and small x's, such as `Xxxxxx`, stands for a piece of code or a name. Treat it as a noun.

## Format

One item per line. Plain text, plain ASCII punctuation. No Markdown, no bullets, no numbering, no blank lines, no comments. Tags never nest and never cross.

## Clarifications

- **Particles of phrasal verbs** stay outside the tag: `<v>Ran</v> out of memory.`, `<v>Turn</v> on Developer mode.`
- **A clause with "that" left out** is still subordinate: `<s>I</s> <v>think</v> the result will not survive.`
- **"There is / there are"**: "There" is the subject. `<s>There</s> <v>is</v> nothing else to install.`
- **where / when / how / why + be + noun phrase**: the noun phrase is the subject. `Where <v>are</v> <s>the raw logs</s>?`
- **A clause used as the subject** ("What the reviewer wants is a baseline."): mark only the verb, `<v>is</v>`.
- **"be" + participle**: mark the whole group when it is a passive (`<v>was removed</v>`). When the participle only describes a state ("is broken", "are done"), mark only the form of "be".
- **Verbs that share an auxiliary**: `<v>can be read</v> and <v>edited</v>`.
- **A bare past form with no subject** is a finite verb only when an object follows it: `<v>Fixed</v> the flaky test.`, `<v>Added</v> three tests.` With no object it is a participle phrase and gets nothing: `Tested in Chrome.`, `Trained on 3 seeds.`
- **Changelog and minutes style**: "Drop support for Python 3.9." and "Land the fix on v14" are commands (rule 6). "Still waiting on GitHub for better tooling" has no finite verb (rule 9).
- **Text inside quotation marks that is only an example or a title** gets no marks.
- **A one-word item** such as "Save." is a command if the word is a verb in context.
