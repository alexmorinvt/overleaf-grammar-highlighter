window.BENCH = window.BENCH || [];
BENCH.push({ name: 'notes-tuning', about: 'bullets written by hand while the rules were written', lines: String.raw`
<s>What other properties outside of coherence and availability</s> <v>could yield</v> good results?
<v>Could take</v> properties of LLMs that are maladaptive to this problem and <v>form</v> the positive properties that we want from the antitheses of such properties.
Ironically, after Alien Space has been published <s>this whole research idea</s> <v>may be considered</v> coherent and unavailable.
<s>Which reviews</s> <v>cost</v> more?
When the paper is accepted <s>we</s> <v>pay</v>.
What <v>do</v> <s>we</s> <v>want</v>?
What <v>did</v> <s>the reviewer</s> <v>say</v>?
<v>Do</v> <s>existing methods</s> <v>detect</v> changes?
model wrapper: a thin layer over the API
Cool framing and a nice hook.
After the review is published in a journal <s>the authors</s> <v>may respond</v>.
Once the reviewer reads the paper <s>the venue</s> <v>pays</v>.
Test results for the holdout set
Review process overview
Cost model for careful reviews
Sample size and power
Update frequency of the leaderboard
Use cases for the audit
Design choices we made
Run time on the large set
Access control for the API
Change log
Build system notes
Search space for the prompts
Filter criteria for papers
Benchmark results on ICLR 2025
Plan B if the fee fails
Score distribution across reviewers
Model wrapper notes
Research questions for next week
Control group size
Document structure of the appendix
Rate limits on the API
Present value of the fee
Record keeping for audits
Process notes from Monday
Project goals for Q3
Result summary for the committee
Lead author comments
Check list for submission
Feature requests from users
Open questions about the mechanism
Related work on peer prediction
Proposed fix for the parser
Known limits of the model
Estimated cost per review
Mixed results on the holdout
Clean data only
Cool framing and a nice hook.
Good point about the fee.
Better baseline than last time.
model wrapper: a thin layer over the API
Review quality: mostly careful
Test set: 200 papers from ICLR 2025
Show notes
Call graph of the server
Work plan for December
Load balancing across workers
<s>Train split</s> <v>has</v> 500 papers
Pay structure for reviewers
<s>Ship date</s> <v>slipped</v> again
<v>Take</v> the first score of each reviewer.
<v>Use</v> the reviewer scores as the signal.
<v>Run</v> the audit on 50 papers.
<v>Check</v> whether the fee deters agents.
<v>Compare</v> with the baseline.
<v>Try</v> to break the mechanism.
<v>Add</v> a section on limits.
<v>Fix</v> the bug in the parser.
<v>Ask</v> the venue for the data.
<v>Rerun</v> with a larger sample.
<v>Read</v> the appendix again.
<v>Write</v> up the result and <v>send</v> it to Dana.
<v>Make</v> the plot bigger.
<v>Look</v> at how the fee changes behavior.
<v>Find</v> three more examples.
<v>Keep</v> the old version around.
<v>Move</v> this to the appendix.
<v>Cite</v> the original paper here.
<v>Remove</v> the second paragraph.
<v>Define</v> the terms before the theorem.
<v>Email</v> the authors about the data.
<v>Plot</v> payment against the share.
<v>Measure</v> how often two reviews agree.
<v>Test</v> this on the holdout set.
<v>Review</v> the draft before Friday.
<v>Model</v> the reviewer as a strategic agent.
<v>Cost</v> this out before the meeting.
<v>Score</v> each paper on four criteria.
<v>Report</v> the scores of one language model.
<v>Note</v> that the fee is refunded.
<v>Consider</v> a venue with two reviewers.
<v>Suppose</v> the venue tunes the weights.
<v>Let</v> the fee be 100.
<v>See</v> the appendix for details.
Then <v>take</v> the mean over reviewers.
Also <v>check</v> the second holdout.
Maybe <v>drop</v> the last section.
Just <v>use</v> the default settings.
Please <v>send</v> the draft by Friday.
<v>Do not use</v> the old key.
<v>Don't forget</v> the appendix.
Never <v>commit</v> the env file.
Always <v>run</v> the tests first.
<v>Could take</v> properties of LLMs.
<v>Should work</v> on real data.
<v>Might be</v> a problem for small venues.
<v>Can be</v> slow on long notes.
<v>Would need</v> a larger sample.
<v>Will rerun</v> tomorrow.
<v>Needs</v> a baseline.
<v>Needs</v> more tests before the merge.
<v>Works</v> on real data.
<v>Depends</v> on the venue.
<v>Seems</v> fine to me.
<v>Looks</v> good on the holdout.
<v>Fails</v> on questions.
<v>Breaks</v> when the note is long.
<v>Is</v> a problem for small venues.
<v>Was fixed</v> in the last commit.
<v>Has been tested</v> on 1,063 bullets.
<v>Tried</v> the new prompt.
<v>Ran</v> the audit on 50 papers.
<v>Found</v> three bugs in the parser.
<v>Fixed</v> the bug in the parser.
<v>Wrote</v> the first draft.
<v>Got</v> 46 of 47 clauses right.
<v>Talked</v> to Dana about the fee.
Still <v>need</v> to check the appendix.
Not sure this holds.
<v>Need</v> to rerun the tests.
<v>Want</v> to try a larger fee.
TODO: <v>take</v> the first score of each reviewer.
Idea: <v>use</v> the reviewer scores as the signal.
Next step: <v>run</v> the audit on 50 papers.
Note: <v>could</v> also <v>use</v> the venue data.
Fix: <v>add</v> a comma after the clause.
Problem: <s>the parser</s> <v>misses</v> the subject.
Result: <s>the fee</s> <v>deters</v> agents.
Open question: <s>which reviews</s> <v>cost</v> more?
For each paper, <v>take</v> the first score.
In that case, <v>rerun</v> the audit.
If the fee fails, <v>try</v> a deposit.
When the paper is accepted, <v>pay</v> the reviewer.
First, <v>compute</v> the score of each review.
Ironically, <v>could be</v> the best result so far.
Results on ICLR 2025
Results a year later
Notes from Monday
Costs per review
Tests for the parser
Changes since Monday
Plans for Q3
Limits of the model
Reviews of the draft
Scores by reviewer
Needs of the venue
Works cited in the draft
Experiments on the holdout
Updates to the mechanism
Checks before the merge
Fixes for the three bugs
Uses of the audit
<v>Shows</v> promise
Claims in the paper
Returns to effort
Values of the fee
Counts by venue
Benefits of a deposit
Increases in the fee
Concerns about the data
Steps to reproduce
Points to raise with Dana
Attempts to break the mechanism
Updated results on the holdout
Proposed changes to the fee
Revised draft of section 3
Expected cost per review
Observed scores by reviewer
Related work
Based on the holdout results
Compared with the baseline
Fixed costs of the venue
Limited data on small venues
<v>Improved</v> the prompt.
<v>Updated</v> the README.
<v>Changed</v> the fee to 100.
<v>Added</v> three tests.
<v>Removed</v> it from the draft.
<v>Tested</v> this on the holdout.
Access to the API
Need for a baseline
Change in the fee
<v>Look</v> into the wink tagger
<v>Think</v> about the fee.
<v>Wait</v> for the review.
<v>Start</v> with the small set.
<v>Go</v> back to the old prompt.
<v>Switch</v> to a deposit.
<v>Depends</v> on the venue.
<v>Works</v> on real data.
<v>Fails</v> on questions.
<v>Seems</v> fine to me.
<v>Looks</v> good on the holdout.
<v>Check</v> whether the fee deters agents.
<v>Compare</v> with the baseline.
<v>See</v> if the fee helps.
<v>Figure</v> out why the test fails.
<v>Follow</v> up with Dana.
<v>Add</v> tests for the parser.
<v>Run</v> experiments on the holdout.
<v>Fix</v> typos in section 3.
<v>Collect</v> data from ICLR 2025.
<v>Send</v> email to the authors.
<v>Write</v> tests first.
<v>Update</v> docs after the merge.
<v>Pay</v> reviewers a flat fee.
<v>Build</v> docs from the README.
<v>Take</v> notes during the meeting.
<v>Get</v> feedback from Dana.
<v>Drop</v> outliers before the fit.
<v>Give</v> reviewers a deposit.
<v>Make</v> sure the tests pass.
<v>Use</v> LLM reviews as a baseline.
<v>Plot</v> payment against the share.
<v>Ask</v> Dana about the data.
<v>Find</v> papers with three reviews.
<v>Keep</v> notes short.
<v>Read</v> related work on fees.
What <v>does</v> <s>it</s> <v>cost</v>?
What <v>is</v> <s>the venue</s> <v>doing</v>?
<s>What</s> <v>is</v> the best approach?
<s>Who</s> <v>pays</v> the fee?
<s>Who</s> <v>are</v> the reviewers that write careful reviews?
Which of these <v>do</v> <s>we</s> <v>want</v>?
Which reviews <v>does</v> <s>the venue</s> <v>pay</v>?
<s>What</s> <v>happens</v> when the venue pays?
<s>What</s> <v>would happen</v> if the fee doubled?
What about the fee?
<s>Whose scores</s> <v>predict</v> the outcome?
<s>What else</s> <v>could explain</v> the result?
So <s>what</s> <v>breaks</v> first?
What properties <v>do</v> <s>we</s> <v>want</v>, and <s>which ones</s> <v>matter</v>?
How <v>does</v> <s>this</s> <v>work</v>?
Why <v>would</v> <s>reviewers</s> <v>cheat</v>?
<v>Is</v> <s>the fee</s> <v>refunded</v>?
<v>Can</v> <s>we</s> <v>test</v> this?
<v>Does</v> <s>the venue</s> <v>pay</v>?
<s>What</s> <v>makes</v> a review careful?
What if the fee fails?
<v>Do</v> <s>we</s> <v>know</v> which reviews cost more?
<s>We</s> <v>asked</v> which reviews cost more.
After the review is published in a journal <s>the authors</s> <v>may respond</v>.
Once the reviewer reads the paper <s>the venue</s> <v>pays</v>.
When the review arrives <s>the editor</s> <v>reads</v> it.
If we raise the fee <s>reviewers</s> <v>leave</v>.
When the paper is accepted <s>we</s> <v>pay</v>.
Once the fee is paid <s>the venue</s> <v>assigns</v> three reviewers.
Because the fee is small <s>agents</s> still <v>flood</v> the venue.
If the venue tunes the weights properly <s>the mechanism</s> <v>works</v>.
While the audit runs <s>the venue</s> <v>waits</v>.
Once the reviewer reads the paper the venue assigns, <s>payment</s> <v>follows</v>.
<s>We</s> <v>pay</v> once the reviewer reads the paper the venue assigns.
After the review is published in a journal <s>the authors</s> <v>may respond</v> and <s>the editor</s> <v>decides</v>.
When a reviewer submits a review <s>the venue</s> <v>checks</v> it and <v>pays</v> the reviewer.
` });
