# How the book teaches R

*Stage 2 of the OER style guide · Chapter evidence · v0.1 · December 27, 2026*

**What should the student still have to figure out?** In [Chapter 10][src-10-337-346], the learner expects seven columns. R reports seven. Why keep looking? As the chapter puts it, “the wrong seven columns could still remain.” The reader has to decide whether the column names support the conclusion. A check becomes a reason to think.

The Fall editor recorded the reasoning behind earlier decisions in `fall-2026-editorial-decisions.md`. This companion describes what readers encounter across [all 17 chapters][snapshot]. The links point to the source passages examined. The observations and questions here are open for discussion.

## Does it sound like the same teacher?

**Usually, yes.** All 17 Overviews address the reader as *you*. The stronger evidence is what happens when a learner could reasonably wonder whether something went wrong. The author often names the doubt, gives the reader a way to investigate and leaves the explanation to them.

| Passage | What the language does |
|---|---|
| [“No Error?”][src-2-163-188] | Chapter 2 anticipates a reader whose script behaves differently from the example. The next sentence offers a testable explanation. The reader may already have created the object. |
| [“You do not need to understand the whole help page before you can use one useful part of it.”][src-5-498-509] | Chapter 5 makes a difficult task smaller while leaving the reader to find the relevant argument. |
| [“Either result is okay.”][src-7-804-828] | In Chapter 7, the Console and Knit may use the same working directory or different ones. This sentence gives both readers somewhere to go. Each has to account for the evidence. |
| [“I will check just those cars.”][src-13-472-500] | In Chapter 13, the writer narrows a question, tests it, then leaves a causal question for later. A beginner gets to hear the reasoning behind the next command. |
| [“When would adding `\\b` around a word **not** be a good idea?”][src-17-590-592] | Chapter 17 asks for a limit on a method the reader has just learned. There is no sentence starter or answer to copy. |

The role of the speaker changes with the work. Compare [“I do not recommend”][src-1-238-244], an instructor advising a beginner, with [“I predict”][src-3-775-797], a sentence the learner completes. In [Chapter 14][src-14-7-14], *we* recalls shared experience. A search-and-replace pass on pronouns would erase these distinctions.

The voice also has room for humor. [A friend brings a 3D-printed die to a game][src-15-808-818]. The reader has a reason to investigate fairness. The exercise simulates a model and leaves the claim about the actual die open.

## A reading path through all 17 chapters

Each entry pairs a move the book makes with a decision the reader still owns. The module links lead to the book’s own accounts of the learning skills.

### 💪 [Tenacity][src-M1-5-15]

The opening module is short. Persistence is visible in the sequence of actions even when the arm symbol is absent.

| Chapter | What the book supplies | What the learner figures out |
|---|---|---|
| [1 · Navigation][src-1-130-167] | The Console prints nothing after an assignment. The text points to the Environment and models two ways to retrieve a value. | In [Task 1][src-1-511-525], how can I show what R stored? Printing a value is evidence here. |
| [2 · Scripts][src-2-262-282] | A failed line and its error message can stay in the script as comments. The [closing check][src-2-795-802] asks about two particular rows. | What caused the failure? Even after a clean run, do the values in those rows belong together? |

### ✍️ [Transparency][src-M2-21-33]

A memo lets another reader trace a choice. It can also help the writer reconstruct an earlier decision.

| Chapter | What the book supplies | What the learner figures out |
|---|---|---|
| [3 · Vectors][src-3-113-129] | Two ways to start notes, [one response to each prompt][src-3-309-327], and a [partial Practice Space notebook][src-starter-30-44]. | Where do I insert the chunk? How does the output compare with the prediction I wrote above it? |
| [4 · Structures][src-4-494-538] | A named logical vector sits between the comparison and the filtered result. | What does a particular `FALSE` do to the value in that position? Explaining the mask requires more than reporting a count. |

### 🦁 [Courage][src-M3-23-37]

The decision to change strategies is part of the lesson. Asking for help and making a complicated call easier to inspect are two ways to do that.

| Chapter | What the book supplies | What the learner figures out |
|---|---|---|
| [5 · Help!][src-5-595-629] | An unhelpful mean gives the reader a reason to consult a help page. [Practice][src-5-938-961] includes a deliberately broken file. | Which argument matters? What changed when I tried it? The explanation belongs near the correction. |
| [6 · Missing Values][src-6-234-266] | Intermediate objects expose what a nested call does. Separate random draws may differ. | [Which version would I debug][src-6-620-634], and what could I inspect along the way? |

### 🧭 [Autonomy][src-M4-25-39]

The next step can depend on the folder, the object or the computer in front of the reader.

| Chapter | What the book supplies | What the learner figures out |
|---|---|---|
| [7 · Importing Data][src-7-731-745] | Guided work becomes the practice notebook. Tasks 1–7 carry memos, Task 8 saves selected objects and Tasks 9–13 stay outside the notebook. | Where did R look for the file? How can I tell whether I need to move it or change where R is looking? |
| [8 · Indexing][src-8-294-339] | Several ways to select the same column expose different return structures. | [Does the next operation][src-8-584-590] need a data frame or the values inside a column? |
| [9 · Git and GitHub][src-9-699-739] | The lowercase L in `ls` is explained beside the command. A checkpoint asks readers what they found. | Which route applies to my computer? The [Git workflow][src-9-1518-1528] supplies the practice in this chapter. |

### 🤔 [Open-mindedness][src-M5-25-41]

A check supplies evidence. The next question is whether another interpretation still fits it.

| Chapter | What the book supplies | What the learner figures out |
|---|---|---|
| [10 · And, Or, and Membership][src-10-337-346] | Counting columns and examining their names answer different questions. [Task 7][src-10-1122-1138] returns to this idea with rows. | What would convince me that two filters kept the same records? |
| [11 · dplyr Subsetting][src-11-785-818] | A preview can make a vector and a one-column data frame look alike. The next task compares the state values before and after filtering. | What else could I check besides `head()`? What did the first check tell me that the second could not? |

### 🐱 [Curiosity][src-M6-25-35]

A question is small enough to pursue when the learner can name a useful next check. Sometimes the responsible decision is to pause.

| Chapter | What the book supplies | What the learner figures out |
|---|---|---|
| [12 · Recoding][src-12-400-423] | The narrator investigates why 55 became “Medium.” Two comparisons are true. Only the first matching rule determines the result. | When does changing the order of two rules change a classification, even though the code still runs? |
| [13 · Grouped Summaries][src-13-472-500] | Nine possible combinations produce eight rows. The narrator investigates just one cylinder group. | Which combination is absent? Can the counts explain why it is absent? |
| [14 · Chaining][src-14-175-201] | The summary has six rows. Adding the group counts accounts for all 28 retained cars. | Did the pipeline drop more cars or change what one row represents? [Which causal question must wait?][src-14-282-286] |

### ✔️ [Thoroughness][src-M7-7-31]

The theme asks how far familiar ideas travel. The checkmark ✔️ invites a connection. The green check ✅ directs a check of evidence.

| Chapter | What the book supplies | What the learner figures out |
|---|---|---|
| [15 · Probability functions][src-15-370-380] | Adding corresponding vector elements explains how two simulated rolls become one total per trial. | With [300 and 5,221 rolls][src-15-876-880], should I compare counts or proportions? Why? |
| [16 · ggplot2][src-16-198-211] | A pipe, a comma and a plot-building `+` each signal that something follows. The text separates the jobs they perform. | What does the next layer inherit, and what does it add to the plot? |
| [17 · String Detect][src-17-343-366] | Familiar indexing retrieves passages for inspection. One passage can contain several occurrences. | What have I counted? What can I infer after reading the surrounding text? |

## Differences that serve a purpose

The Fall history documents the reasons for varying the memo load, making the Git workflow its own practice and reducing report setup reminders. The current chapters show where those decisions matter.

**Where the explanation lives.** In a script, [a failed attempt can remain visible behind `#`][src-2-267-282]. In [an R Notebook][src-3-309-327], the writer puts a memo in a paragraph outside the chunk. In [Quarto][src-12-693-741], the worked example separates the heading, code and paragraph. The intellectual work travels across formats. Its location changes.

**How much to supply.** [Chapter 10][src-10-705-713] offers experienced Quarto users a choice. [Chapter 11][src-11-39-54] teaches the new format. Practice Spaces [12][src-12-699-739], [13][src-13-660-701] and [14][src-14-321-371] model complete Quarto headers. [15][src-15-754-762], [16][src-16-538-546] and [17][src-17-412-420] refer back to established settings and retain task headings. The reporting reminders get shorter while the reasoning stays explicit. Chapter 14 also permits a familiar alternative file type.

**What counts as a response.** [Chapter 3][src-3-920-925] accounts separately for a prediction, seven Comments, four Reflections and a written Check. [Chapter 8][src-8-1003-1014] gives a choice of response in Tasks 1–7. Task 8 saves selected objects. [Chapter 12][src-12-743-756] distinguishes predictions from the choice of Comment or Reflect. [Chapter 14][src-14-373-382] distinguishes the final pipeline from [optional drafting support][src-14-402-410]. Later tasks sometimes require only an explanation or reflection, as in [15][src-15-783-791], [16][src-16-566-573] and [17][src-17-430-439]. Counting chunks cannot tell an editor how many memos a chapter asks for.

**When the report is finished.** In [Chapter 6][src-6-705-732], the last reflection draws on the coding experience and precedes the final knit. In [Chapter 10][src-10-1212-1242], the reader sees the question in Task 9 and answers it after inspecting the report in Task 10. [Chapter 11][src-11-920-931] asks after inspection. Both return the learner to the source, then to a newly generated report. Moving every reflection above the first render would take away evidence those two questions use.

**Where help enters.** [Chapter 1][src-1-199-203] offers a naming-rule example. [Chapter 2][src-2-659-668] shows two ways to ask for help and asks the learner to verify a suggestion. [Chapter 3][src-3-706-716] uses an inline AI tip and a conditional Cite memo. [Chapter 12][src-12-750-758] distinguishes a quotation from the learner’s own account. Across these examples, can another reader tell what the learner understood and what help contributed?

## Places worth another look

These are findings for review. The book and its rendered pages establish what is visible. A learner walkthrough would help determine which differences actually cause difficulty.

### Issues a reader can encounter

| Location | Evidence and consequence |
|---|---|
| [1 · RStudio Interface][src-1-34-43] | The prose points to a gray instruction box below. Its only line is an R comment inside a chunk with `echo=FALSE`. The local HTML goes directly to the four panes. A beginner can look for a box that never appears. |
| [8 · Single brackets][src-8-546-555] | The operator table says a one-column selection remains a data frame. The [earlier example][src-8-294-335] shows why syntax matters. In a base data frame with a character column, `d["shade"]` and `d[, "shade", drop = FALSE]` kept a data frame in a local test. `d[, "shade"]` returned a vector. |
| [10 · Task 7][src-10-1109-1134] | “In the next two steps” tells readers to remove underscores on one side of a comma. Those steps filter and compare. The two-sided blanks occur in [Task 8, Steps 3 and 4][src-10-1173-1189]. The hint could travel there without giving away which position to use. |
| [11 · YAML][src-11-85-123] | The example displays `embed-resources: true`. The field-by-field explanation skips it and describes `code-fold: false`, absent from that example. Readers cannot match each explanation to a line. |
| [15 · Histograms][src-15-71-146] and [16 · Plots][src-16-135-182] | In the local chapter HTML, 11 of 12 images in Chapter 15 and all 12 in Chapter 16 lack an `alt` attribute. The [right-skewed histogram][src-15-140] supplies an existing counterexample. A figure-by-figure review would consider the surrounding prose and which features the reader must interpret. |

### Wording that leaves room for two readings

- **Data or punctuation?** [Chapter 2][src-2-655-659] asks for commas and quotation marks. The [Task 6 list][src-2-763-770] puts commas inside quoted names and the code puts them outside. A length check passes either way. If the strings are compared elsewhere, punctuation changes the values.
- **When is reflection expected?** [Chapter 4][src-4-389-402] asks readers to complete every task and ties reflection to changes in understanding. [Task 6][src-4-545-551] consists of a reflection. Separately, [the scores][src-4-447-454] omit the [cutoff of 80][src-4-494-510], so the output alone cannot distinguish `>` from `>=`. These are observations only.
- **What has the reader already seen?** [Chapter 5’s table][src-5-557-567] describes what `na.rm = TRUE` does. [The later invitation][src-5-597-611] says the reader has yet to learn how to change that behavior. Finding the answer independently in Help is a distinct skill.
- **What if it worked?** [Chapter 6][src-6-707-719] asks for a place where code behaved unexpectedly. [Chapter 11][src-11-926-931] asks whether anything failed or changed. Only the second wording explicitly accommodates an uneventful run.
- **One response or two sentences?** [Chapter 13][src-13-705-720] offers a choice of memo. [Task 3][src-13-853-881] and the [final checklist][src-13-1029-1039] call for both inline sentences. It is worth distinguishing the report content from the choice of reflection.
- **Convention or requirement?** [Chapter 16][src-16-137-153] says to start every plot with a pipe, then shows a valid unpiped call. A local practice preference can sound like an R syntax rule.

### Differences across pages

The [home page][src-home-43-56] uses 🗣 for the broad Reflect stage. The [symbol key][src-home-114-134] separates 🗣 Comment from 🪞 Reflect and calls the 🧶 action *Knit* for both file formats. [Chapter 11][src-11-41-48] distinguishes *Render*. The [Transparency page][src-M2-23-33] uses 💬 for a prediction. [Chapter 3][src-3-775-797] uses 🗣 for a written prediction, and [Curiosity][src-M6-25-35] uses 🐱 for a wider range of investigations. These differences raise a question about what the words need to establish when a symbol serves several purposes.

The [Thoroughness card][src-home-101-106] emphasizes attention to detail and checks. The [module introduction][src-M7-9-29] goes further by asking readers to recognize what they already understand about unfamiliar code. By Chapter 16, that difference explains why the plot lesson returns to the pipe.

Fourteen chapter cards exactly match their destination title. Three vary. [Help][src-M3-44] becomes [Help!][src-5-1-4], [Probability Functions][src-M7-38] changes [capitalization][src-15-1-4], and [String Detection][src-M7-50] becomes [String Detect][src-17-1-4]. The links work. The first variation may be a deliberate change in tone.

The [home page][src-home-136-148] leaves submission directions to the instructor. [Chapter 1][src-1-567-583] names a platform, [Chapters 2][src-2-795-802] and [3][src-3-916-927] specify files to submit, and [12][src-12-1004-1013] and [13][src-13-1055-1065] assume uploading. [Chapter 17][src-17-620-636] makes submission conditional. A reader using the book independently encounters different assumptions about who is giving directions. Existing course requirements remain unchanged.

## How this reading was checked

- **Scope.** The [book configuration][src-config-41-82] establishes the order. All 17 chapters include Overview, Summary and Chapter Terms. Sixteen include a Practice Space. The alternative Chapter 5 draft is commented out. The seven home cards and 17 chapter cards each led to their intended local page. [Autonomy][src-M4-42-65] includes Chapter 9 despite its older folder name.
- **Rendered text.** The first three chapters show no code-copy buttons. Chapters 4–17 have them. This is a display observation. It cannot establish whether students typed or copied code. All 297 marked term occurrences in the chapter bodies matched a local definition using the [book’s lookup rules][src-config-119-218]. This checks matching, not definition quality. The [shared styles][src-css-374-437] include keyboard focus and reduced-motion rules.
- **Checks and limits.** Compared the editable files with the existing local HTML, inspected image attributes, and used invented values in R to check the punctuation, threshold and single-column examples. The review did not include a fresh full build, assistive-technology testing, learner trials or a review of assessment records. No claims about learning gains or time savings follow from these checks.

## A question for the voice discussion

Read [“No Error?”][src-2-181-188], [“Either result is okay.”][src-7-824-828] and [“Were more cars filtered out?”][src-14-189-201] aloud. In each passage the learner has a reason to pause. **When you hear your teaching voice in these examples, what is it doing for the person who is working alone?**

[src-10-337-346]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/05-openmindedness/ch10-and-or-in.Rmd#L337-L346
[snapshot]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/tree/91137f89572b71631f67b69147de8aa15d254fce
[src-2-163-188]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/01-tenacity/ch02-scripts.Rmd#L163-L188
[src-5-498-509]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/03-courage/ch05-help.Rmd#L498-L509
[src-7-804-828]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/04-autonomy/ch07-importing-data.Rmd#L804-L828
[src-13-472-500]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/06-curiosity/ch13-grouped-summaries.Rmd#L472-L500
[src-17-590-592]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/07-thoroughness/ch17-string-detect.Rmd#L590-L592
[src-1-238-244]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/01-tenacity/ch01-navigation.Rmd#L238-L244
[src-3-775-797]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/02-transparency/ch03-vectors.Rmd#L775-L797
[src-14-7-14]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/06-curiosity/ch14-chaining.Rmd#L7-L14
[src-15-808-818]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/07-thoroughness/ch15-probability-functions.Rmd#L808-L818
[src-M1-5-15]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/01-tenacity/tenacity.qmd#L5-L15
[src-1-130-167]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/01-tenacity/ch01-navigation.Rmd#L130-L167
[src-1-511-525]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/01-tenacity/ch01-navigation.Rmd#L511-L525
[src-2-262-282]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/01-tenacity/ch02-scripts.Rmd#L262-L282
[src-2-795-802]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/01-tenacity/ch02-scripts.Rmd#L795-L802
[src-M2-21-33]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/02-transparency/transparency.qmd#L21-L33
[src-3-113-129]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/02-transparency/ch03-vectors.Rmd#L113-L129
[src-3-309-327]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/02-transparency/ch03-vectors.Rmd#L309-L327
[src-starter-30-44]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/02-transparency/downloads/chapter3_practice.Rmd#L30-L44
[src-4-494-538]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/02-transparency/ch04-structures.Rmd#L494-L538
[src-M3-23-37]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/03-courage/courage.qmd#L23-L37
[src-5-595-629]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/03-courage/ch05-help.Rmd#L595-L629
[src-5-938-961]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/03-courage/ch05-help.Rmd#L938-L961
[src-6-234-266]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/03-courage/ch06-missing-values.Rmd#L234-L266
[src-6-620-634]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/03-courage/ch06-missing-values.Rmd#L620-L634
[src-M4-25-39]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/04-autonomy/autonomy.qmd#L25-L39
[src-7-731-745]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/04-autonomy/ch07-importing-data.Rmd#L731-L745
[src-8-294-339]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/04-autonomy/ch08-indexing.Rmd#L294-L339
[src-8-584-590]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/04-autonomy/ch08-indexing.Rmd#L584-L590
[src-9-699-739]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/05-openmindedness/ch09-github.Rmd#L699-L739
[src-9-1518-1528]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/05-openmindedness/ch09-github.Rmd#L1518-L1528
[src-M5-25-41]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/05-openmindedness/openmindedness.qmd#L25-L41
[src-10-1122-1138]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/05-openmindedness/ch10-and-or-in.Rmd#L1122-L1138
[src-11-785-818]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/05-openmindedness/ch11-dplyr-subsetting.Rmd#L785-L818
[src-M6-25-35]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/06-curiosity/curiosity.qmd#L25-L35
[src-12-400-423]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/06-curiosity/ch12-recoding.Rmd#L400-L423
[src-14-175-201]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/06-curiosity/ch14-chaining.Rmd#L175-L201
[src-14-282-286]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/06-curiosity/ch14-chaining.Rmd#L282-L286
[src-M7-7-31]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/07-thoroughness/thoroughness.qmd#L7-L31
[src-15-370-380]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/07-thoroughness/ch15-probability-functions.Rmd#L370-L380
[src-15-876-880]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/07-thoroughness/ch15-probability-functions.Rmd#L876-L880
[src-16-198-211]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/07-thoroughness/ch16-ggplot2.Rmd#L198-L211
[src-17-343-366]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/07-thoroughness/ch17-string-detect.Rmd#L343-L366
[src-2-267-282]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/01-tenacity/ch02-scripts.Rmd#L267-L282
[src-12-693-741]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/06-curiosity/ch12-recoding.Rmd#L693-L741
[src-10-705-713]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/05-openmindedness/ch10-and-or-in.Rmd#L705-L713
[src-11-39-54]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/05-openmindedness/ch11-dplyr-subsetting.Rmd#L39-L54
[src-12-699-739]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/06-curiosity/ch12-recoding.Rmd#L699-L739
[src-13-660-701]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/06-curiosity/ch13-grouped-summaries.Rmd#L660-L701
[src-14-321-371]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/06-curiosity/ch14-chaining.Rmd#L321-L371
[src-15-754-762]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/07-thoroughness/ch15-probability-functions.Rmd#L754-L762
[src-16-538-546]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/07-thoroughness/ch16-ggplot2.Rmd#L538-L546
[src-17-412-420]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/07-thoroughness/ch17-string-detect.Rmd#L412-L420
[src-3-920-925]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/02-transparency/ch03-vectors.Rmd#L920-L925
[src-8-1003-1014]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/04-autonomy/ch08-indexing.Rmd#L1003-L1014
[src-12-743-756]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/06-curiosity/ch12-recoding.Rmd#L743-L756
[src-14-373-382]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/06-curiosity/ch14-chaining.Rmd#L373-L382
[src-14-402-410]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/06-curiosity/ch14-chaining.Rmd#L402-L410
[src-15-783-791]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/07-thoroughness/ch15-probability-functions.Rmd#L783-L791
[src-16-566-573]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/07-thoroughness/ch16-ggplot2.Rmd#L566-L573
[src-17-430-439]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/07-thoroughness/ch17-string-detect.Rmd#L430-L439
[src-6-705-732]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/03-courage/ch06-missing-values.Rmd#L705-L732
[src-10-1212-1242]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/05-openmindedness/ch10-and-or-in.Rmd#L1212-L1242
[src-11-920-931]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/05-openmindedness/ch11-dplyr-subsetting.Rmd#L920-L931
[src-1-199-203]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/01-tenacity/ch01-navigation.Rmd#L199-L203
[src-2-659-668]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/01-tenacity/ch02-scripts.Rmd#L659-L668
[src-3-706-716]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/02-transparency/ch03-vectors.Rmd#L706-L716
[src-12-750-758]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/06-curiosity/ch12-recoding.Rmd#L750-L758
[src-1-34-43]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/01-tenacity/ch01-navigation.Rmd#L34-L43
[src-8-546-555]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/04-autonomy/ch08-indexing.Rmd#L546-L555
[src-8-294-335]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/04-autonomy/ch08-indexing.Rmd#L294-L335
[src-10-1109-1134]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/05-openmindedness/ch10-and-or-in.Rmd#L1109-L1134
[src-10-1173-1189]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/05-openmindedness/ch10-and-or-in.Rmd#L1173-L1189
[src-11-85-123]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/05-openmindedness/ch11-dplyr-subsetting.Rmd#L85-L123
[src-15-71-146]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/07-thoroughness/ch15-probability-functions.Rmd#L71-L146
[src-16-135-182]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/07-thoroughness/ch16-ggplot2.Rmd#L135-L182
[src-15-140]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/07-thoroughness/ch15-probability-functions.Rmd#L140
[src-2-655-659]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/01-tenacity/ch02-scripts.Rmd#L655-L659
[src-2-763-770]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/01-tenacity/ch02-scripts.Rmd#L763-L770
[src-4-389-402]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/02-transparency/ch04-structures.Rmd#L389-L402
[src-4-545-551]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/02-transparency/ch04-structures.Rmd#L545-L551
[src-4-447-454]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/02-transparency/ch04-structures.Rmd#L447-L454
[src-4-494-510]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/02-transparency/ch04-structures.Rmd#L494-L510
[src-5-557-567]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/03-courage/ch05-help.Rmd#L557-L567
[src-5-597-611]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/03-courage/ch05-help.Rmd#L597-L611
[src-6-707-719]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/03-courage/ch06-missing-values.Rmd#L707-L719
[src-11-926-931]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/05-openmindedness/ch11-dplyr-subsetting.Rmd#L926-L931
[src-13-705-720]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/06-curiosity/ch13-grouped-summaries.Rmd#L705-L720
[src-13-853-881]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/06-curiosity/ch13-grouped-summaries.Rmd#L853-L881
[src-13-1029-1039]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/06-curiosity/ch13-grouped-summaries.Rmd#L1029-L1039
[src-16-137-153]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/07-thoroughness/ch16-ggplot2.Rmd#L137-L153
[src-home-43-56]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/index.qmd#L43-L56
[src-home-114-134]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/index.qmd#L114-L134
[src-11-41-48]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/05-openmindedness/ch11-dplyr-subsetting.Rmd#L41-L48
[src-M2-23-33]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/02-transparency/transparency.qmd#L23-L33
[src-home-101-106]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/index.qmd#L101-L106
[src-M7-9-29]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/07-thoroughness/thoroughness.qmd#L9-L29
[src-M3-44]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/03-courage/courage.qmd#L44
[src-5-1-4]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/03-courage/ch05-help.Rmd#L1-L4
[src-M7-38]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/07-thoroughness/thoroughness.qmd#L38
[src-15-1-4]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/07-thoroughness/ch15-probability-functions.Rmd#L1-L4
[src-M7-50]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/07-thoroughness/thoroughness.qmd#L50
[src-17-1-4]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/07-thoroughness/ch17-string-detect.Rmd#L1-L4
[src-home-136-148]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/index.qmd#L136-L148
[src-1-567-583]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/01-tenacity/ch01-navigation.Rmd#L567-L583
[src-3-916-927]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/02-transparency/ch03-vectors.Rmd#L916-L927
[src-12-1004-1013]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/06-curiosity/ch12-recoding.Rmd#L1004-L1013
[src-13-1055-1065]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/06-curiosity/ch13-grouped-summaries.Rmd#L1055-L1065
[src-17-620-636]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/07-thoroughness/ch17-string-detect.Rmd#L620-L636
[src-config-41-82]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/_quarto.yml#L41-L82
[src-M4-42-65]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/04-autonomy/autonomy.qmd#L42-L65
[src-config-119-218]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/_quarto.yml#L119-L218
[src-css-374-437]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/assets/styles/guided-book.scss#L374-L437
[src-2-181-188]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/01-tenacity/ch02-scripts.Rmd#L181-L188
[src-7-824-828]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/04-autonomy/ch07-importing-data.Rmd#L824-L828
[src-14-189-201]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/91137f89572b71631f67b69147de8aa15d254fce/chapters/06-curiosity/ch14-chaining.Rmd#L189-L201
