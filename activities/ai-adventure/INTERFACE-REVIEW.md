# Human-Centered AI Adventure interface walkthrough

[Open the local preview](http://127.0.0.1:4157/activities/ai-adventure/) · [See the published spring version](https://lorrainegaudio.github.io/guided-activities-for-learning-R-workflow/activities/ai-adventure/)

Use a fresh private window for the walkthrough if your regular window already has saved progress. Choose **Rogue** first. The heading should read **Rogue**, with the first story paragraph directly below it. Read down to **Your starting scores**, then select **Begin adventure**.

## Review chart

| Screen or task | What to look at together | Status |
|---|---|---|
| Walkthrough with Lorraine | Go through one run in order. Record the changes Lorraine wants below, including what should stay the same. | Next |
| Opening and character selection | Check the fireside welcome, empty chair and character directions on a phone and a larger screen. Select a character before the recording ends. | Text, image and mixed introduction ready for local review. |
| Character story | Read the six passages as one story. Check the optional starting scores and the position of Begin adventure. | Ready in the local preview |
| Starting story narration | Use the same player as Scene 01. Pause, seek across passages, change speed and replay the whole story. | Four announcements and four continuous stories ready for local listening. |
| Relationship meters during play | Review the single blue-edged panel. Each name sits beside its segmented bar. Tap or focus a name for the percentage and details. Check on a phone too. | Option 2 in local preview |
| Scene progress | Show the position in the ten-scene journey where it remains visible after each click. Keep original scene numbers for the files. | Discuss |
| Decision and immediate outcome | Make the chosen option number and full label easy to recognize. Keep the same identification after rolling. | Discuss |
| Chance event | Replace the long prompt with one orange Roll the die button and a die illustration. Keep the result visually distinct. | Discuss |
| Result and score explanations | Review the amount of reading and check the table on a phone. Decide which details should be visible at first. | Discuss |
| Outcome and chance-event media | Check the Sound Partner’s approved recordings against each passage. Agree on optional illustration placement with the Image Partner. | 138 spring clips ready for local listening. Illustrations pending. |
| Epilogue and DEAL reflection | Review the ending, six changes from baseline and decision history. Decide where Play Again should go after the reflection and how to keep the Sound and Save progress preferences. | Discuss |

## Walkthrough notes

| Screen, character and option | What happened | What Lorraine wants | Decision or next check |
|---|---|---|---|
| Rogue starting point | Six separate tiles broke up a single story. | Read straight through the six parts. | Check the local layout and placement of starting scores. |
| | | | |

## Where to edit in RStudio

- [Character files](characters/) contain the prose. Keep the six `.starting-rationale` sections and their `data-meter` identifiers. The order is Learner, Personal Life, Colleagues, Course Instructor, University, Society.
- [_starting-point.qmd](_starting-point.qmd) is intentionally empty so the story begins directly under the character’s name.
- [game.js](game.js) assembles the starting page in `renderStarting()`. [game.css](game.css) sets the reading width and score list styling.
- [Audio guide](audio/README.md) lists the starting-story filenames and playback settings. Leave the release’s narration switches off until replacements are approved.

Keep the scoring, character advantages, ending selection and forward-only play intact. Review local changes before publishing. The recovery tag is `ai-adventure-spring-v2-text-49`.

## Listening preview

The fireside introduction uses one mixed `audio/narration/welcome.mp3` with Michael, chimes, page turn and fireplace. The listening preview looks in the sibling folder `spring-v2-text-49-welcome/` beside the gameplay batch. It compares `source/Fireside-Opening-V2.txt` there with the ten story paragraphs in [_welcome.qmd](_welcome.qmd). Keep the navigation instructions, relationships and character directions outside the recording. A missing mix or changed script leaves the text and picture available without a player.

After replacing the mix, render again and refresh in a private window. With **Sound** on, check **Listen to the opening** beneath the picture. Use Play if the browser blocks automatic playback. Selecting a character should stop the introduction immediately. After approval, the permanent location is `audio/narration/welcome.mp3` inside the game. Keep the release settings unchanged until then.

Run the usual `quarto render index.qmd --profile adventure-preview --to html` from the book root. With **Sound** checked, choose a character. Michael announces the name once. Heart reads the full character story at 1×. Under the character name, **Listen to the scene** has one timeline. Use the player to pause, seek or change speed where the browser offers it. **Replay narration** starts the story again without repeating the name. **Begin adventure** moves immediately to Scene 01. Each choice and resolved roll gets its own passage. Use Replay narration to listen again.

The local file `.quarto/adventure-narration-review.txt` at the book root points to the Sound Partner’s staged spring folder. Move that pointer out of the way and render again to turn off listening mode. If a vignette’s QMD has changed since recording, that scene stays text-only until its recordings are updated. The normal publication build ignores both local pointers.

The optional file `.quarto/adventure-openings-review.txt` lists the opening batch folder on line 1 and the selection cue folder on line 2. Both paths point to folders containing `audio/`. The third line gives the local FFmpeg executable path if it is outside the system search path. The preview combines the six checked WAV masters for each character and keeps the originals intact. A changed character QMD pauses narration for that character until matching recordings are available. Render again after replacing a batch and refresh the browser. The original jingles and release settings stay in place.
