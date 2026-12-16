window.BENCH = window.BENCH || [];
BENCH.push({ name: 'notes-a', about: 'research-note bullets, written and labeled apart from the rules', lines: String.raw`
<v>Submitted</v> the review and <v>flagged</v> the missing baseline.
<v>Do</v> <s>the gains</s> <v>hold</v> on the out-of-domain set? Unclear from the paper.
While the sweep runs <s>I</s> <v>can draft</v> the related work section.
<s>The rebuttal</s> <v>is</v> due Thursday; <s>the new experiments</s> <v>will not finish</v> in time.
Why the baseline looks so weak
Still <v>have</v> to write the ethics statement.
<s>Most of the gain</s> <v>comes</v> from the data filter that removes short examples.
Open question: <s>who</s> <v>decides</v> when a benchmark is saturated?
How <v>do</v> <s>they</s> <v>handle</v> ties in the ranking?
Probably <v>overfits</v> to the dev set.
Batch size 512 on the new node. <v>Runs</v> out of memory after a few steps.
<v>Might be</v> a problem with the learning rate schedule.
<s>The judge model</s> <v>prefers</v> longer answers, and <s>this bias</s> <v>inflates</v> scores for verbose systems.
Observation: <s>the errors</s> <v>cluster</v> on questions with negation.
Please <v>remember</v> to anonymize the repo link.
Reminder: <v>tell</v> the area chair about the conflict of interest.
<v>Did not converge</v> after 20k steps.
TODO: <v>double</v> the eval set and <v>rerun</v> the significance test.
After we fixed the label leak, <s>accuracy</s> <v>dropped</v> from 91 to 78.
<v>Plan</v> the experiments before touching the cluster.
Where <v>did</v> <s>the 3 point drop</s> <v>come</v> from?
To be discussed with the advisor on Friday
<s>Checkpoint averaging</s> <v>helped</v> on dev but <v>hurt</v> on test.
Sample size per condition: 40
Split sizes: 8k train, 1k dev, 1k test
<s>The authors</s> <v>claim</v> that the benchmark is saturated, but <s>the top models</s> still <v>fail</v> on the compositional subset.
<v>Should</v> probably <v>rerun</v> with more seeds.
Next: <v>write</v> the limitations paragraph and <v>send</v> it to the advisor.
<v>Feels</v> too incremental for a main track paper.
Before the meeting, <v>plot</v> the learning curves for all five seeds.
Test set contamination in the newer benchmarks
<v>Could</v> also <v>explain</v> the drop on the long-document subset.
<v>Don't trust</v> the leaderboard numbers.
Although the method is simple, <s>it</s> <v>beats</v> the fine-tuned baseline on 4 of 6 tasks.
<v>Test</v> the pipeline on ten examples first.
Plan B if the ablation shows nothing
Rank correlation with human judgments: 0.72
How to measure agreement with only two raters
<s>Which of the ablations</s> <v>matters</v> most for the story?
Weird. <s>The smaller model</s> <v>wins</v> on the hardest split.
How many annotators <v>do</v> <s>we</s> <v>need</v> for 0.8 power?
<s>The second reviewer</s> <v>asked</v> for a comparison with retrieval, and <s>I</s> <v>have not started</v> it.
TODO: <v>add</v> error bars to Figure 2.
<v>Did</v> <s>anyone</s> <v>check</v> whether the test set leaked into pretraining?
<v>Compare</v> against the retrieval baseline. Also <v>report</v> the cost per query.
Plan for the rebuttal
Run time per epoch: about 14 minutes
<v>Is</v> <s>the gain</s> significant after correction for multiple comparisons?
<v>Has been</v> flat since step 2000.
Question: <v>can</v> <s>we</s> <v>reuse</v> the human ratings from the pilot?
<s>Their code</s> <v>does not</v> actually <v>shuffle</v> the data between epochs.
Log of failed runs and the reason for each
Interesting idea. <v>Might not scale</v> to longer contexts though.
Review of related work on LLM judges
Good news from the cluster. <s>All 12 jobs</s> <v>finished</v> overnight.
<v>Does</v> <s>it</s> <v>matter</v> that the prompts differ across models?
<s>The dataset card</s> <v>does not mention</v> how the labels were collected.
<s>What</s> <v>happens</v> if the judge and the candidate are the same model?
<v>Need</v> to check the data split before trusting this.
<v>Forgot</v> to set the seed again.
<v>Rerun</v> the baseline with the same seed.
<s>I</s> <v>think</v> the main result will not survive a larger test set.
Test accuracy by task, three seeds each
What <v>would</v> <s>a skeptical reviewer</s> <v>say</v> about Table 2?
<s>It</s> <v>is</v> unclear whether the improvement holds at smaller scales.
<s>What</s> <v>is</v> the right unit of analysis here?
<v>Can't reproduce</v> their Table 3 numbers.
<v>Stop</v> the sweep. <s>The config</s> <v>has</v> the wrong dataset path.
<v>Read</v> the appendix again and <v>note</v> which hyperparameters they tuned.
<v>Found</v> a bug in the metric code; <s>recall</s> <v>was computed</v> over the wrong denominator.
<s>The idea</s> <v>is</v> to treat reviewer scores as noisy labels.
<s>The paper</s> <v>reports</v> accuracy only, so <s>calibration</s> <v>is</v> unknown.
Run 14: cosine schedule, no warmup. Best dev score so far.
Update rule for the adaptive variant
<s>We</s> <v>agreed</v> to freeze the test set and <v>will</v> only <v>tune</v> on dev.
<s>The reviewers</s> who scored it below 5 <v>did not mention</v> the appendix at all.
<v>Update</v> the config so that both runs use the same batch size.
Plot of validation loss against training step
For the camera-ready, <v>shorten</v> the abstract and <v>fix</v> the broken reference.
<v>Do not report</v> the test numbers until the sweep is done.
Motivated by the gap between dev and test scores
<v>Review</v> the two assigned papers by Monday.
Because the splits were made by random sampling, <s>near-duplicates</s> <v>appear</v> in both train and test.
<v>Looks</v> like a tokenization bug.
Update from the Tuesday meeting
Still debugging the eval harness
Baseline: logistic regression on bag-of-words features
<v>Reran</v> with seed 3. Same result.
Meeting with advisor, Tuesday. <s>She</s> <v>wants</v> a draft by the end of the month.
<v>Freeze</v> the encoder, then <v>train</v> only the head for two epochs.
Change in accuracy after the data filter: +1.8
Rewriting the abstract around the negative result
<v>Works</v> on the small model but <v>fails</v> on the large one.
<s>Inter-annotator agreement</s> <v>was</v> 0.61, which is lower than in the pilot.
<s>Validation loss</s> <v>plateaus</v> after epoch 6.
Taken from the appendix of the original paper
<v>Could</v> <s>the improvement</s> <v>be</v> an artifact of prompt length?
Why <v>is</v> <s>the variance</s> so high on task 3? Maybe too few test items.
For each run, <v>log</v> the commit hash and the config.
<v>Run</v> the ablation without the auxiliary loss.
If we drop the warmup <s>the gradient norm</s> <v>explodes</v>.
Action item: <v>compare</v> the judge scores against the human ratings.
Review deadline: Jan 28
Score distribution by annotator
Draft done. <v>Send</v> to coauthors tonight.
Draft outline for Section 4
<s>Which baseline</s> <v>uses</v> the same tokenizer?
When the learning rate is above 3e-4, <s>the run</s> <v>diverges</v> within the first 500 steps.
<s>A model</s> that memorizes the benchmark <v>can</v> still <v>score</v> well on the paraphrased version.
<s>This</s> <v>suggests</v> that the metric rewards fluency more than correctness.
<v>Tried</v> label smoothing, no change.
Never <v>tune</v> on the test split.
Why <v>does</v> <s>the loss</s> <v>spike</v> at step 4000?
<s>The rebuttal</s> <v>worked</v>. <s>Reviewer 2</s> <v>raised</v> the score to 6.
Main risk: reviewers who see this as a dataset paper
When the job finishes, <v>copy</v> the logs off the scratch disk.
<s>The effect</s> <v>disappears</v> once we control for prompt length.
<s>The appendix</s> <v>lists</v> 14 tasks. Only 9 in the main table.
Waiting on the cluster quota
<s>Who</s> <v>labeled</v> the hard subset? <v>Ask</v> the data team.
<s>Results in Table 4</s> <v>were computed</v> with a different tokenizer.
Not convinced by Section 5. <s>The comparison</s> <v>uses</v> different training budgets.
Fix for the off-by-one error in the data loader
<s>Loss</s> <v>went</v> to NaN at step 812. <v>Check</v> the gradient clipping.
<v>Check</v> whether the eval script strips whitespace.
<v>Agreed</v> with the advisor that the second experiment is redundant.
<s>One thing</s> <v>is</v> clear: <s>the baseline</s> <v>got</v> far less tuning.
<v>Does</v> <s>the judge model</s> <v>see</v> the reference answer?
Given the small sample, probably noise.
<s>How many seeds</s> <v>are</v> enough?
` });
