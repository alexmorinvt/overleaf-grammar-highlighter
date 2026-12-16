window.BENCH = window.BENCH || [];
BENCH.push({ name: 'corpus-nodetsc', about: 'Node.js TSC meeting minutes', lines: String.raw`
Extracted from tsc-agenda labeled issues and pull requests from the nodejs org prior to the meeting.
<v>Land</v> #34035 on v14 (stream: simpler Readable async iterator) #34680
<s>Myles</s>, possibly Feross, <v>will give</v> some other suggestions.
<v>Rename</v> default branch from "master" to "main" or something similar #33864
Still waiting on GitHub for better tooling
Myles, active open issues on nodejs.dev and citgm, about doing the rename, <s>Myles</s> <v>will do</v> the rename as first test, better <v>understand</v> potential disruption. <s>They</s> also <v>have</v> some CI integration so between the two <s>they</s> <v>touch</v> on a lot of things.
<v>Nominate</v> MoonBall as a collaborator #18793
<v>Distrust</v> Symantec root certs in 10.0/11.0 #14537
Tracking issue for updating TSC on Board Meetings #476
Request to move out of experimental raised
doc for node-addon-api
stream: <v>remove</v> thenable support #40773
trott: <v>Defer</v> to future meeting, maybe when mcollina is here. Not time-sensitive, but <v>is</v> important.
<v>Rename</v> default branch from "master" to "main" #33864
gireeshpunathil: <s>mhdawson</s> <v>has been</v> the champion on this. Still some work to do. (2 repos pending for migration: core and build.) <v>Leave</v> until it gets done, basically.
BridgeAr: <s>My suggestions</s> <v>were</v> concrete and <s>I</s> <v>had hoped</v> that it lower the ambiguity in general. <s>I</s> <v>had</v> a list of nine different points. <s>I</s><v>’m not</v> certain if we have to limit it below that. If anyone believes there is an option that is bad or good, <v>let</v>’s say it. Maybe <v>do</v> it right now?
ronag: <s>I</s> <v>agree</v> with Ruben’s approach.
gireeshpunathil: <s>There</s> <v>is</v> no best option, so <s>one problem</s> <v>is</v> that we don’t have agreement on prioritizing performance or robustness.
BridgeAR: Following on ronag’s words, <s>we</s> <v>can define</v> the options right now.
<v>Migrate</v> all modules to primordials. (Probably not feasible, in Ruben’s opinion.)
<v>Migrate</v> all code to C++.
<v>Ask</v> community in similar fashion as we did with unhandled rejections. <v>Ask</v> community for feedback on performance vs. robustness vs. core maintainability/developer experience.
<v>Move</v> REPL code execution to child process to keep REPL working even if runtime would crash from tampering.
<v>Do</v> 1 or 2 in addition to 7.
<v>Do not port</v> any further code to primordials but <v>do not remove</v> existing primordials either.
ronag: <s>1 and 2</s> <v>are</v> valuable options if the people working on module loaders are interested in putting in that effort.
aduh95: Maybe <s>the clear path forward</s> <v>is</v> to agree on tests that should pass.
tniessen: Every time we change code anywhere, <s>we</s> <v>have</v> to check if it is a dependency of the module loader. Then if we change the module implementation, <s>we</s><v>’ll have</v> to check for new dependencies that are introduced. And now <s>it</s> <v>might not be</v> clear why, for example, crypto module uses primordials.
tniessen: <s>Tests</s> <v>will</v> only <v>tell</v> us if we test every possible thing that can be modified by users.
tniessen: Or just <v>move</v> to C++.
ronag: <s>I</s> <v>guess</v> we can leave that up to the implementing developer.
aduh95: <s>I</s><v>’m not</v> sure about that. <s>I</s><v>’ve written</v> code that tries to change all the builtins and <v>injected</v> and <s>it</s> <v>was giving</v> me the list of all the non-primordials that were affected. Maybe <s>it</s> <v>is</v> possible.
ronag: <v>Let</v>’s continue down the list as these are viable options.
<s>Option 4</s> <v>is not</v> viable.
ronag: <s>There</s> <v>are</v> people that want that. <s>I</s><v>’m not</v> sure if it is a politically viable choice.
ronag: Right, <s>it</s><v>’s</v> robustness vs performance vs. developer experience. What we value the most <v>will guide</v> the decision. If we value developer experience above all else, for example, <s>we</s> <v>won’t want</v> primordials. On the other hand, <s>robustness</s> <v>points</v> to primordials. Maybe <s>the community</s> <v>can help</v> us weigh those things, rather than primordials. On the other hand, <s>we</s> kind of <v>have</v> that in the technical priorities list.
gireeshpunathil: Yeah, <s>primordials</s> <v>may be</v> hard for the community to answer, but <s>robustness vs. performance</s> <v>is</v> something they can weigh in on. And <s>we</s> <v>can do</v> that as an activity in a broader activity.
BridgeAR: On 7, <s>I</s> <v>searched</v> for issues about tampering and <s>they</s> <v>seemed</v> to be about REPL mostly. So <s>we</s> <v>could mitigate</v> that way.
aduh95: <s>I</s> <v>don’t think</v> option 7 should be part of the vote. <s>It</s> <v>doesn’t have</v> to do with what we’re discussing here. <s>Someone</s> <v>can do</v> it or not. But <s>it</s> <v>doesn’t address</v> the issue at hand.
cjihrig: +1 to dropping option 7
BridgeAR: Removing it and number 8.
<v>Invite</v> TSC members in the Google Calendar event for meetings #1133
<v>Ran</v> out of time. Deferred to next week.
<v>move</v> bnb/devenv to nodejs/devcontainer #641
<s>V8 9.7</s> <v>is blocked</v> on a V8 bug: Xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
<v>Remember</v> to nominate people for the contributor spotlight
No update this week
no update this week
<v>Talk</v> about how Node.js is funded - <v>fund</v> maintainers #6626
<v>Talk</v> about how Node.js is funded - foundation and company support #6625
Discussion on sponsors page on Nodejs.org - Xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
Test runner matching every .ts and .js if glob is not provided - Xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
already a fair number of differences in test runner between the LTS versions, current.
FYI as there is no solution that does not cause some group some pain.
Joyee still <v>comes</v> down to using with glob, <v>can</v> <s>we</s> <v>backport</v> so that not included by default
Michael Z, <s>I</s> <v>assume</v> when you say it searches everything <s>I</s> <v>assume</v> you mean it does not include node_modules. Looking at the code <s>that</s> <v>may not be</v> true and <s>it</s> <v>would run</v> tests in the node_modules directory.
Richard, a bit worried if we discuss backporting globs to Node.js 20, <v>seems</v> like we have already pulled back more than normal due to require esm which is good, but <s>other things</s> <v>are being proposed</v> just because we are doing a SemVer minor. <v>Want</v> to be careful about what we pull into 20.
<v>Let</v>'s talk about the CI situation #1614
<v>talked</v> about shutdown problem before, nothing other specific to discuss
<s>Something</s> <v>broke</v> in corepack and <s>we</s> <v>had</v> to do a release in all LTS versions. <s>We</s> <v>are</v> still <v>working</v> on 20. <s>Work around</s> <v>was</v> for people to do corepack install which turned out not to be a huge issue.
<s>Marco’s plan</s> <v>is</v> to
<v>At mention</v> the package maintenance team in the issue
issues on windows, smart os and arm
<s>Richard</s> <v>found</v> out why the V8 CI was broken and <v>opened</v> a PR to fix it
Joyee - startup snapshot - no update
Minutes Google Doc: Xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
Alexis Campailla (TSC)
Jeremiah Senkpiel (TSC)
Michael Dawson (Observer)
<v>Improve</v> process and coordination w/ the Foundation PR team #43
Submitting NodeConf to the Foundation. #28
skipped (<s>we all</s> <v>met</v> yesterday)
Rod: <s>back and forth on Express and the security releases</s> <v>has been</v> pretty good between a few of us and the PR team, <s>Zibby</s> <v>is asking</v> for details on releases, how much detail <v>do</v> <s>we</s> <v>want</v> to go in to there?
<v>need</v> to stand up a TC
` });

BENCH.push({ name: 'corpus-psc', about: 'Python Steering Council updates', lines: String.raw`
<s>Steering Council</s> <v>assigned</v> one another tasks to check-in on and clean up 29 open PEPs in November (Nov 5 and Nov 12 meetings). <v>See</v> PEP repo for details.
1. <v>have</v> a person responsible for the agenda to make sure the agenda is accurate and timed appropriately
<s>Steering Council</s> <v>discussed</v> how a hiring plan can coincide with the Vision Deck and how it would work with sponsor/corporate collaborations. <s>The Vision Deck</s> <v>is</v> an overview document the Steering Council is drafting, which will help develop Python's roadmap for the next 5 years. <s>Goal</s> <v>is</v> to have the Vision Deck complete by PyCon 2020.
<s>Steering Council</s> <v>had</v> a brief discussion about encouraging more candidates to run for the next steering council and that everyone would work on raising awareness for this.
<s>The Steering Council</s> <v>decided</v> it would meet after the 2020 Steering Council vote ended. <s>The Steering Council</s> <v>will meet</v> December 10 and December 17th. <s>The hand-off meeting</s> <v>will happen</v> the first week of January. <s>Ewa</s> <v>will send</v> out a Doodle for the first full week of January once the new Steering Council members are known. <s>It</s> <v>was decided</v> that on January 8th, 2020 the Steering Council will have a hand-off meeting between the 2019 team and 2020 team.
<s>Steering Council</s> <v>discussed</v> PyPI’s typosquatting issues.
<s>Group</s> <v>discussed</v> the status of the GitHub migration plan. <s>Ewa</s> <v>drafted</v> a job description for the Project Manager role to help with the GitHub migration for the Dec 17th SC meeting. <s>The Steering Council</s> <v>reviewed</v> it and <s>Ewa</s> <v>scheduled</v> a call with the GitHub team for late January for next steps.
<s>There</s> <v>was</v> no meeting. <s>Too many people</s> <v>were</v> on vacation.
<s>The SC</s> <v>discussed</v> non-identifier keyword arguments, and <v>prepared</v> a response.
<s>it</s><v>'s not</v> clear that a change breaks backwards compatibility, which is a problem if more changes are added on top
<s>The SC</s> <v>decided</v> to have a conversation about backwards compatibility at the Core Dev Sprint, to get a better feel for how core devs thank about it.
<s>The SC</s> <v>discussed</v> release blockers for 3.11, and <v>decided</v> that fixes for the current issues can be postponed to 3.11.1.
<s>The SC</s> <v>agreed</v> on a date for a meeting with Meta (fb.com) as a PSF Visionary sponsor benefit.
<s>The SC</s> <v>discussed</v> current blockers on updating the policy for the Xxxxxxxx organization on GitHub.
<s>The SC</s> <v>discussed</v> Non-identifier keys in Xxxx arguments and elsewhere, and <v>decided</v> to allow them. <s>Related details</s> <v>will be discussed</v> community-wide, rather than in the SC. <v>See</v> the later [Discourse topic.]
<s>The SC</s> <v>discussed</v> PEP 692 -- using TypedDict for more precise Xxxxxxxxxx typing.
<s>The SC</s> <v>met</v> with Deb (the PSF Executive Director) to discuss details regarding the core dev sprint.
<s>The Steering Council</s> <v>met</v> with the Developer-in-Residence (Łukasz) and <v>discussed</v>:
<s>The SC</s> <v>discussed</v> the Python 3.11 release and the approximate cause of the release blockers, as well as how to improve the situation in the future and how to gather feedback for future release managers.
<s>The SC</s> <v>discussed</v> the status of the repo for planet.python.org. <s>The SC</s> <v>will ask</v> Ee about moving the planet repo over to the PSF organization.
<s>The SC</s> <v>discussed</v> how to move forward with the future of type annotations (PEP 563 – Postponed Evaluation of Annotations and PEP 649 – Deferred Evaluation Of Annotations Using Descriptors). <s>Several maintenance considerations and deprecation strategies</s> <v>were considered</v>, listing things that would break and ways to overcome the challenges.
<s>The SC</s> <v>met</v> with the Developer in Residence and <v>discussed</v>:
An update of the CLA bot, and a future update to EdgeDB 2.0
Possible candidates for blog posts for the community
<s>The SC</s> briefly <v>discussed</v> PEP 649 – Deferred Evaluation Of Annotations Using Descriptors and what is left to decide.
<s>The SC</s> <v>discussed</v> planning of the meeting with Meta as a PSF Visionary sponsor benefit.
<s>The SC</s> <v>discussed</v> possibly delaying 3.11.0 due to a timing conflict with release managers and the core dev sprint and life in general. <s>It</s> <v>was agreed</v> that it is ok to delay 3.11.0 until the 24th of October.
<s>The SC</s> <v>confirmed</v> that 3.12alpha1 is still intended during the dev sprint.
<s>The SC</s> <v>agreed</v> that we want to avoid having people write a PEP after pushing through an implementation.
Bot/CLA hosting and Heroku tiers.
EdgeDB update for the CLA bot.
Blog posts and talk ideas.
<s>The SC</s> <v>discussed</v> details about the organization of the 2022 Core Dev sprints.
<s>The SC</s> <v>discussed</v> resources for mentoring and how to help core devs mentor new contributors.
<s>The SC</s> <v>discussed</v> PEP 674 – Disallow using macros as l-values and the changes that were merged without a PEP accepted in 3.11. <s>Pablo</s> <v>will answer</v> to the discussion that Victor started in discourse.
<s>The SC</s> <v>discussed</v> several aspects on how to deal with breaking changes. <s>It</s> <v>was decided</v> that this will be a discussion point with the rest of the core devs in the core dev sprint.
` });

BENCH.push({ name: 'corpus-til', about: 'short technical notes (simonw/til)', lines: String.raw`
<s>I</s> <v>was writing</v> some code for datasette-auth-tokens that used db.execute_write_fn() like this:
<s>The fix</s> <v>was</v> to add an explicit commit within that write function:
<s>I</s> <v>was trying</v> to run Xxxxxxxx against a large SQLite database file (~7GB) using Xxxxxxxxxxxxxxxxxxxxxxxxxxxxx and <s>I</s> <v>got</v> this error:
<s>I</s> <v>realized</v> that this was because VACUUM uses the Xxxxxx directory, and on this machine that was on a separate volume that did not have enough space.
<s>Enabling them for use with Django</s> <v>turns</v> out to be really easy - <s>it</s> just <v>takes</v> a migration that looks something like this:
<s>It</s> <v>turns</v> out it works just fine!
<s>I</s> <v>tested</v> it in the Pyodide REPL at Xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
Then <s>I</s> <v>tested</v> it like this:
<s>I</s> <v>found</v> the source of this custom package in the Pyodide repository, in the packages/cryptography folder.
<s>That packages/ folder</s> <v>has</v> a whole bunch of other useful modules that have been custom packaged to work with Pyodide. A few that caught my eye:
Here<v>'s</v> what packages/sqlite3/meta.yaml looks like:
<s>One thing</s> I don't understand <v>is</v> why some pure-Python packages such as Click also get this treatment - since those should work if installed directly from PyPI using Xxxxxxxxxxxxxxxxxxxx.
Update: <s>John Ott</s> <v>figured</v> this out. <s>There</s><v>'s</v> an open issue, Remove pure Python packages from the repository, which says:
<s>Chris Coyier</s> <v>wrote</v> about the new Xxxxxxxxxxxxxxxxxxxxx property, which can get a Xxxxxxxxxxxx to automatically expand to fit its content - but currently only in Google Chrome Canary. <s>Chris</s> also <v>linked</v> to his own favourite trick for doing that, using some CSS grid trickery (original idea by Stephen Shaw).
<s>I</s> <v>decided</v> to dig into that grid trick and figure out how it works, as well as adapt it slightly for my own preferences.
Here <v>are</v> <s>the changes</s> I made to the CSS and HTML. <s>I</s><v>'ll describe</v> my finished, adapted version of the trick below.
<s>The goal</s> here <v>is</v> to build a Xxxxxxxxxxxx that expands in height as more content is added to it.
<s>I</s> <v>had</v> an extra goal: <s>I</s> <v>wanted</v> it to start out as a single line of text, then expand to a Xxxxxxxxxxxx should the user hit the enter key.
<s>I</s> <v>should mention</v> that the jury is out on whether or not this is a good idea: <s>users</s> <v>may expect</v> that if they hit enter in a single-line input, they will submit the form. But <s>I</s> <v>want</v> to try it out anyway!
<s>You</s> <v>can try</v> the final effect here. Here<v>'s</v> <s>an animated GIF demo</s>:
<s>The critical trick</s> here <v>is</v> from Chris: <s>that Xxxxxxxxxx attribute</s> <v>has</v> JavaScript that ensures that any time the Xxxxxxxxxxxx value changes, the Xxxxxxxxxxxxxxxxxxxxxxx attribute on the parent Xxxxxxx is updated to match the textarea's value.
<s>We</s> <v>can do</v> that using CSS grid. Here<v>'s</v> <s>a heavily commented version of the CSS</s>:
<s>This</s> <v>sets</v> the Xxxxxxxxxxxxxxxxxxxxxxxxx element up as a CSS grid container, so <s>elements inside it</s> <v>will be positioned</v> using CSS grid.
<s>This</s> <v>is</v> the really clever bit. <s>Using Xxxxxxxxx</s> <v>adds</v> a pseudo-element inside the Xxxxxxxxxxxxxxxxxxxxxxxxx element, directly after the textarea.
<s>The Xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx CSS rule</s> <v>means</v> that the content of this pseudo-element will be the value of the Xxxxxxxxxxxxxxxxxxxxxxx attribute on the parent element.
<s>Chris</s> <v>has</v> a comment about that weird space. <s>I</s> <v>tried</v> removing it and here<v>'s</v> <s>the jumpiness</s> that results:
<s>The textarea</s> <v>doesn't extend</v> in height when you hit newline and are focused on a blank row - <s>you</s> <v>have</v> to type at least one character for it to adjust its size.
<s>That Xxxxxxxxxxxxxxxxxxxxxxx rule</s> <v>causes</v> that content to behave the same as content in a Xxxxxxxxxxxx - <s>spaces and newlines</s> <v>will be preserved</v>. <s>This</s> <v>should keep</v> the hidden pseudo-element the same physical size as the textarea.
<s>These styles</s> <v>apply</v> to both the Xxxxxxxxxxxx and the invisible pseudo-element. <s>They</s> <v>need</v> to be identical to ensure that the invisible pseudo-element accurately reflects the size of the textarea.
Since this CSS is applied to both the Xxxxxxxxxxxx and the Xxxxxxxxx pseudo-element, <s>this</s> <v>is saying</v> that they both occupy the first (and only) cell.
<s>A CSS grid cell</s> <v>will expand</v> to fit its largest content, so <s>that invisible pseudo-element</s> <v>will influence</v> the size of it. Then <s>the Xxxxxxxxxxxx</s> <v>will expand</v> to fit the size of the cell.
<s>It</s><v>'s</v> a really clever hack!
But... <s>I</s> <v>found</v> a limitation. <s>Some browsers</s> <v>preserve</v> the contents of a Xxxxxxxxxxxx if you click forward and backward... but if the page loads and the Xxxxxxxxxxxx has multiple lines of content, <s>the Xxxxxxxxxxxxxxxxxxxxxxx attribute</s> <v>won't be set</v> until you make another edit to it.
So <s>I</s> <v>added</v> this to the bottom of the page:
And with it:
Since publishing this <s>I</s><v>'ve seen</v> (and <v>been pointed</v> to) a frustrating intermittent bug in Mobile Safari: sometimes <s>the effect</s> <v>works</v>, and sometimes <s>it</s> <v>doesn't</v>.
<s>I</s> <v>tried</v> swapping the JavaScript that populates textareas on load from the one using simulated events to this instead, but <s>it</s> <v>didn't help</v>:
<s>I</s> <v>stumbled</v> across an interesting little detail of SQLite today, running the following query:
<s>That Xxxxxxxxxxxx pattern</s> <v>is described</v> here and in this TIL, <s>it</s> <v>returns</v> the current Unix timestamp in milliseconds.
<s>The result of the above query</s> <v>is</v>:
As you can see, <s>the GraphQL query itself</s> <v>is embedded</v> in plain text inside a complex set of escaping tricks.
<s>The Xxxx option</s> <v>stands</v> for Xxxxxxxxxxxxxx - which is described as:
<s>Adding the wrapping double quotes</s> <v>caused</v> the substition result to be treated as a single value.
<s>I</s> <v>was</v> worried that double quotes within the string itself would break out of the pattern, but <s>this Stackoverflow answer</s> <v>reassured</v> me otherwise:
<s>The line doing the work at the end</s> <v>is</v>:
<s>That</s> <v>reads</v> from standard input (Xxx) and <v>creates</v> a Xxxxxxx table in the new Xxxxxxxxxxx SQLite file.
<s>The final table schema</s> <v>looks</v> like this:
<s>I</s> <v>wanted</v> to ensure Xxxxxxxxxxxxxxxxxxxxxxxxxxxx would redirect to Xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx - including any path - using Cloudflare.
<s>Creating a redirect rule</s> that only fires for hits to the Xxxxxxxxxxxxxxxxxxx (as opposed to Xxxxxxxxxxxxxxxxxxxxxxx) hostname <v>was</v> easy. <s>The harder part</s> <v>was</v> figuring out how to assemble the URL.
<s>I</s> eventually <v>found</v> the clues I needed in this Cloudflare blog post. <s>The trick</s> <v>is</v> to assemble a "dynamic" URL redirect using the Xxxxxxxxxx function in the Cloudflare expression language, described here.
Here <v>are</v> <s>the full configuration settings</s> I used for my redirect rule:
` });

BENCH.push({ name: 'corpus-flask', about: 'Flask changelog', lines: String.raw`
<v>Drop</v> support for Python 3.9 and 3.10. Xxxxxx Xxxxxx
<s>Xxxxxxxxxxxxxxxxxxxxxxx</s> <v>does not fail</v> inside async views. Xxxxxx
<v>Relax</v> type hint for passing bytes IO to Xxxxxxxxxxxxx. Xxxxxx
<v>Address</v> more type findings when using mypy strict mode. Xxxxxx
<s>Setting or accessing Xxxxxxxxxxxxxxxx or Xxxxxxxxxxxxxxxx</s> <v>raises</v> a deprecation warning. Xxxxxx
<s>The Xxxxxxxxxxxxx environment variable and Xxxxxxxxxxx attribute</s> <v>are deprecated</v>, removing the distinction between development and debug mode. <s>Debug mode</s> <v>should be controlled</v> directly using the Xxxxxxxxxxx option or Xxxxxxxxxxxxxxxxxxxxxxx. Xxxxxx
<v>Add</v> new customization points to the Xxxxxxxxx app object for many previously global behaviors.
<s>It</s> <v>is</v> no longer <v>required</v> to decorate custom CLI commands on Xxxxxxxxxxx or Xxxxxxxxxxxxxxxxx with Xxxxxxxxxxxxxxxxxxxx, <s>an app context</s> <v>will</v> already <v>be</v> active at that point. Xxxxxx
A new implementation of context preservation during debugging and testing. Xxxxxx
<v>Remove</v> the Xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx options from the Xxxxxxxxxxxxx command. <s>The app</s> <v>is</v> always eager <v>loaded</v> the first time, then lazily <v>loaded</v> in the reloader. <s>The reloader</s> always <v>prints</v> errors immediately but <v>continues</v> serving. <v>Remove</v> the internal Xxxxxxxxxxxxxxxxxx middleware used by the previous implementation. Xxxxxx
<v>Relax</v> type annotation for Xxxxxxxxxxxxxxxxx functions. Xxxxxx
<v>Fix</v> type annotation for Xxxxxxxxxxxxxx, <s>it</s> <v>accepts</v> str or bytes. Xxxxxx
<s>Deleting the session cookie</s> <v>uses</v> the Xxxxxxxxxxxx flag. Xxxxxx
<v>Revert</v> a change to the CLI that caused it to hide Xxxxxxxxxxxxxxx tracebacks when importing the application. Xxxxxx
<v>Support</v> View and MethodView instances with async handlers. Xxxxxx
<s>Nested blueprints</s> <v>are registered</v> with their dotted name. <s>This</s> <v>allows</v> different blueprints with the same name to be nested at different locations. Xxxxxx
<s>Passing Xxxxxxxxxxxxxxx to app factory functions</s> <v>is deprecated</v>. <s>This</s> <v>was not</v> portable outside the Xxxxxxxxx command. <v>Use</v> Xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx if it's needed. Xxxxxx
<v>Add</v> Xxxxxxxxxxxxxxxxxxxx to load config using arbitrary file loaders, such as Xxxxxxxxxxxxx or Xxxxxxxxxxxxx. <s>Xxxxxxxxxxxxxxxxxxxx</s> <v>is deprecated</v> in favor of this. Xxxxxx
When loading a Xxxxxxxx or Xxxxxxxxxxxxx file, <s>the current working directory</s> <v>is</v> no longer <v>changed</v> to the location of the file. Xxxxxx
<v>Add</v> route decorators for common HTTP methods. For example, <s>Xxxxxxxxxxxxxxxxxxxxxxx</s> <v>is</v> a shortcut for Xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx. Xxxxxx
<s>Xxxxxxxxxxxxxxxx</s> <v>takes</v> the same name as Xxxxxxxxxxxxxx (the value passed as Xxxxxxxxxxxxxxxxxxxxxx. <s>This</s> <v>reverts</v> 1.0's behavior of always logging to Xxxxxxxxxxxxxxx, in order to support multiple apps in the same process. <s>A warning</s> <v>will be shown</v> if old configuration is detected that needs to be moved. Xxxxxx
Fixes for Xxxxx import loaders and pytest 5.x. Xxxxxx
<v>Fix</v> registering partials (with no Xxxxxxxxxxxx) as view functions. Xxxxxx
<s>The Xxxxxxxxxxxxxxxxxxxxx environment variable</s> <v>can be set</v> to Xxxxx to skip automatically loading dotenv files. Xxxxxx
<v>Skip</v> Xxxxxxxxxxx when a Flask application is run from the command line. <s>This</s> <v>avoids</v> some behavior that was confusing to debug.
<s>Xxxxxxxxxxxxx</s> <v>can be set</v> to an app factory, with arguments if needed, for example Xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx. Xxxxxx
<s>Xxxxxxxxxxxxxxxxxxxx</s> <v>doesn't cache</v> the result if parsing fails when Xxxxxxxxxx is true. Xxxxxx
<v>Fix</v> a Python warning about imports when using Xxxxxxxxxxxxxxxxxxx. Xxxxxx
Released 2016-05-29, codename Absinthe
<v>Changed</v> logic of before first request handlers to flip the flag after invoking. <s>This</s> <v>will allow</v> some uses that are potentially dangerous but should probably be permitted.
<s>Xxxxxxxxxxx</s> <v>is</v> now <v>stored</v> on the app context instead of the request context.
<v>Added</v> a workaround for chrome's cookies in localhost not working as intended with domain names.
<v>Changed</v> logic for picking defaults for cookie values from sessions to work better with Google Chrome.
<s>Python requirements</s> <v>changed</v>: requiring Python 2.6 or 2.7 now to prepare for Python 3.3 port.
<v>Changed</v> how the teardown system is informed about exceptions. <s>This</s> <v>is</v> now more reliable in case something handles an exception halfway through the error handling process.
<s>The builtin run method</s> now <v>takes</v> the Xxxxxxxxxxxxxxx into account when picking the default port to run on.
<s>Empty session cookies</s> <v>are</v> now <v>deleted</v> properly automatically.
<s>Malformed JSON data</s> <v>will</v> now <v>trigger</v> a bad request HTTP exception instead of a value error which usually would result in a 500 internal server error if not handled. <s>This</s> <v>is</v> a backwards incompatible change.
<v>Fixed</v> an issue where the test client if used with the "with" statement did not trigger the execution of the teardown handlers.
<s>Static file handling for modules</s> now <v>requires</v> the name of the static folder to be supplied explicitly. <s>The previous autodetection</s> <v>was not</v> reliable and <v>caused</v> issues on Google's App Engine. Until 1.0 <s>the old behavior</s> <v>will continue</v> to work but <v>issue</v> dependency warnings.
<s>Flask</s> no longer internally <v>depends</v> on rules being added through the Xxxxxxxxxxxxxxxx function and <v>can</v> now also <v>accept</v> regular werkzeug rules added to the url map.
<v>Added</v> Xxxxxxxxxxxxxxxxxxxx decorator, for functions that should run at the end of a request regardless of whether an exception occurred. Also <s>the behavior for Xxxxxxxxxxxxxxxxx</s> <v>was changed</v>. <s>It</s><v>'s</v> now no longer <v>executed</v> when an exception is raised.
<s>It</s> <v>is not</v> possible to define user exception handlers. That way <s>you</s> <v>can provide</v> custom error messages from a central hub for certain errors that might occur during request processing (for instance database connection errors, timeouts from remote resources etc.).
<s>Static rules</s> <v>are</v> now even in place if there is no static folder for the module. <s>This</s> <v>was implemented</v> to aid GAE which will remove the static folder if it's part of a mapping in the .yml file.
<v>Added</v> the ability to register application wide error handlers from modules.
<v>Fixed</v> a error reporting bug with Xxxxxxxxxxxxxxxxxxxxxx.
<s>Release</s> <v>does</v> no longer <v>include</v> development leftover files (.git folder for themes, built documentation in zip and pdf file and some .pyc files)
<s>Sessions</s> <v>can be set</v> to be permanent now on a per-session basis.
` });

BENCH.push({ name: 'corpus-tuning', about: 'Deep Learning Tuning Playbook', lines: String.raw`
Why a tuning playbook?
Choosing the batch size
The incremental tuning strategy
Determining the number of steps for each training run
Deciding how long to train when training is compute-bound
Saving checkpoints and retrospectively selecting the best checkpoint
<s>Model architectures</s> typically <v>have</v> various hyperparameters that determine the model's size and other details (e.g. number of layers, layer width, type of activation function).
When the accelerators aren't yet saturated, if the batch size doubles, <s>the training throughput</s> <v>should</v> also <v>double</v> (or at least nearly <v>double</v>). Equivalently, <s>the time per step</s> <v>should be</v> constant (or at least nearly constant) as the batch size increases.
<s>This batch size</s> <v>depends</v> on the dataset, model, and optimizer, and <s>it</s> <v>is</v> an open problem how to calculate it other than finding it experimentally for every new problem. 🤖
If there are significant upfront costs to increasing the batch size, <s>it</s> <v>might be</v> better to defer increasing the batch size until the project has matured and it is easier to assess the cost-benefit tradeoff. <s>Implementing multi-host parallel training programs</s> <v>can introduce</v> bugs and subtle issues so <s>it</s> <v>is</v> probably better to start off with a simpler pipeline anyway. (On the other hand, <s>a large speedup in training time</s> <v>might be</v> very beneficial early in the process when a lot of tuning experiments are needed).
<s>Increasing the batch size</s> <v>might not change</v> the resource consumption. For example, if doubling the batch size halves the number of steps required and doubles the number of GPUs used, <s>the total consumption</s> (in terms of GPU-hours) <v>will not change</v>.
<v>Keep</v> this in mind when choosing the batch size at the start of a project. If you need to switch to a different batch size later on, <s>it</s> <v>might be</v> difficult, time consuming, and expensive to re-tune everything for the new batch size.
<s>Batch norm</s> <v>is</v> complicated and, in general, <v>should use</v> a different batch size than the gradient computation to compute statistics. <v>See</v> the batch norm section for a detailed discussion.
On the one hand, <s>training for more steps</s> <v>can improve</v> performance and <v>makes</v> hyperparameter tuning easier (<v>see</v> Shallue et al. 2018).
At a high level, <s>our incremental tuning strategy</s> <v>involves</v> repeating the following four steps:
In other words, <s>we</s> <v>spend</v> most of our time on "exploration" and only a small amount on "exploitation".
<s>Fixed hyperparameters</s> <v>will have</v> their values fixed in the current round of experiments. <s>These</s> <v>are</v> hyperparameters whose values do not need to (or we do not want them to) change when comparing different values of the scientific hyperparameters.
As described below, <s>we</s> <v>could counter</v> this risk by increasing the computational budget, but often <s>our maximum resource budget</s> <v>is</v> less than would be needed to tune over all non-scientific hyperparameters.
Of the various optimizer hyperparameters (e.g. the learning rate, momentum, learning rate schedule parameters, Adam betas etc.), <s>at least some of them</s> <v>will be</v> nuisance hyperparameters because they tend to interact the most with other changes.
Otherwise, <s>we</s> <v>might make</v> unfair comparisons between values of the scientific hyperparameters by not searching possible regions of the nuisance parameter space where better values might lie for some values of the scientific parameters.
<v>Is</v> <s>the search space</s> large enough?
When a very large fraction of points in a study are infeasible <s>we</s> <v>should try</v> to adjust the search space to avoid sampling such points, which sometimes requires reparameterizing the search space.
In some cases, <s>a large number of infeasible points</s> <v>can indicate</v> a bug in the training code.
Even if none of the "best" trials are exhibiting problematic overfitting, <s>there</s> <v>might</v> still <v>be</v> a problem if it occurs in any of the trials.
<s>Selecting the best trial</s> <v>suppresses</v> configurations exhibiting problematic overfitting and <v>favors</v> those that do not. In other words, <s>it</s> <v>will favor</v> configurations with more regularization.
So <s>we</s> <v>must be</v> aware that the "best" trial for each setting of the scientific hyperparameters might be selected in such a way that favors "bad" values of some of the scientific or nuisance hyperparameters.
<s>Our exploration work</s> <v>should have revealed</v> the most essential hyperparameters to tune (as well as sensible ranges for them) that we can use to construct a search space for a final automated tuning study using as large a tuning budget as possible.
For example, when training with the log loss, absent regularization terms, <s>we</s> <v>might see</v> the training loss keep slowly improving until we reach floating point limits as the network weights grow without bound and the predictions of the model on the training set become increasingly confident. In this case, <s>we</s> <v>might say</v> the model "perfectly fit" the training set around the time the misclassification error reached zero on the training set.
Once a given per-trial time limit has generated useful insights, <s>we</s> <v>can increase</v> the training time and <v>continue</v> tuning, double-checking our conclusions from the shorter runs as needed.
Depending on the problem, <s>offline evaluation</s> <v>can be</v> fairly involved and computationally expensive.
<s>Periodic evaluations</s> <v>are</v> the most practical and economical choice, but <v>may not</v> fully <v>represent</v> the production environment.
<s>Our goal during periodic evaluation</s> <v>is</v> to use an expedient proxy of the offline evaluation, without sacrificing the reliability of the signal we get during training.
<s>Readers</s> often <v>wonder</v> how the authors arrived at such a complicated schedule.
<v>Start</v> a single training run with some simple LR decay (or a constant learning rate).
Without expertise in Bayesian optimization and other advanced black box optimization methods, <s>we</s> <v>might not achieve</v> the benefits they are, in principle, capable of providing. <s>It</s> <v>is</v> hard to benchmark advanced black box optimization algorithms in realistic deep learning tuning conditions. <s>They</s> <v>are</v> a very active area of current research, and <s>the more sophisticated algorithms</s> <v>come</v> with their own pitfalls for inexperienced users. <s>Experts in these methods</s> <v>are</v> able to get good results, but in high-parallelism conditions <s>the search space and budget</s> <v>tend</v> to matter a lot more.
<v>Plot</v> training loss curves for learning rates just above lr.
Good for both early and mid training instability, <v>may fix</v> some bad inits that warmup cannot.
A histogram of gradient norms aggregated over all steps
<s>We</s> <v>would prefer</v> to use the term "metaparameter" for learning rates, architectural parameters, and all the other things we tune in deep learning, since it avoids the potential for confusion that comes from misusing the word "hyperparameter" (confusion that is especially likely when discussing Bayesian optimization where the probabilistic response surface models have their own true hyperparameters).
That said, <s>we</s> <v>might make</v> a different choice when publishing a research paper, and <s>we</s> <v>would encourage</v> others to use "metaparameter" instead in most contexts.
<s>We</s> <v>would</v> also <v>like</v> to thank Rohan Anil for useful discussions.
<s>We</s><v>'d love</v> to hear your feedback!
` });

BENCH.push({ name: 'corpus-karpathy', about: 'A Recipe for Training Neural Networks', lines: String.raw`
So <s>I</s> <v>thought</v> it could be fun to brush off my dusty blog to expand my tweet to the long form that this topic deserves. However, instead of going into an enumeration of more common errors or fleshing them out, <s>I</s> <v>wanted</v> to dig a bit deeper and talk about how one can avoid making these errors altogether (or fix them very fast). <s>The trick to doing so</s> <v>is</v> to follow a certain process, which as far as I can tell is not very often documented. <v>Let</v>'s start with two important observations that motivate it.
<s>These libraries and examples</s> <v>activate</v> the part of our brain that is familiar with standard software - a place where clean APIs and abstractions are often attainable. Requests library to demonstrate:
As a result, (and <s>this</s> <v>is</v> reeaally difficult to over-emphasize) <s>a "fast and furious" approach to training neural networks</s> <v>does not work</v> and only <v>leads</v> to suffering. Now, <s>suffering</s> <v>is</v> a perfectly natural part of getting a neural network to work well, but <s>it</s> <v>can be mitigated</v> by being thorough, defensive, paranoid, and obsessed with visualizations of basically every possible thing. <s>The qualities</s> that in my experience correlate most strongly to success in deep learning <v>are</v> patience and attention to detail.
Tips & tricks for this stage:
<v>add</v> significant digits to your eval. When plotting the test loss <v>run</v> the evaluation over the entire (large) test set. <v>Do not</v> just <v>plot</v> test losses over batches and then <v>rely</v> on smoothing them in Tensorboard. <s>We</s> <v>are</v> in pursuit of correctness and <v>are</v> very willing to give up time for staying sane.
<v>init</v> well. <v>Initialize</v> the final layer weights correctly. E.g. if you are regressing some values that have a mean of 50 then <v>initialize</v> the final bias to 50. If you have an imbalanced dataset of a ratio 1:10 of positives:negatives, <v>set</v> the bias on your logits such that your network predicts probability of 0.1 at initialization. <s>Setting these correctly</s> <v>will speed</v> up convergence and <v>eliminate</v> "hockey stick" loss curves where in the first few iteration your network is basically just learning the bias.
<v>overfit</v> one batch. <v>Overfit</v> a single batch of only a few examples (e.g. as little as two). To do so <s>we</s> <v>increase</v> the capacity of our model (e.g. <v>add</v> layers or filters) and <v>verify</v> that we can reach the lowest achievable loss (e.g. zero). <s>I</s> also <v>like</v> to visualize in the same plot both the label and the prediction and ensure that they end up aligning perfectly once we reach the minimum loss. If they do not, <s>there</s> <v>is</v> a bug somewhere and <s>we</s> <v>cannot continue</v> to the next stage.
<v>visualize</v> just before the net. <s>The unambiguously correct place to visualize your data</s> <v>is</v> immediately before your Xxxxxxxxxxxxxxxxxx (or Xxxxxxxxxx in tf). That is - <s>you</s> <v>want</v> to visualize exactly what goes into your network, decoding that raw tensor of data and labels into visualizations. <s>This</s> <v>is</v> the only "source of truth". <s>I</s> <v>can't count</v> the number of times this has saved me and revealed problems in data preprocessing and augmentation.
<s>adam</s> <v>is</v> safe. In the early stages of setting baselines <s>I</s> <v>like</v> to use Adam with a learning rate of 3e-4. In my experience <s>Adam</s> <v>is</v> much more forgiving to hyperparameters, including a bad learning rate. For ConvNets <s>a well-tuned SGD</s> <v>will</v> almost always slightly <v>outperform</v> Adam, but <s>the optimal learning rate region</s> <v>is</v> much more narrow and problem-specific. (Note: If you are using RNNs and related sequence models <s>it</s> <v>is</v> more common to use Adam. At the initial stage of your project, again, <v>don't be</v> a hero and <v>follow</v> whatever the most related papers do.)
Ideally, <s>we</s> <v>are</v> now at a place where we have a large model that is fitting at least the training set. Now <s>it</s> <v>is</v> time to regularize it and gain some validation accuracy by giving up some of the training accuracy. Some tips & tricks:
data augment. <s>The next best thing to real data</s> <v>is</v> half-fake data - <v>try</v> out more aggressive data augmentation.
smaller input dimensionality. <v>Remove</v> features that may contain spurious signal. <s>Any added spurious input</s> <v>is</v> just another opportunity to overfit if your dataset is small. Similarly, if low-level details don't matter much <v>try</v> to input a smaller image.
<v>decrease</v> the batch size. Due to the normalization inside batch norm <s>smaller batch sizes</s> somewhat <v>correspond</v> to stronger regularization. <s>This</s> <v>is</v> because the batch empirical mean/std are more approximate versions of the full mean/std so the scale & offset "wiggles" your batch around more.
<v>try</v> a larger model. <s>I</s> <v>mention</v> this last and only after early stopping but <s>I</s><v>'ve found</v> a few times in the past that larger models will of course overfit much more eventually, but their "early stopped" performance can often be much better than that of smaller models.
random over grid search. For simultaneously tuning multiple hyperparameters <s>it</s> <v>may sound</v> tempting to use grid search to ensure coverage of all settings, but <v>keep</v> in mind that it is best to use random search instead. Intuitively, <s>this</s> <v>is</v> because neural nets are often much more sensitive to some parameters than others. In the limit, if a parameter a matters but changing b has no effect then <s>you</s><v>'d</v> rather <v>sample</v> a more throughly than at a few fixed points multiple times.
Once you find the best types of architectures and hyper-parameters <s>you</s> <v>can</v> still <v>use</v> a few more tricks to squeeze out the last pieces of juice out of the system:
<v>leave</v> it training. <s>I</s><v>'ve</v> often <v>seen</v> people tempted to stop the model training when the validation loss seems to be leveling off. In my experience <s>networks</s> <v>keep</v> training for unintuitively long time. One time <s>I</s> accidentally <v>left</v> a model training during the winter break and when I got back in January <s>it</s> <v>was</v> SOTA ("state of the art").
` });

BENCH.push({ name: 'corpus-cs231n', about: 'CS231n lecture notes', lines: String.raw`
First-order (SGD), momentum, Nesterov momentum
Annealing the learning rate
Per-parameter adaptive learning rates (Adagrad, RMSProp)
In the previous sections <s>we</s><v>'ve discussed</v> the static parts of a Neural Networks: how we can set up the network connectivity, the data, and the loss function. <s>This section</s> <v>is devoted</v> to the dynamics, or in other words, the process of learning the parameters and finding good hyperparameters.
<v>Use</v> only few datapoints. <s>One fix to the above problem of kinks</s> <v>is</v> to use fewer datapoints, since loss functions that contain kinks (e.g. due to use of ReLUs or margin losses etc.) will have fewer kinks with fewer datapoints, so it is less likely for you to cross one when you perform the finite different approximation. Moreover, if your gradcheck for only ~2 or 3 datapoints then <s>you</s> <v>would</v> almost certainly <v>gradcheck</v> for an entire batch. <s>Using very few datapoints</s> also <v>makes</v> your gradient check faster and more efficient.
Here <v>are</v> <s>a few sanity checks</s> you might consider running before you plunge into expensive optimization:
<s>The x-axis of the plots below</s> <v>are</v> always in units of epochs, which measure how many times every example has been seen during training in expectation (e.g. <s>one epoch</s> <v>means</v> that every example has been seen once). <s>It</s> <v>is</v> preferable to track epochs rather than iterations since the number of iterations depends on the arbitrary setting of batch size.
<s>The second important quantity to track while training a classifier</s> <v>is</v> the validation/training accuracy. <s>This plot</s> <v>can give</v> you valuable insights into the amount of overfitting in your model:
<s>We</s> <v>note</v> that optimization for deep networks is currently a very active area of research. In this section <s>we</s> <v>highlight</v> some established and common techniques you may see in practice, briefly <v>describe</v> their intuition, but <v>leave</v> a detailed analysis outside of the scope of the class. <s>We</s> <v>provide</v> some further pointers for an interested reader.
<s>Nesterov Momentum</s> <v>is</v> a slightly different version of the momentum update that has recently been gaining popularity. <s>It</s> <v>enjoys</v> stronger theoretical converge guarantees for convex functions and in practice <s>it</s> also consistenly <v>works</v> slightly better than standard momentum.
<s>The core idea behind Nesterov momentum</s> <v>is</v> that when the current parameter vector is at some position Xxx, then looking at the momentum update above, we know that the momentum term alone (i.e. ignoring the second term with the gradient) is about to nudge the parameter vector by Xxxxxxxx. Therefore, if we are about to compute the gradient, <s>we</s> <v>can treat</v> the future approximate position Xxxxxxxxxxxx as a "lookahead" - <s>this</s> <v>is</v> a point in the vicinity of where we are soon going to end up. Hence, <s>it</s> <v>makes</v> sense to compute the gradient at Xxxxxxxxxxxx instead of at the "old/stale" position Xxx.
However, in practice <s>people</s> <v>prefer</v> to express the update to look as similar to vanilla SGD or to the previous momentum update as possible. <s>This</s> <v>is</v> possible to achieve by manipulating the update above with a variable transform Xxxxxxxxxxxxxxxxxxxxxx, and then expressing the update in terms of Xxxxxxxxx instead of Xxx. That is, <s>the parameter vector</s> we are actually storing <v>is</v> always the ahead version. <s>The equations in terms of Xxxxxxxxx</s> (but renaming it back to Xxx) then <v>become</v>:
<s>We</s> <v>recommend</v> this further reading to understand the source of these equations and the mathematical formulation of Nesterov's Accelerated Momentum (NAG):
However, even after we eliminate the memory concerns, <s>a large downside of a naive application of L-BFGS</s> <v>is</v> that it must be computed over the entire training set, which could contain millions of examples. Unlike mini-batch SGD, <s>getting L-BFGS to work on mini-batches</s> <v>is</v> more tricky and an active area of research.
<s>Large Scale Distributed Deep Networks</s> <v>is</v> a paper from the Google Brain team, comparing L-BFGS and SGD variants in large-scale distributed optimization.
<s>SFO algorithm</s> <v>strives</v> to combine the advantages of SGD with advantages of L-BFGS.
<s>All previous approaches</s> we've discussed so far <v>manipulated</v> the learning rate globally and equally for all parameters. <s>Tuning the learning rates</s> <v>is</v> an expensive process, so <s>much work</s> <v>has gone</v> into devising methods that can adaptively tune the learning rates, and even do so per parameter. <s>Many of these methods</s> <v>may</v> still <v>require</v> other hyperparameter settings, but <s>the argument</s> <v>is</v> that they are well-behaved for a broader range of hyperparameter values than the raw learning rate. In this section <s>we</s> <v>highlight</v> some common adaptive methods you may encounter in practice:
<s>Unit Tests for Stochastic Optimization</s> <v>proposes</v> a series of tests as a standardized benchmark for stochastic optimization.
learning rate decay schedule (such as the decay constant)
But as we saw, <s>there</s> <v>are</v> many more relatively less sensitive hyperparameters, for example in per-parameter adaptive learning methods, the setting of momentum and its schedule, etc. In this section <s>we</s> <v>describe</v> some additional tips and tricks for performing the hyperparameter search:
<v>Gradient check</v> your implementation with a small batch of data and <v>be</v> aware of the pitfalls.
<v>Decay</v> your learning rate over the period of the training. For example, <v>halve</v> the learning rate after a fixed number of epochs, or whenever the validation accuracy tops off.
Practical Recommendations for Gradient-Based Training of Deep Architectures from Yoshua Bengio
` });

BENCH.push({ name: 'corpus-engpractices', about: 'Google code review guide', lines: String.raw`
Note: Always <v>make</v> sure to take into account The Standard of Code Review when considering each of these points.
<v>Does</v> <s>this CL</s> <v>do</v> what the developer intended? <v>Is</v> what the developer intended good for the users of this code? <s>The "users"</s> <v>are</v> usually both end-users (when they are affected by the change) and developers (who will have to "use" this code in the future).
<s>Another time</s> when it's particularly important to think about functionality during a code review <v>is</v> if there is some sort of parallel programming going on in the CL that could theoretically cause deadlocks or race conditions. <s>These sorts of issues</s> <v>are</v> very hard to detect by just running the code and usually <v>need</v> somebody (both the developer and the reviewer) to think through them carefully to be sure that problems aren't being introduced. (<v>Note</v> that this is also a good reason not to use concurrency models where race conditions or deadlocks are possible—<s>it</s> <v>can make</v> it very complex to do code reviews or understand the code.)
<v>Is</v> <s>the CL</s> more complex than it should be? <v>Check</v> this at every level of the CL—<v>are</v> <s>individual lines</s> too complex? <v>Are</v> <s>functions</s> too complex? <v>Are</v> <s>classes</s> too complex? <s>"Too complex"</s> usually <v>means</v> "can't be understood quickly by code readers." <s>It</s> <v>can</v> also <v>mean</v> "developers are likely to introduce bugs when they try to call or modify this code."
<v>Ask</v> for unit, integration, or end-to-end tests as appropriate for the change. In general, <s>tests</s> <v>should be added</v> in the same CL as the production code unless the CL is handling an emergency.
<v>Will</v> <s>the tests</s> actually <v>fail</v> when the code is broken? If the code changes beneath them, <v>will</v> <s>they</s> <v>start</v> producing false positives? <v>Does</v> <s>each test</s> <v>make</v> simple and useful assertions? <v>Are</v> <s>the tests</s> <v>separated</v> appropriately between different test methods?
<v>Remember</v> that tests are also code that has to be maintained. <v>Don't accept</v> complexity in tests just because they aren't part of the main binary.
<v>Did</v> <s>the developer</s> <v>write</v> clear comments in understandable English? <v>Are</v> <s>all of the comments</s> actually necessary? Usually <s>comments</s> <v>are</v> useful when they explain why some code exists, and <v>should not be explaining</v> what some code is doing. If the code isn't clear enough to explain itself, then <s>the code</s> <v>should be made</v> simpler. <s>There</s> <v>are</v> some exceptions (<s>regular expressions and complex algorithms</s> often <v>benefit</v> greatly from comments that explain what they're doing, for example) but mostly <s>comments</s> <v>are</v> for information that the code itself can't possibly contain, like the reasoning behind a decision.
<s>It</s> <v>can</v> also <v>be</v> helpful to look at comments that were there before this CL. Maybe <s>there</s> <v>is</v> a TODO that can be removed now, a comment advising against this change being made, etc.
If a CL changes how users build, test, interact with, or release code, <v>check</v> to see that it also updates associated documentation, including READMEs, g3doc pages, and any generated reference docs. If the CL deletes or deprecates code, <v>consider</v> whether the documentation should also be deleted. If documentation is missing, <v>ask</v> for it.
If it's too hard for you to read the code and this is slowing down the review, then <s>you</s> <v>should let</v> the developer know that and <v>wait</v> for them to clarify it before you try to review it. At Google, <s>we</s> <v>hire</v> great software engineers, and <s>you</s> <v>are</v> one of them. If you can't understand the code, <s>it</s><v>'s</v> very likely that other developers won't either. So <s>you</s><v>'re</v> also <v>helping</v> future developers understand this code, when you ask the developer to clarify it.
If you see something nice in the CL, <v>tell</v> the developer, especially when they addressed one of your comments in a great way. <s>Code reviews</s> often just <v>focus</v> on mistakes, but <s>they</s> <v>should offer</v> encouragement and appreciation for good practices, as well. <s>It</s><v>’s</v> sometimes even more valuable, in terms of mentoring, to tell a developer what they did right than to tell them what they did wrong.
In doing a code review, <s>you</s> <v>should make</v> sure that:
<s>The code</s> <v>is</v> well-designed.
<s>The functionality</s> <v>is</v> good for the users of the code.
<s>The code</s> <v>isn't</v> more complex than it needs to be.
<s>The developer</s> <v>used</v> clear names for everything.
<v>Make</v> sure to review every line of code you've been asked to review, <v>look</v> at the context, <v>make</v> sure you're improving code health, and <v>compliment</v> developers on good things that they do.
` });

BENCH.push({ name: 'corpus-twelvefactor', about: 'The Twelve-Factor App, Config', lines: String.raw`
Resource handles to the database, Memcached, and other backing services
Credentials to external services such as Amazon S3 or Twitter
Per-deploy values such as the canonical hostname for the deploy
<s>Apps</s> sometimes <v>store</v> config as constants in the code. <s>This</s> <v>is</v> a violation of twelve-factor, which requires strict separation of config from code. <s>Config</s> <v>varies</v> substantially across deploys, <s>code</s> <v>does not</v>.
<s>A litmus test</s> for whether an app has all config correctly factored out of the code <v>is</v> whether the codebase could be made open source at any moment, without compromising any credentials.
<v>Note</v> that this definition of "config" does not include internal application config, such as Xxxxxxxxxxxxxxxxxx in Rails, or how code modules are connected in Spring. <s>This type of config</s> <v>does not vary</v> between deploys, and so <v>is</v> best <v>done</v> in the code.
<s>Another approach to config</s> <v>is</v> the use of config files which are not checked into revision control, such as Xxxxxxxxxxxxxxxxxxxxx in Rails. <s>This</s> <v>is</v> a huge improvement over using constants which are checked into the code repo, but still <v>has</v> weaknesses: <s>it</s><v>'s</v> easy to mistakenly check in a config file to the repo; <s>there</s> <v>is</v> a tendency for config files to be scattered about in different places and different formats, making it hard to see and manage all the config in one place. Further, <s>these formats</s> <v>tend</v> to be language- or framework-specific.
<s>The twelve-factor app</s> <v>stores</v> config in environment variables (often shortened to env vars or env). <s>Env vars</s> <v>are</v> easy to change between deploys without changing any code; unlike config files, <s>there</s> <v>is</v> little chance of them being checked into the code repo accidentally; and unlike custom config files, or other config mechanisms such as Java System Properties, <s>they</s> <v>are</v> a language- and OS-agnostic standard.
<s>Another aspect of config management</s> <v>is</v> grouping. Sometimes <s>apps</s> <v>batch</v> config into named groups (often called "environments") named after specific deploys, such as the Xxxxxxxxxxxxx, Xxxxxx, and Xxxxxxxxxxxx environments in Rails. <s>This method</s> <v>does not scale</v> cleanly: as more deploys of the app are created, <s>new environment names</s> <v>are</v> necessary, such as Xxxxxxxxx or Xxxx. As the project grows further, <s>developers</s> <v>may add</v> their own special environments like Xxxxxxxxxxxxxx, resulting in a combinatorial explosion of config which makes managing deploys of the app very brittle.
In a twelve-factor app, <s>env vars</s> <v>are</v> granular controls, each fully orthogonal to other env vars. <s>They</s> <v>are</v> never <v>grouped</v> together as "environments", but instead <v>are</v> independently <v>managed</v> for each deploy. <s>This</s> <v>is</v> a model that scales up smoothly as the app naturally expands into more deploys over its lifetime.
` });

BENCH.push({ name: 'corpus-rustrfc', about: 'Rust RFC 2094', lines: String.raw`
<s>One common problem case</s> <v>is</v> when a reference is assigned into a variable. <v>Consider</v> this trivial variation of the previous example, where the Xxxxxxxxxxxxxxx slice is not passed directly to Xxxxxxxxxxxx, but is instead stored into a local variable:
<s>Another common problem case</s> <v>is</v> when references are used in only one given match arm (or, more generally, one control-flow path). <s>This</s> most commonly <v>arises</v> around maps. <v>Consider</v> this function, which, given some Xxxxx, processes the value found in Xxxxxxxxxx if it exists, or else inserts a default value:
Clearly <s>this workaround</s> <v>is</v> annoying. <s>The problem</s> here, it turns out, <v>is not</v> specific to non-lexical lifetimes per se. Rather, <s>it</s> <v>is</v> that the rules which the borrow checker enforces when a path is borrowed are too strict and do not account for the indirection inherent in a borrowed reference. <s>This RFC</s> <v>proposes</v> a tweak to address that.
Initially, <s>we</s> <v>will describe</v> a basic design focused on control-flow within one function.
<s>We</s> <v>will explain</v> the design with reference to a running example, called Example 4. After presenting the design, <s>we</s> <v>will apply</v> it to the three problem cases, as well as a number of other interesting examples.
<s>The key point of this example</s> <v>is</v> that the variable Xxxxx should only be considered borrowed at points 0 and 3, but not point 1. <s>Xxxxx</s>, in contrast, <v>should be considered</v> borrowed at points 2 and 3. <s>Neither of them</s> <v>need</v> to be considered borrowed at point 4, as the reference Xxx is not used there.
<s>The inference algorithm</s> <v>works</v> by analyzing the MIR and creating a series of constraints. <s>These constraints</s> <v>obey</v> the following grammar:
<s>The key point</s> here <v>is</v> that we create a reference Xxx by reborrowing Xxxxx; <s>Xxx</s> <v>is</v> then later <v>used</v> in the final line of the program. <s>This use of Xxx</s> <v>must extend</v> the lifetime of the borrows used to create both Xxx and Xxx. Otherwise, <s>one</s> <v>could access</v> (and <v>mutate</v>) the same memory through both Xxxx and Xxxx. (In fact, <s>the real rustc</s> <v>did</v> in its early days <v>have</v> a soundness bug much like this one.)
<s>The second case</s> <v>is</v> when the memory referenced by R is accessed, but through an alias (or move):
<s>The constraints generated</s> <v>will be</v> as follows:
Effectively, <s>we</s> <v>wind</v> up with the same constraints as before, but where we only had Xxxxxxxxxx/Xxxxxxxxxx constraints before (due to subtyping), <s>we</s> now also <v>have</v> Xxxxxxxxxx and Xxxxxxxxxx constraints:
<s>The key point</s> <v>is</v> that the new constraints don't affect the final answer: <s>the new constraints</s> <v>were</v> already <v>satisfied</v> with the older answer.
If we did not add such edges, <s>the result</s> <v>would</v> also <v>allow</v> a number of surprising programs to type-check. For example, <s>it</s> <v>would be</v> possible to borrow local variables with Xxxxxxxxx lifetime, so long as the function never returned:
<s>This</s> <v>poses</v> no problem for our analysis, however, because Xxxxxxxx "may dangle" during the drop, and hence is not considered live.
Furthermore, <s>we</s> <v>can elaborate</v> the set to include Xxxxxxxxx for every named lifetime Xxxx such that Xxxxxxxx. <s>This</s> <v>is</v> because, if Xxxxxxxx, then we know that Xxxx doesn't end up until Xxxx has already ended.
the lvalue that was borrowed (e.g., Xxx or Xxxxxxxxxx).
if this is a borrow statement, <s>the corresponding loan</s> <v>is generated</v>;
if this is an assignment Xxxxxxxxxxxxxxx, then <s>any loan for some path P</s> of which Xxxx is a prefix <v>is killed</v>.
<s>The last point</s> <v>bears</v> some elaboration. <s>This rule</s> <v>is</v> what allows us to support cases like the one in Problem Case #4:
<v>Note</v> that moves count as "deep writes".
<s>A deep access</s> <v>means</v> that all data reachable through a given lvalue may be invalidated or accessed by this action.
so: <s>reading a path like Xxxxxxx</s> <v>is</v> illegal if Xxx or Xxxxx is mutably borrowed
<s>Part of the reason</s> that Rust currently uses lexical scopes to determine lifetimes <v>is</v> that it was thought that they would be simpler for users to reason about. <s>Time and experience</s> <v>have not borne</v> this hypothesis out: for many users, <s>the fact</s> that borrows are "artificially" extended to the end of the block <v>is</v> more surprising than not. Furthermore, <s>most users</s> <v>have</v> a pretty intuitive understanding of control flow (which makes sense: <s>you</s> <v>have</v> to, in order to understand what your program will do).
An intervening point that might have invalidated the reference (A).
<s>This approach</s> <v>is</v> similar to what we do today, but <s>we</s> often <v>neglect</v> to mention this third point, where the next use occurs. <v>Note</v> that the "point of error" remains the second action -- that is, <s>the error</s>, conceptually, <v>is</v> to perform an invalidating action in between two uses of the reference (rather than, say, to use the reference after an invalidating action). <s>This</s> actually <v>reflects</v> the definition of undefined behavior more accurately (that is, <s>performing an illegal write</s> <v>is</v> what causes undefined behavior, but <s>the write</s> <v>is</v> illegal because of the latter use).
None at present.
` });

BENCH.push({ name: 'corpus-pep8', about: 'PEP 8', lines: String.raw`
<s>This style guide</s> <v>evolves</v> over time as additional conventions are identified and past conventions are rendered obsolete by changes in the language itself.
<s>One of Guido's key insights</s> <v>is</v> that code is read much more often than it is written. <s>The guidelines provided here</s> <v>are intended</v> to improve the readability of code and make it consistent across the wide spectrum of Python code. As Xxxx says, "<s>Readability</s> <v>counts</v>".
In particular: <v>do not break</v> backwards compatibility just to comply with this PEP!
1. When applying the guideline would make the code less readable, even
Tabs or Spaces?
<s>Spaces</s> <v>are</v> the preferred indentation method.
<v>Limit</v> all lines to a maximum of 79 characters.
<s>Some teams</s> strongly <v>prefer</v> a longer line length. For code maintained exclusively or primarily by a team that can reach agreement on this issue, <s>it</s> <v>is</v> okay to increase the line length limit up to 99 characters, provided that comments and docstrings are still wrapped at 72 characters.
<s>The preferred way of wrapping long lines</s> <v>is</v> by using Python's implied line continuation inside parentheses, brackets and braces. <s>Long lines</s> <v>can be broken</v> over multiple lines by wrapping expressions in parentheses. <s>These</s> <v>should be used</v> in preference to using a backslash for line continuation.
<v>Make</v> sure to indent the continued line appropriately.
<v>Use</v> blank lines in functions, sparingly, to indicate logical sections.
<s>Python</s> <v>accepts</v> the control-L (i.e. ^L) form feed character as whitespace; <s>many tools</s> <v>treat</v> these characters as page separators, so <s>you</s> <v>may use</v> them to separate pages of related sections of your file. <v>Note</v>, <s>some editors and web-based code viewers</s> <v>may not recognize</v> control-L as a form feed and <v>will show</v> another glyph in its place.
When importing a class from a class-containing module, <s>it</s><v>'s</v> usually okay to spell this:
<v>Avoid</v> extraneous whitespace in the following situations:
<v>Don't use</v> spaces around the Xxxxx sign when used to indicate a keyword argument, or when used to indicate a default value for an unannotated function parameter:
<s>Compound statements</s> (multiple statements on the same line) <v>are</v> generally <v>discouraged</v>:
When to Use Trailing Commas
<s>Trailing commas</s> <v>are</v> usually optional, except they are mandatory when making a tuple of one element. For clarity, <s>it</s> <v>is recommended</v> to surround the latter in (technically redundant) parentheses:
<s>You</s> <v>should use</v> one or two spaces after a sentence-ending period in multi-sentence comments, except after the final sentence.
<s>Block comments</s> generally <v>apply</v> to some (or all) code that follows them, and <v>are indented</v> to the same level as that code. <s>Each line of a block comment</s> <v>starts</v> with a Xxxxx and a single space (unless it is indented text inside the comment).
<s>Names</s> that are visible to the user as public parts of the API <v>should follow</v> conventions that reflect usage rather than implementation.
Xxxxxxxxxxxxxxxxxxxxxxxxxxxxxx: weak "internal use" indicator. E.g. <s>Xxxxxxxxxxxxxxxxxxx</s> <v>does not import</v> objects whose names start with an underscore.
Xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx: used by convention to avoid conflicts with Python keyword, e.g. :
Xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx: "magic" objects or attributes that live in user-controlled namespaces. E.g. Xxxxxxxxxxxx, Xxxxxxxxxxxxxx or Xxxxxxxxxxxx. Never <v>invent</v> such names; only <v>use</v> them as documented.
When an extension module written in C or C++ has an accompanying Python module that provides a higher level (e.g. more object oriented) interface, <s>the C/C++ module</s> <v>has</v> a leading underscore (e.g. Xxxxxxxxxxx).
<s>Names of type variables introduced in Xxxxx</s> <v>should</v> normally <v>use</v> CapWords preferring short names: Xxxxx, Xxxxxxxxxx, Xxxxxxx. <s>It</s> <v>is recommended</v> to add suffixes Xxxxxxx or Xxxxxxxxxxx to the variables used to declare covariant or contravariant behavior correspondingly:
Function and Method Arguments
Always <v>use</v> Xxxxxxxx for the first argument to instance methods.
Always <v>use</v> Xxxxxxx for the first argument to class methods.
<s>Public attributes</s> <v>are</v> those that you expect unrelated clients of your class to use, with your commitment to avoid backwards incompatible changes. <s>Non-public attributes</s> <v>are</v> those that are not intended to be used by third parties; <s>you</s> <v>make</v> no guarantees that non-public attributes won't change or even be removed.
<s>Comparisons to singletons like None</s> <v>should</v> always <v>be done</v> with Xxxxxx or Xxxxxxxxxx, never the equality operators.
For sequences, (strings, lists, tuples), <v>use</v> the fact that empty sequences are false:
<s>The Python standard library</s> <v>should be</v> conservative in adopting such annotations, but <s>their use</s> <v>is allowed</v> for new code and for big refactorings.
For code that wants to make a different use of function annotations <s>it</s> <v>is recommended</v> to put a comment of the form:
<s>Users</s> who don't want to use type checkers <v>are</v> free to ignore them. However, <s>it</s> <v>is expected</v> that users of third party library packages may want to run type checkers over those packages. For this purpose <s>Xxxxx</s> <v>recommends</v> the use of stub files: .pyi files that are read by the type checker in preference of the corresponding .py files. <s>Stub files</s> <v>can be distributed</v> with a library, or separately (with the library author's permission) through the typeshed repo [5].
` });

BENCH.push({ name: 'corpus-arxiv', about: 'arXiv cs.LG abstracts', lines: String.raw`
<s>General and expressive humanoid whole-body control</s> <v>requires</v> tracking diverse human motions while maintaining safety in the physical world. In this work, <s>we</s> <v>present</v> SuperSafe, a whole-body humanoid control framework that jointly synthesizes a safe tracking policy and its candidate forward invariant set as the safety certificate.
<s>Neither method</s> <v>requires</v> an input evolution model or an explicit input estimate. <s>The gain</s> <v>minimizes</v> the posterior covariance within the retained input-free linear correction subspace under the adopted moment approximation.
<s>Both algorithms</s> <v>are</v> independently <v>tuned</v> on training records and <v>evaluated</v> on four held-out realizations per damage and noise condition. <s>All 64 held-out runs</s> <v>complete</v> successfully.
<s>Stiffness identification</s> <v>is</v> comparable, while the unscented method reduces the mean final joint parameter error from 13.025% to 10.696% in the damaged hysteretic benchmark under elevated noise. <s>The Jacobian method</s> <v>performs</v> better in the healthy hysteretic benchmark under baseline noise.
<s>These preliminary results</s> <v>demonstrate</v> feasibility and scenario-dependent trade-offs, rather than universal superiority. <s>The detailed derivation</s> <v>distinguishes</v> exact input cancellation from approximate nonlinear statistical moments.
<s>World models</s> <v>have become</v> foundational environments for agent training, as training in imagination is more efficient than collecting expensive real-world interactions. However, <s>no existing mechanism</s> <v>can verify</v> whether a deployed agent originated from a specific world model.
<s>The watermark</s> <v>can</v> later <v>be recovered</v> by querying the agent alone to determine whether the agent was trained in a given world model. To embed the watermark, <s>the owner of a world model</s> <v>uses</v> a secret key to select certain latent states, referred to as anchor latents, and <v>pairs</v> each anchor latent with an anchor action.
<s>The world model</s> <v>is</v> then slightly <v>biased</v> whenever an agent takes the anchor action near an anchor latent. Through ordinary reinforcement learning, <s>the agent</s> <v>absorbs</v> a preference for the anchor actions near those latents.
<s>We</s> <v>evaluate</v> our method across five state-of-the-art world models and <v>obtain</v> high detection rates at low false-positive rates, while retaining the task performance of the marked agents.
<s>We</s> <v>determine</v> the cost of allowing a convex loss to change between rounds of a one-dimensional bandit problem. With Xxx rounds and convex losses from Xxxxxxx to Xxxxxxx, <s>the minimax expected regret against the best fixed point in hindsight</s> <v>is</v> of order Xxxxxxxxxxxxxxxxxx.
<s>We</s> <v>call</v> this change shared drift. <s>We</s> <v>study</v> maintenance in systems where all tasks continue to use the same updated shared state.
<s>Private Functional Maintenance (PFM)</s> <v>stores</v> target inputs and logits after initial target training. At each scheduled repair, <s>PFM</s> <v>holds</v> the current shared state fixed and <v>retunes</v> only the earlier task's existing private adapter by knowledge distillation (PFM-KD).
In a 36-run TweetEval grid, <s>30 runs</s> <v>meet</v> the acquisition criterion; <s>28 of these</s> <v>exhibit</v> persistent harm without maintenance. <s>Estimated score gains with PFM</s> <v>are</v> positive in all 28 cases.
In a controlled mixed-task stream, <s>periodic PFM</s> <v>reaches</v> 92.51% QNLI accuracy versus 79.74% without maintenance. On held-out examples, <s>PFM</s> <v>brings</v> predictions closer on average to those made just after initial target training.
For the QT interval, <s>delayed adaptation to heart rate</s> <v>is</v> well <v>established</v> as QT-RR hysteresis; <s>T-amp</s> <v>may exhibit</v> similar heart-rate dependence, differing between exercise and recovery at the same rate, while a single average value cannot capture these dynamics. <s>Further research</s> <v>is needed</v> to understand how T-amp dynamic patterns contribute to risk, particularly in ambulatory ECG, where heart-rate trajectories significantly differ across subjects.
<s>We</s> <v>formulate</v> T-amp adaptation to heart rate as a subject-specific system-identification problem. Using ambulatory Holter ECG, <s>we</s> <v>train</v> linear, LSTM, and Mamba sequence-to-sequence (Seq2Seq) models to predict per-beat T-amp from recent RR-interval history.
<s>These findings</s> <v>suggest</v> that T-amp adaptation to heart rate can be used as a biologically interpretable phenotype for prospective evaluation.
<s>The standard approximation guarantee of Xxxxxxxxxxx</s> never <v>exceeds</v> Xxxxxxx of the optimum, even for modular functions, on which batch greedy is optimal. <s>We</s> <v>bridge</v> this gap by incorporating curvature Xxx, the largest fraction of its marginal gain that an item can lose as the selected set grows.
<s>The controller</s> also <v>remains</v> robust to unseen defect strengths and spatial extents. <s>It</s> substantially <v>outperforms</v> constant-direction driving and <v>achieves</v> average travel times close to those of a fully informed numerical benchmark for successfully completed trajectories.
Whether transformer language models genuinely acquire substructural invariants -- unrestricted structural use, affine use-at-most-once ownership, and linear use-exactly-once quantum resource conservation -- <v>is</v> typically <v>confounded</v> by uneven pretraining exposure and non-isomorphic benchmarks. <s>We</s> <v>compile</v> canonical stabilizer directed acyclic graphs (ResourceFlowDAG) one-to-one into Structural Python, Affine Move-Only Rust (edition 2024), and Linear Stim QEC (evaluated strictly under the classical Stim stabilizer simulator rather than physical quantum hardware), paired with four-way formal verifiers and counterfactual anti-shortcut suites across zero-code, math-only, and code-pretrained 1B DataDecide models on TPU v5e.
First, <s>a gating mechanism</s>, a fixed ternary multiplexer on the state update, <v>gives</v> the recurrence an additive path across the unroll and <v>extends</v> the network to long-horizon specifications with nested windows of up to Xxxx ticks. Second, <s>we</s> <v>harden</v> the gated network into a finite-state circuit over Kleene's three values and <v>certify</v> it by bounded model checking in the Z3 solver against the exact online monitor, synthesized as a circuit of the same kind.
<s>The certified property</s> <v>lets</v> the circuit's eight-trit thermometer code of the robustness err by at most a fixed number of thresholds against a verdict the exact monitor has decided, and <s>Xxx-induction</s> <v>extends</v> a certificate to every horizon. <s>A composite</s>, the exact monitor overriding the learned circuit where decided, <v>holds</v> the property for both verdicts by construction.
Third, <s>we</s> <v>demonstrate</v> the approach on a Boston Dynamics Spot quadruped running a parkour course and on an aircraft collision-avoidance simulator. <s>We</s> <v>demonstrate</v> the certification of the learned runtime monitor on these use cases.
` });
