# Fall 2026 editorial decisions

*Introduction to R Programming: Goal, Code, Verify, Reflect*

For editors and instructors adapting the book

**What should the student still have to figure out?** That question settled a lot of our editing discussions. In [Chapter 10, Task 8][comma], we wanted students to decide which side of a comma selects rows and which selects columns. Showing the comma helped. Filling in the expression would have made the code easier to copy and removed the decision we wanted students to practice.

This record explains the choices Lorraine Gaudio made during the Fall revision, including practices she kept from earlier versions. It gives future editors a starting point for deciding what to preserve and what to reconsider. A later edition can take a different direction.

**How to read the evidence.** The reasons below come from the author’s editorial discussions and review of student work. The examples link to the [November 29 source snapshot][snapshot] so they stay readable as the book changes. Those book sources and shared styles were unchanged at the [December 23 checkpoint][handoff]. These examples show what the book asked readers to do. They cannot establish which version an individual student saw or whether a revision improved learning.

## 1. Make the reasoning behind the code visible

A student can produce a correct table and still have trouble explaining what a row represents. We wanted someone returning to a project a month later to be able to reconstruct the question, the method, the evidence and the decision. That is why the [opening workflow][workflow] carries through the book.

| Prompt | What the reader practices | What the editor looks for |
| --- | --- | --- |
| 🎯 Goal | Identify what the code should accomplish. | Can a beginner picture the desired result before knowing the function? |
| ⚡ Code | Write, run or deliberately change code. | Does the reader know where to type and which part to supply? |
| ✅ Verify | Compare what happened with what was intended. | Would the check catch a plausible mistake, even if the code runs? |
| 🗣 Reflect | Explain what the evidence means and decide what to do next. | Does the prompt leave the reader something genuine to explain? |

Here, Reflect names a stage of the workflow. Within that stage, students may respond to different kinds of memo prompts.

In [Chapter 1][first-check], verification can mean printing one stored value. In [Chapter 14][group-check], six summary rows represent 28 cars. Did the pipeline lose any more cars? Comparing the sum of the group counts with the earlier row count gives the reader a way to find out.

## 2. Keep the invitation personal and the book usable elsewhere

We kept direct address, encouragement and questions a new R user could reasonably answer. A reader can hear a teacher’s voice without needing to be in that teacher’s class. For example, the [Curiosity introduction][curiosity] opens with a question a learner might ask about moving a line of code. Asking about the order of classification rules would have required vocabulary the chapter was about to teach.

- **Give specific help where the difficulty occurs.** After a reader mistook the first letter of `ls` for the number 1, we identified the lowercase L beside the [Chapter 9 command][ls] and suggested checking pasted text before pressing Enter. A small clarification addressed the problem without changing the book’s typeface or adding a second terminal tutorial.
- **Teach the distinction where it first matters.** [Chapter 2][sequence] explains the sequence `1:3` and distinguishes it from the package qualifier in `dplyr::select()`. [Chapter 11, Task 5][colon-hint] links back when students need that knowledge to select columns. This keeps a short hint from becoming a second lesson.
- **Keep useful repetition and cut repeated explanations.** We kept reminders where a reader needs to act. The shorter introduction to [vectorized conditionals][conditions] connects new syntax to a familiar question. Subsetting asks *Which values should I keep?* A conditional asks *What value should I return for each element?*
- **Separate the activity from local arrangements.** The book names files, objects, actions and signs of success. An instructor decides which files to collect, where, when and for what credit. [Chapter 17’s ending][save] shows how to describe the saved source, workspace and HTML while leaving submission requirements to the instructor. Personal feedback about a file already submitted belongs in the course.

We also kept small voice preferences that are easy to lose in a copyedit. Use plain sentences and contractions where they sound natural. Avoid em dashes. When R changes a value or type without a warning, name what changed and show how to check it.

## 3. Treat memos as a learning journal

The code records what the student asked R to do. The output records what R returned. The memo records what the student made of it. A short note about an unsuccessful attempt can be the most informative entry in the journal.

| Memo | The distinction we wanted students to learn | Example from the Fall book |
| --- | --- | --- |
| 🗣 Comment | Interpret the code, output, check or decision. | [Chapter 3][vectors] explains why adding two vectors produced one result at each position. |
| 🪞 Reflect | Describe a change in understanding, a difficulty, a strategy or a question. | The same example records the expectation of one total and what seeing three values helped the learner understand. |
| 👀 Cite | Identify a person or resource and explain the contribution. | The [vector recycling example][recycling] separates the learner’s confusion, help from a tool and the learner’s own explanation. |

We modeled these moves before asking students to choose among them. In an R script, [commenting out an error][error] keeps the failed attempt available without stopping the next run. In an R Notebook or Quarto report, the memo normally belongs in a paragraph outside the code chunk. A line beginning with `#` inside the chunk is an R comment. This distinction matters when someone opens the finished report.

**Keep the habit, vary the requirement.** Students sometimes understood memoing as a requirement of the chapter that introduced it. We repeated the expectation at the start of later Practice Spaces and specified which tasks it covered. [Chapter 7][seven] asks for a Comment or Reflect memo for Tasks 1–7. Task 8 saves selected objects. Tasks 9–13 are self-checks outside the notebook. [Chapter 15][fifteen] identifies individual prompts, including a reflection-only task. Adding a generic paragraph after every code block would change the workload.

**Help and AI use.** We kept [disclosure][transparency] and [independent judgment][autonomy] together. When help is permitted, the learner names the source, explains what it contributed, tests the suggestion and remains responsible for the explanation. [Chapter 12][memo-choices] also distinguishes quoted wording from the learner’s own account. A course can set different limits on help for a quiz and a report.

## 4. Give each learning skill a job

We read the accounts of intellectual virtues alongside actual R tasks. Jason Baehr and Nathan King informed several module introductions. Brian Christian’s discussion of surprise helped shape Curiosity. The practical test for a marker was whether we could point to something a learner might think, try or explain at that moment.

The module page usually introduces the skill, connects it to R, explains the marker, previews the chapters and suggests what to notice. This lets the chapters demonstrate the idea without repeating the whole introduction. [Tenacity][tenacity] is a shorter opening to the book.

| Skill | What earned the marker | Where to see the decision |
| --- | --- | --- |
| 💪 Tenacity | Persist while an attempt is teaching you something. Change approaches or seek help when progress stops. | [Chapter 2][error] preserves the failed line, the message and the next attempt. |
| ✍️ Transparency | Leave a record another reader, including your future self, can follow. | [Chapter 4][selection] connects the intended selection with the check and its result. |
| 🦁 Courage | Name uncertainty and take a manageable next step. | [Chapter 5][help] connects a memo to asking for help. [Chapter 6][nesting] models taking a confusing nested call apart. |
| 🧭 Autonomy | Use support and exercise judgment about what the next step requires. | [Chapter 8][extract] asks whether the next operation needs a data frame or the values in one column. |
| 🤔 Open-mindedness | Give another interpretation a fair hearing and use evidence to decide. | [Chapter 10][wrong-columns] shows how a correct column count can hide the wrong set of columns. |
| 🐱 Curiosity | Make a prediction, investigate a focused question and judge when to pause. | [Chapter 13][groups] investigates why nine possible groups produce eight rows. |
| ✔️ Thoroughness | Explain how familiar syntax carries into a new setting and what changes. | [Chapter 16][plus] connects the pipe, comma and plot-building `+` before distinguishing what each does. |

Three choices took particular care.

- **Verification and open-mindedness.** A ✅ check gives evidence. The [🤔 cue][open] invites the learner to consider what else could explain the result. An expectation can survive that comparison. Changing one’s mind is only one possible outcome.
- **Prediction and surprise.** We put selected 🐱 predictions after the goal and before the code that reveals the result. A pre-check can supply information needed to make a reasonable prediction. A correct prediction deserves an explanation too. In [Chapter 14][defer], the narrator sets aside a question about what caused differences in fuel consumption because the table can only describe the differences.
- **Depth and breadth.** An early idea for [Thoroughness][thoroughness] centered on why an analyst might perform an action. Lorraine redirected it toward what learners already understand about unfamiliar R code. The early emphasis on base R and `dplyr` gave students time to learn patterns they could reuse. Chapter 15 connects [default arguments][defaults], [vector addition][dice] and [nesting][replicate] to simulation. [Chapter 17][retrieve] returns to indexing, this time to retrieve passages from a vector. The aim was to help readers keep learning R without memorizing every function.

## 5. Protect the thinking in the Practice Space

The Guided Activity models a process. The Practice Space gives the learner a chance to use it with less help. We aligned the overview, learning outcomes, setup, worked examples, summary, Chapter Terms and ending where those pieces served the lesson. We kept exceptions such as [Chapter 9’s Git workflow][git], where the activity itself provides the practice.

**Leave meaningful blanks.** We preserved object names, task order, choices and the difficulty of the code unless the author approved a redesign. When a question is unclear, first ask whether a learner needs help with the directions or with the concept being tested. In the comma example, learners needed to know that one side could stay empty. They still had to decide which side.

**Ask an answerable question.** We dropped a Chapter 11 reflection that asked students why they should stay open to a difference between objects. The [revised prompt][reflect] asks what else they could check besides `head()` to distinguish a one-column data frame from a vector. The next task asks what the checks before and after filtering each established. Both let the reader explain a choice. In [Chapter 15][proportions], comparing 300 rolls with 5,221 gave students a reason to decide between counts and proportions. Both terms were defined so the vocabulary would support that decision.

**Limit the claim to the evidence.** We kept the [hypothetical health pilot][pilot] because it gives the filtering choices a purpose. The cutoffs make a practice shortlist. They cannot establish that a location is suitable for an actual program. The same caution applies when the code runs perfectly.

**Keep the course assessment separate.** For the Fall course, we designed auto-graded questions around decisions with defensible answer keys. A student-selected cutoff could produce several valid totals, so an operator or method could be a better quiz target. Reflections stayed in the submitted file. We compared the underlying decision and blanks across formats, even when the book showed underscores and the quiz offered choices. A chapter’s presence in the book did not make it a required assignment. Chapters 14 and 17 were available beyond the assigned sequence.

## 6. Teach report structure, then reduce the reminders

[Chapter 10][choice] allowed a reader who knew Quarto to use it. [Chapter 11][quarto] introduced it for readers coming from R Notebooks. We kept 🧶 as the familiar report checkpoint and used **Knit** for R Markdown and **Render** for Quarto. 💡 remained a tip. [Dynamic memoing][dynamic] in Chapter 12 got its own callout so the reader could distinguish a reporting technique from the recoding lesson.

Lorraine’s review of 29 Chapter 12 reports prompted two kinds of clarification. The patterns pointed us back to the instructions. They did not tell us why any individual student made a particular choice.

| What the instructor noticed | What changed and why |
| --- | --- |
| Missing tables of contents and section numbers, headings applied to ordinary text, and HTML files that lost their styling | [Chapter 12’s setup][setup] shows one complete YAML header with `toc: true`, `number-sections: true` and `embed-resources: true`. It models `## Task 2`, a chunk and a memo separately. The [final check][html] asks readers to open the actual HTML, try the links and inspect numbers, styling and results. |
| A conversion appeared in a new column while the check still examined inches | [Task 5][height] names the new data frame, keeps the column name `height` and directs the check to that same converted column. The learner still writes the transformation. |

We [aligned Chapters 12–14][reports] and then [shortened the Practice Space reminders in Chapters 15–17][fade]. The later chapters point back to the established settings and keep level-two task headings. Less repetition was an intentional opportunity to set up a report independently.

## 7. Make the book reusable and navigable

**Terms and links.** We paired a visible Chapter Terms section with definitions available on hover and keyboard focus. The [book configuration][glossary] looks up each marked term in that chapter’s definitions. A plural in the prose can point to a singular entry through `data-term`. This gives readers a short reminder without sending them away from the example.

**Navigation.** Information tiles have a blue edge and stay still. A chapter or module tile has an orange edge, an underlined title and one native link across the tile. The [shared styles][cards] add a tint, shadow and lift on hover or keyboard focus, a visible focus outline, and a reduced-motion alternative. Readers can identify a link before hovering. The seven home tiles and 17 chapter entries were intended to behave alike.

**Reusable data and defensible claims.** We wanted students to search writing about research values. When reuse of the first article was uncertain, we kept the question and changed the material. [Chapter 17][corpus] describes how passages from *Value pluralism in research integrity* were prepared. It asks readers to distinguish matching passages from word occurrences and read the context before interpreting a match. The [preparation record][rights] identifies the article’s CC BY 4.0 notice and records a separate, unresolved question about quotations from third-party research codes.

## 8. How we reviewed a chapter

Lorraine brought the existing activity, knowledge of where students got stuck and final judgment about what they should do independently. The editor inspected the chapter, proposed changes and checked the result. Separating the passes made it easier to approve a correction without committing to a different exercise.

1. **Accuracy.** Check the code, objects, data files, terminology and whether the evidence supports the interpretation.
2. **Setup and portability.** Follow the learner’s file and software steps. Separate reusable directions from local course arrangements.
3. **Practice Space and memos.** Compare the tasks with the outcomes. Preserve blanks, identify prompt choices and check what the learner is asked to save.
4. **Learning skill.** Read the module introduction again. Discuss possible cues before editing and leave out any that add little to the R lesson.
5. **Proofreading and local review.** Inspect the rendered chapter, links, definitions, examples, checks and ending. Test completed code separately when the published example deliberately contains blanks.

A source edit, a successful local render, an aligned course assessment and a verified public page are separate results. We learned this again when the home tiles looked right online while the module pages still showed older content.

## Where the record and the book differ

These details help a later editor distinguish a deliberate choice from an inconsistency or a later revision.

- The [home page][symbols] uses 🗣 on the broad Reflect card. The memo key on that page distinguishes 🗣 Comment from 🪞 Reflect. The short Thoroughness tile also emphasizes checking more than the module’s fuller account of transfer.
- The Fall [comma hint][hint] landed in Task 7 even though the two-sided blanks appear in Task 8. Its placement is an example of why the instructions and the code need to be read together.
- In the [Fall chapter list][chapters], Git and GitHub belonged to Open-mindedness. A [December 25 revision][move] moved Chapter 9 to Autonomy. The folder name alone cannot establish the teaching order.

The most useful question to carry forward is still the one about the comma. Once the directions are clear, **what does the reader get to decide, check and explain?**

[comma]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/c73e7d0a90cc7dd9bb002bbe96c4020838e11894/chapters/05-openmindedness/ch10-and-or-in.Rmd#L1173-L1189
[snapshot]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/tree/c73e7d0a90cc7dd9bb002bbe96c4020838e11894
[handoff]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/tree/6e29fba9d8560ed49bdf635dc9b6c4f02deb2a6d
[workflow]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/c73e7d0a90cc7dd9bb002bbe96c4020838e11894/index.qmd#L13-L56
[first-check]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/c73e7d0a90cc7dd9bb002bbe96c4020838e11894/chapters/01-tenacity/ch01-navigation.Rmd#L149-L167
[group-check]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/c73e7d0a90cc7dd9bb002bbe96c4020838e11894/chapters/06-curiosity/ch14-chaining.Rmd#L186-L201
[curiosity]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/c73e7d0a90cc7dd9bb002bbe96c4020838e11894/chapters/06-curiosity/curiosity.qmd#L7-L35
[ls]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/c73e7d0a90cc7dd9bb002bbe96c4020838e11894/chapters/05-openmindedness/ch09-github.Rmd#L697-L713
[sequence]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/c73e7d0a90cc7dd9bb002bbe96c4020838e11894/chapters/01-tenacity/ch02-scripts.Rmd#L394-L400
[colon-hint]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/c73e7d0a90cc7dd9bb002bbe96c4020838e11894/chapters/05-openmindedness/ch11-dplyr-subsetting.Rmd#L851-L859
[conditions]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/c73e7d0a90cc7dd9bb002bbe96c4020838e11894/chapters/06-curiosity/ch12-recoding.Rmd#L204-L208
[save]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/c73e7d0a90cc7dd9bb002bbe96c4020838e11894/chapters/07-thoroughness/ch17-string-detect.Rmd#L596-L636
[vectors]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/c73e7d0a90cc7dd9bb002bbe96c4020838e11894/chapters/02-transparency/ch03-vectors.Rmd#L285-L307
[recycling]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/c73e7d0a90cc7dd9bb002bbe96c4020838e11894/chapters/02-transparency/ch03-vectors.Rmd#L349-L357
[error]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/c73e7d0a90cc7dd9bb002bbe96c4020838e11894/chapters/01-tenacity/ch02-scripts.Rmd#L262-L282
[seven]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/c73e7d0a90cc7dd9bb002bbe96c4020838e11894/chapters/04-autonomy/ch07-importing-data.Rmd#L738-L756
[fifteen]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/c73e7d0a90cc7dd9bb002bbe96c4020838e11894/chapters/07-thoroughness/ch15-probability-functions.Rmd#L746-L789
[transparency]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/c73e7d0a90cc7dd9bb002bbe96c4020838e11894/chapters/02-transparency/transparency.qmd#L13-L33
[autonomy]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/c73e7d0a90cc7dd9bb002bbe96c4020838e11894/chapters/04-autonomy/autonomy.qmd#L15-L39
[memo-choices]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/c73e7d0a90cc7dd9bb002bbe96c4020838e11894/chapters/06-curiosity/ch12-recoding.Rmd#L743-L758
[tenacity]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/c73e7d0a90cc7dd9bb002bbe96c4020838e11894/chapters/01-tenacity/tenacity.qmd#L5-L15
[selection]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/c73e7d0a90cc7dd9bb002bbe96c4020838e11894/chapters/02-transparency/ch04-structures.Rmd#L121-L137
[help]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/c73e7d0a90cc7dd9bb002bbe96c4020838e11894/chapters/03-courage/ch05-help.Rmd#L684-L718
[nesting]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/c73e7d0a90cc7dd9bb002bbe96c4020838e11894/chapters/03-courage/ch06-missing-values.Rmd#L234-L269
[extract]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/c73e7d0a90cc7dd9bb002bbe96c4020838e11894/chapters/04-autonomy/ch08-indexing.Rmd#L334-L340
[wrong-columns]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/c73e7d0a90cc7dd9bb002bbe96c4020838e11894/chapters/05-openmindedness/ch10-and-or-in.Rmd#L337-L346
[groups]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/c73e7d0a90cc7dd9bb002bbe96c4020838e11894/chapters/06-curiosity/ch13-grouped-summaries.Rmd#L472-L500
[plus]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/c73e7d0a90cc7dd9bb002bbe96c4020838e11894/chapters/07-thoroughness/ch16-ggplot2.Rmd#L198-L208
[open]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/c73e7d0a90cc7dd9bb002bbe96c4020838e11894/chapters/05-openmindedness/openmindedness.qmd#L25-L41
[defer]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/c73e7d0a90cc7dd9bb002bbe96c4020838e11894/chapters/06-curiosity/ch14-chaining.Rmd#L282-L286
[thoroughness]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/c73e7d0a90cc7dd9bb002bbe96c4020838e11894/chapters/07-thoroughness/thoroughness.qmd#L7-L31
[defaults]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/c73e7d0a90cc7dd9bb002bbe96c4020838e11894/chapters/07-thoroughness/ch15-probability-functions.Rmd#L258
[dice]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/c73e7d0a90cc7dd9bb002bbe96c4020838e11894/chapters/07-thoroughness/ch15-probability-functions.Rmd#L375
[replicate]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/c73e7d0a90cc7dd9bb002bbe96c4020838e11894/chapters/07-thoroughness/ch15-probability-functions.Rmd#L472
[retrieve]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/c73e7d0a90cc7dd9bb002bbe96c4020838e11894/chapters/07-thoroughness/ch17-string-detect.Rmd#L343-L366
[git]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/c73e7d0a90cc7dd9bb002bbe96c4020838e11894/chapters/05-openmindedness/ch09-github.Rmd#L1516-L1526
[reflect]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/c73e7d0a90cc7dd9bb002bbe96c4020838e11894/chapters/05-openmindedness/ch11-dplyr-subsetting.Rmd#L789-L818
[proportions]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/c73e7d0a90cc7dd9bb002bbe96c4020838e11894/chapters/07-thoroughness/ch15-probability-functions.Rmd#L876-L880
[pilot]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/c73e7d0a90cc7dd9bb002bbe96c4020838e11894/chapters/05-openmindedness/ch10-and-or-in.Rmd#L1142-L1148
[choice]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/c73e7d0a90cc7dd9bb002bbe96c4020838e11894/chapters/05-openmindedness/ch10-and-or-in.Rmd#L705-L713
[quarto]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/c73e7d0a90cc7dd9bb002bbe96c4020838e11894/chapters/05-openmindedness/ch11-dplyr-subsetting.Rmd#L39-L48
[dynamic]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/c73e7d0a90cc7dd9bb002bbe96c4020838e11894/chapters/06-curiosity/ch12-recoding.Rmd#L284-L299
[setup]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/c73e7d0a90cc7dd9bb002bbe96c4020838e11894/chapters/06-curiosity/ch12-recoding.Rmd#L693-L741
[html]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/c73e7d0a90cc7dd9bb002bbe96c4020838e11894/chapters/06-curiosity/ch12-recoding.Rmd#L960-L975
[height]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/c73e7d0a90cc7dd9bb002bbe96c4020838e11894/chapters/06-curiosity/ch12-recoding.Rmd#L919-L956
[reports]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/commit/ea2727c1ebc2f9df52e1d39601b012f01a816222
[fade]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/commit/32e965906eea1bfc38992c2376c2d51ac68abae0
[glossary]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/c73e7d0a90cc7dd9bb002bbe96c4020838e11894/_quarto.yml#L146-L210
[cards]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/c73e7d0a90cc7dd9bb002bbe96c4020838e11894/assets/styles/guided-book.scss#L374-L437
[corpus]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/c73e7d0a90cc7dd9bb002bbe96c4020838e11894/chapters/07-thoroughness/ch17-string-detect.Rmd#L257-L266
[rights]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/c73e7d0a90cc7dd9bb002bbe96c4020838e11894/chapters/07-thoroughness/dev-notes/Science_Values_Creation.Rmd#L47-L68
[symbols]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/c73e7d0a90cc7dd9bb002bbe96c4020838e11894/index.qmd#L43-L134
[hint]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/c73e7d0a90cc7dd9bb002bbe96c4020838e11894/chapters/05-openmindedness/ch10-and-or-in.Rmd#L1109-L1115
[chapters]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/blob/c73e7d0a90cc7dd9bb002bbe96c4020838e11894/_quarto.yml#L39-L76
[move]: https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/commit/f379a0d07f885431052783123e6081aa134ca735
