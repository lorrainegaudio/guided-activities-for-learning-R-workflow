# Human-Centered AI Adventure · Spring V2

[Play the spring game](https://lorrainegaudio.github.io/guided-activities-for-learning-R-workflow/activities/ai-adventure/) · `spring-v2-text-49` · [Previous text release a576531](https://github.com/lorrainegaudio/guided-activities-for-learning-R-workflow/commit/a5765315122ef2ade83a72776b495ec191767922)

[Preview in RStudio](README.md#open-and-preview-in-rstudio) to try an edit locally before publishing. The spring release has its own save key, `oer-r-ai-adventure-spring-v2-49`. Players start a new spring run even if they have an older save.

## Active course

[settings.yml](settings.yml) has one ordered list, `activeScenes`. The same list controls which QMDs render, which choices are playable, and which scenes appear in saved progress and the narration lookup. The number on a scene identifies its original file. Its position in a ten-decision run appears separately. The saved history uses original numbers.

| Step | Original scene and editable source | Internal ID |
| --- | --- | --- |
| 1 | [01 · It worked yesterday](vignettes/_01-tenacity-1.qmd) | `tenacity-1` |
| 2 | [03 · Vectors, notes, and a Mad Lib](vignettes/_03-transparency-1.qmd) | `transparency-1` |
| 3 | [04 · Putting it into words](vignettes/_04-transparency-2.qmd) | `transparency-2` |
| 4 | [05 · Is it just me?](vignettes/_05-courage-1.qmd) | `courage-1` |
| 5 | [06 · Everyone’s doing it](vignettes/_06-courage-2.qmd) | `courage-2` |
| 6 | [08 · Which brackets?](vignettes/_08-autonomy-2.qmd) | `autonomy-2` |
| 7 | [09 · One condition at a time](vignettes/_09-open-mindedness-1.qmd) | `open-mindedness-1` |
| 8 | [11 · The report rendered](vignettes/_11-curiosity-1.qmd) | `curiosity-1` |
| 9 | [13 · What does that number mean?](vignettes/_13-thoroughness-1.qmd) | `thoroughness-1` |
| 10 | [14 · The story your graph tells](vignettes/_14-thoroughness-2.qmd) | `thoroughness-2` |

02, 07, 10 and 12 retain their source files, numeric settings and media. To restore a scene, add its permanent number to `activeScenes` in play order. Change both `contentVersion` and `storageKey` if the sequence, result IDs or scoring change.

## Editing the spring script

The active QMD files hold 10 openings, 40 choices, 42 immediate passages, 86 chance passages and their relationship explanations. Keep the HTML fences around the paragraphs and code examples. In 11D, the inline R examples must appear literally. The four rows belong to three runners.

* Match each choice by its permanent ID. Scene 09 displays `c, b, a, d` in that order. Visible A is `c` and visible C is `a`.
* Keep the Tinkerer's 08A and Bard's 08D immediate variants. 06B has a shared immediate passage. 08A has two shared chance events. 08D has four events across the starting characters.
* Each QMD `data-result` must match its result ID in [settings.yml](settings.yml). A change in the story may affect the explanation of a score even if the points stay the same.
* The release includes the approved 01B, 13D and 14D wording corrections. Edit the four epilogues in [endings/](endings/). The shared fireside closing and DEAL reflection live in [_conclusion.qmd](_conclusion.qmd). The scores and decision history follow the reflection.

The [audio guide](audio/README.md) describes the approved local MP3s and verification records. The source recovery tag is `ai-adventure-fireside-49`. The previous Pages tree is tagged `ai-adventure-before-fireside-pages-49`. For a rollback, restore only `activities/ai-adventure/` from that Pages tag in a new commit on top of the current Pages branch. Leave the rest of the book in place.

## Numerical review

The game uses [settings.yml](settings.yml) and [endings.yml](endings.yml). The private spring handoff and release checks are in the RISE project's `handoffs/spring-49-release/` folder. The game has no dependency on that folder.

Prototype 48 scoring is unchanged, including the 01C penalties and the extra Personal Life point on the second 04B event. Apply fixed changes and limit each meter to 0–20. Roll one D6, apply the matching additional changes and limit each meter again. The six final scores alone select the closest ending. Ties resolve in the order Rogue, Paladin, Bard, Tinkerer. The Tinkerer Colleagues band is 12–17 inclusive.

| Direct journey | Visible choices in spring order | Intended epilogue | All six within target |
| --- | --- | ---: | ---: |
| Paladin | 01D 03B 04A 05D 06A 08C 09B 11C 13B 14D | 100% | 94.12% |
| Tinkerer | 01B 03A 04C 05C 06B 08A 09D 11A 13D 14B | 100% | 91.52% |
| Bard | 01A 03C 04D 05B 06D 08D 09C 11D 13C 14C | 100% | 69.33% |
| Rogue | 01C 03D 04B 05A 06C 08B 09A 11B 13A 14A | 100% | 81.96% |

Each direct journey starts with its named character. The counts cover all 60,466,176 possible D6 sequences per route by combining identical score states at each step. The game can pick the closest epilogue even when some meters miss a target. Mixed routes have no assigned ending.

## Release checks

All 160 fixed outcomes and 960 die results matched the reference, including the character variants. All six ending samples and the reference tie passed. The rendered build passed 96 local browser runs. The public HTML, both scripts and stylesheet matched the tested files byte for byte. A fresh public playthrough verified the ten decisions, Scene 11 examples and table, single ending, six meters, history, DEAL reflection and return to the book.
