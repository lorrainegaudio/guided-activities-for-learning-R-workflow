# Human-Centered AI Adventure

[Play the spring release](https://lorrainegaudio.github.io/guided-activities-for-learning-R-workflow/activities/ai-adventure/). This folder contains the editable Quarto game inside the OER book. Ten of the fourteen scenes are active. See [the spring release notes](DEVELOPMENT.md) for scene links, editing guidance and verified route results.

Each scene offers four routes with fixed score changes, rationales, and a six-sided dice event. Starting scores and effects are authored in `settings.yml`. These are fictional game-design settings, not measurements of real people or institutions.

## Open and preview in RStudio

1. Open the OER book project in RStudio.
2. In RStudio's Terminal, render the homepage and game together: `quarto render index.qmd --profile adventure-preview --to html`.
3. Start the book preview in one RStudio Terminal tab: `quarto preview --profile adventure-preview --port 4157 --host 127.0.0.1 --no-browser --no-navigate --no-watch-inputs --render none`. Run this from the OER project folder and leave this Terminal tab running. This uses the manual-render workflow below so background rendering does not compete with game updates.
4. Open `http://127.0.0.1:4157/activities/ai-adventure/`. You can also open `http://127.0.0.1:4157/` and use the large blue adventure button beside Thoroughness.

The adventure is reached from the homepage and remains outside the book sidebar. Its small `_quarto.yml` supplies activity-specific settings and references the book stylesheet. The root post-render script builds the complete activity into the book output after a full book or homepage HTML render. Rendering the game alone still uses its local preview output.

To update the game after saving edits, open a **second Terminal tab** and run `quarto render index.qmd --profile adventure-preview --to html` from the OER project folder. Wait for **Output created**, then refresh the browser with Command–R. This rebuilds included character, stakeholder, reference, settings, and image content.

RStudio keeps multiple Terminal sessions in one pane. Click the dropdown beside the current Terminal name and choose **New Terminal** (Option–Shift–R). This creates another Terminal session. You can switch between sessions using that same dropdown. An R session is separate from a Terminal session.

The two sessions are named **Game preview** and **Update game**. Leave **Game preview** running the `quarto preview` command. Select **Update game** when you need to run `quarto render`. Wait for **Output created**, then refresh the game in your browser. A running preview occupies its Terminal; a new render command needs a Terminal showing its shell prompt.

Closing the preview session stops localhost; your saved project files remain on disk. The game button is now available in the regular book homepage as well as the adventure preview profile.

Use the project-level preview command above. The previous activity-file preview command can fail with the nested activity project and should no longer be used.

The parent project supplies the preview configuration. Check its instructions if the command changes. Included files with an underscore are pieces of the game, not independent pages to render. Preview `index.qmd` or the configured book profile to see the complete activity.

The preview output is inside `.quarto/adventure-preview/`, which the book already ignores. The regular chapter list and sidebar do not include the adventure. The homepage button is visible in ordinary book builds. `scripts/render-ai-adventure.R` builds the activity and its assets into the selected book output, so a normal full render includes the game. The regular book output remains `_book/`.

For the already-rendered local copy, open `.quarto/adventure-preview/activities/ai-adventure/index.html` from the project folder. Re-render after changing source files. Browser storage can behave differently for files opened directly, so the preview server is the preferred way to test saving.

## Where to edit

| File or folder | Purpose |
| --- | --- |
| `_welcome.qmd` | Purpose, brief directions, and introduction to the six stakeholders |
| `_stakeholders.qmd` | Six stakeholder tiles, image slots, short summaries, and longer popover descriptions |
| `characters/` | Four character descriptions, portrait slots, and six passages per opening story |
| `_starting-point.qmd` | Optional introduction below the character name. Leave empty to start directly with the story. |
| `vignettes/` | Ten active stories and four inactive stories, choices, outcomes and rationales |
| `_conclusion.qmd` | Closing explanation and the shared DEAL reflection |
| `_references.qmd` | Full references in the shared collapsible Sources and references section |
| `templates/_vignette.qmd` | A copyable outline for a future vignette |
| `settings.yml` | Meter definitions, character starting points, sequence, fixed score changes, and dice for every choice |
| `index.qmd` | Assembles the game; contains the compact controls and saving-help wording |
| `game.js` | Shared interaction, scoring, browser saving, and progression |
| `game.css` | Styling confined to the activity |
| `images/image-slots.yml` | Stakeholder, character, and fourteen scene-image paths, alt text, credits, prompts, and approval dates |
| `images/README.md` | Image destinations and the one-at-a-time illustration workflow |
| `_narration-helpers.R` | Permanent scene numbers, starting-story filenames, and discovery of installed narration |
| `_image-helpers.R` | Loads approved image files during rendering; keeps placeholders for missing files |

In the spring QMD files, edit the prose inside the paragraph tags. Preserve the raw HTML fences, especially around the R examples. Keep the surrounding fenced-div lines and their `data-` attributes in place. They tell the game which paragraph belongs to which character, choice, or stakeholder. Included QMD files do not have their own YAML front matter.

## Edit the opening page and image placeholders

- In `index.qmd`, find `<div id="adventure-controls"` for the book link, saving checkbox, and saving status. The checkbox controls saving directly.
- Inside that same section, edit the paragraph with `id="save-progress-help-text"` to change the short saving explanation. The question-mark button opens it on hover, keyboard focus, or tap. Keep both ids.
- Keep the outer `::: {#ai-adventure}` and its closing `:::`. They identify the game area; they are structure rather than student-facing text.
- The game moves these controls beside the page heading. During scenes, decisions and roll results, **Your relationships** appears above the compact meter panel.
- In `_stakeholders.qmd`, edit a tile's ordinary paragraph for its short summary. Edit the paragraph inside `.stakeholder-detail` for the longer description. Keep its button, `data-meter`, and fenced-div markers in place.
- Stakeholder tiles use the book's `.section-card` and `.section-card-grid` appearance. The game adds the stakeholder help interaction; it reuses the book's glossary popover appearance.
- In each character QMD, `.character-image` reserves the portrait area. The character's whole card remains one selection button; do not add another button or link inside that card.

The ten image slots are already wired to final PNG filenames. See [images/README.md](images/README.md) for the destination table and the approval workflow. Put approved stakeholder artwork in `images/stakeholders/` and approved portraits in `images/characters/`. Missing files continue to show the current placeholders. Render the activity's `index.qmd` after adding a file; no QMD prose or JavaScript edit is needed to display it.

Use `images/image-slots.yml` for alternative text, credits, generation prompts, approval dates, and the shared visual-style notes. Decorative artwork uses empty alt text. Informative artwork can have a concise description in that same file. `_image-helpers.R` reads this list while rendering and supplies either the approved local image or a placeholder. Preserve the inline `adventure_image(...)` calls when editing surrounding prose.

Stakeholder help is available by hover, keyboard focus, and tap or click. Escape closes an open description. Test these interactions after editing, especially when a description becomes longer.

## Tile convention in the game

- Information, stakeholder and feedback tiles retain the book's blue side border and remain still.
- During play, one blue-edged panel holds six name-and-bar pairs. Each segment represents one point. Hover, focus or tap a relationship name for its current percentage and description. The panel fits three, two or one pair per row as space allows. Starting and final scores still show percentages.
- Whole-card actions, including character selection and every vignette choice, use an orange side border and an underlined orange action label. They lift on hover and keyboard focus; reduced-motion settings suppress the movement.
- The interactive stripe is Boise orange (`#D64309`). Small interactive labels use a darker orange (`#AA3507`) for contrast. Information stripes and prominent filled buttons remain blue (`#0033A0`).
- Stakeholder help is limited to the dotted-underlined orange name and information symbol. The surrounding tile and image are informational. Focus, tap, or click the marked name to read its description; Escape closes it.
- Shared choice-card rendering applies this convention to all fourteen vignettes automatically. This visual change does not change scoring, committed decisions, or saving.

## Edit a vignette

Choose a scene by its original number. `activeScenes` in `settings.yml` controls the order of play. The number in the filename never changes. In Scene 09, the four displayed choices use the permanent IDs c, b, a and d in that order.

1. Open its QMD in `vignettes/`.
2. Replace the short situation in `.vignette-story`.
3. Replace the four `.choice-label` paragraphs. Keep at least one route that does not use AI.
4. Write what happens in each `.choice-outcome`.
5. In `settings.yml`, find the same vignette id and set the effects for each choice.
6. Explain each effect in that choice's `.effect-rationale` for the corresponding meter. Explain unchanged meters when their lack of change is meaningful.
7. Match each chance event to its `data-result` and check any character-specific text. See [Editing dice outcomes](#editing-dice-outcomes).
8. Preview and play the affected route. Check every displayed change against its explanation.

Vignette ids and choice ids must match between the QMD and settings. Keep ids stable while revising the prose. Change both `contentVersion` and `storageKey` when a new sequence, score or result ID would make a saved run incompatible.

## Set character starting scores

In `settings.yml`, find `characters:` and the character's `starts:` block. Edit the six numbers there, keeping the field names and indentation. Values run from 0 to 20; 8 displays as 40%. This is the only place to change the numeric starting values.

In `characters/_paladin.qmd`, `_tinkerer.qmd`, `_bard.qmd`, or `_rogue.qmd`, edit each `.starting-rationale` paragraph to explain that character's matching value. Keep `data-meter="learner"` and the other meter identifiers intact. The interface reads the number from settings automatically, so the explanation need not repeat the percentage.

On the starting-point page, the six passages read as one story. Keep each passage in its existing character QMD block. The order of `meters` in `settings.yml` controls both reading and narration. The **Your starting scores** disclosure below the story shows the six values and the existing relationship help. The **Begin adventure** button works whether or not the player opens the scores.

## Scores and dice

Scores are stored from 0 to 20 and displayed as percentages. For example, 6/20 displays as 30%; adding one point moves to 35%. Values are bounded by the configured minimum and maximum. The game should explain the actual movement, including when a boundary prevents a full requested change.

The six meters are Learner, Personal Life, Colleagues, Course Instructor, University, and Society. Do not infer R competence from AI experience or reduce trust solely because a character prefers privacy.

Fixed choice effects occur once when the choice is committed. Every choice now includes one dice event, whose effects occur once after the roll. A roll affects only the scripted event it represents.

A choice with `dice` defines the number of sides and an outcome for every possible face. Each outcome has an id, label, faces, and effects. Its prose lives inside that choice's matching `.dice-outcome-source`. Every nonzero dice effect needs its own rationale there. The prototype odds are fictional design choices, not estimates of real detection.

The interface moves forward through a run. A committed choice cannot be changed, and a recorded roll cannot be repeated. The conclusion returns to the book rather than offering a restart button.

## Saving and privacy

Browser saving starts enabled. Unless the player unchecks **Save progress**, the activity stores the selected character, scores, choices, dice results, and current position in a game-specific browser record. The record expires after seven days; the game removes an expired record when it next loads. It is not an account and does not transfer between browsers or computers.

The game adds no analytics, advertising, tracking cookies, or network submission of decisions. Hosting the book still involves the normal requests needed to load a website; this statement describes the game mechanics rather than making a claim about every hosting service or feature in the book.

If browser storage is blocked, private-mode restrictions prevent saving, or the player leaves saving off, the current game can still run in memory. A refresh or closed tab can then lose that run. The compact header has **Return to book**, **Save progress**, and a question-mark help button. Routine saving status is announced to assistive technology without adding a paragraph to the story. A failed save displays a short warning. Unchecking **Save progress** removes only this game's saved browser record and stops further saving. The active game continues in memory; it does not erase other book or website data.

The student-facing saving notice explains what is stored and offers a choice. Whether further institutional privacy wording is required should be checked before a public course deployment. No statement in this prototype certifies legal compliance.

## Accessibility checks

The interface should use native buttons, visible keyboard focus, text labels alongside meters, and written score-change explanations. Dice results must be available as text. Screen changes should move focus to a meaningful heading; score and roll updates should be announced without reading the entire page repeatedly. Motion should respect the browser's reduced-motion preference.

Before assigning the completed game, test keyboard-only play, screen-reader reading and announcements, text zoom, a narrow screen, storage blocked, and refresh before and after a dice event. Automated checks can help find issues but do not replace a screen-reader and learner review. This template is not a certification of WCAG conformance or an accessibility audit of the whole book.

## Next media review

Before replacing recordings or illustrations, compare the existing inventory with the ten active QMDs, including the starting-character variants in Scene 08. Preserve the original scene numbers and the files for inactive scenes.

## Citations and references

The collapsed **Sources and references** section sits below the current game screen. It is available from the welcome screen through the ending and stays in place as the player moves forward. Edit `_references.qmd` to add or revise full reference entries. Add a full reference once, even if several passages cite it.

Use an author–year link beside the supported claim in the stakeholder detail, character rationale, or vignette. For example:

```markdown
([Gupta, 2026](https://doi.org/10.1007/s00146-026-03072-z){target="_blank" rel="noopener noreferrer" aria-label="Gupta, 2026 (opens in a new tab)"})
```

The popup preserves paragraphs and links. Open a stakeholder name with the keyboard, then press Tab or Arrow Down to enter its first citation link. Shift+Tab returns to the name. Escape closes the popup and returns focus when appropriate. Source links open in a separate tab so the current game stays open. The saving help uses the same shared help system.

After editing any included QMD or settings file, render `activities/ai-adventure/index.qmd` and refresh the local game to see the latest version. Saving an included file does not reliably trigger the book preview to rebuild this activity.


## Dice feedback flow

A choice with a chance event first shows **Decision recorded** and a separate **A chance event** card. No score table appears until the die has been rolled. After the roll, the **Decision recorded** card and its narration player are removed. The result screen shows the **A chance event** card with the rolled face, event narrative, and one table showing all six relationships from before the decision to their final values, including both the choice and the dice event. The module reflection and Continue button remain below that result. Outcome-specific explanations replace pending-roll instructions; when both stages affect a relationship, both reasons appear together. The same combined table appears in the ending's decision history.

Choice effects still commit once when the choice is made. Dice effects commit once when rolled. Saving and refreshing preserve pending or completed rolls; this display change does not change the scoring, odds, or forward-only progression. Score limits are applied separately at each step, and the combined table explains any limits reached.


## Editing dice outcomes

1. Find the vignette, choice and `dice` block in `settings.yml`. For each starting character, each face from 1 to 6 must select one outcome. A `facesByCharacter` entry replaces the default face list for that character on that result.
2. In the matching QMD, give every result its own `.dice-outcome-source` with a matching `data-result`. Edit the story in `.roll-narrative` and explain each change in its `.effect-rationale`.
3. Test the result after rendering. A fixed Society +1 followed by Society +1 on the die gives +2 in total, subject to the meter limits. The game applies limits separately at each step.

## Scene image placeholders

Each of the fourteen vignette QMDs has a `.vignette-image` section after `.vignette-story`, containing an inline `adventure_image("scene-<number>-<module-id>")` call. Keep that small section when editing the scene wording. The shared game layout places the story on the left, its illustration on the right, and all four choices underneath. Small screens stack the text and illustration in reading order.

Approved images go in `images/scenes/`; exact filenames and the consistent player viewpoint are documented in `images/scenes/README.md`. The scene uses the same familiar learner for all four chosen characters. Image paths and alt text are edited in `images/image-slots.yml`. Missing artwork shows a still placeholder. Adding an approved image requires a render and refresh, without changes to the story, scores, or JavaScript.

The copyable vignette template includes an example image call. When creating a new vignette, register its new slot in `images/image-slots.yml` and update that call to match.


## Optional selection and dice sounds

The compact controls include a **Sound** checkbox, checked by default. Enabling Sound during a scene plays a sample click. The fireside opening and conclusion use their own recordings. Character selections play their matching cue from `audio/characters/`. Choosing an option, **Begin adventure** or **Continue** plays `audio/selection.ogg`. Dice rolls play `audio/dice-roll.ogg`. **See your conclusion** opens the ending directly so the narration can begin without an additional effect. Turning Sound off stops effects and narration. Audio is optional and does not change scores, odds, saved progress, or the timing of a decision.

See `audio/README.md` for source packs, exact original filenames, licenses, and replacement instructions. All files are hosted with the game, so players need no external sound-service account. The game's `index.qmd` writes the audio elements and content-hashed paths; `game.js` handles playback after successful actions. Sound is kept separate from the saved-run record.


The question-mark button beside **Sound** uses the same hover, keyboard-focus, tap, and Escape behavior as saving help. To edit its wording, open `index.qmd` and find `EDIT SOUND HELP HERE` above `sound-effects-help-text`. Keep the button outside the checkbox label so reading the help does not turn sound on or off. This single control covers short effects and recorded narration.


## Optional narration

The spring release keeps `narrationEnabled: false` in `settings.yml` so older narration stays off. Selection and dice effects remain available. Once the recordings match the spring text and narration is enabled, **Sound** controls both narration and effects. Recorded passages start at **1×**. Use the audio player to pause, change speed or press Play if the browser blocks autoplay. **Replay narration** restarts only that passage. The die sound plays before the chance story. Players can act immediately, even during playback. Moving on, turning off Sound or leaving the tab stops audio and cancels anything waiting to play.

The original scene numbers stay with their QMDs if you remove or reorder scenes. Keep the existing folder and choice IDs. A missing recording leaves that passage readable. A missing character-specific outcome never plays the shared recording in its place.

Keep `narrateStartingStories: false` in `settings.yml` for character jingles. After approval, set it to `true` to play each character’s starting stories in relationship order. See [the audio guide](audio/README.md) for exact file names, held recordings and how to test changes. Render the game and refresh after installing approved audio. Audio changes leave saved decisions, scores and dice odds intact.


## Publishing updates

A full `quarto render --to html` from the OER project builds the book and then the game. The root post-render script also runs when rendering the homepage alone. It uses the current book output directory, so the adventure preview profile remains separate from `_book/`. The activity is a static website: character choices, dice, optional browser saving, and local MP3/OGG playback need no running R server or paid audio service.

To prepare the homepage and game without rebuilding chapters, run `quarto render index.qmd --to html` from the OER project. This is a local build, not publication. Publish through the existing `gh-pages` branch only after reviewing the built output. Preserve already-published chapter files when making a game-only update; do not replace the whole publishing branch with a partial build. Include the complete `activities/ai-adventure/` output directory and the homepage's required local assets. Test the public URL after GitHub's deployment completes.


## Default controls and opt-outs

The `checked` attributes on the two inputs in `index.qmd` set the default for **Save progress** and **Sound**. A fresh tab starts with both checked. Explicit opt-outs are remembered in game-scoped `sessionStorage` for that tab, including after a refresh or returning from the book. This small preference record contains only the two checkbox values and disappears when the tab closes. It is separate from the saved journey, which keeps its existing seven-day expiry.

With saving enabled, a valid journey is restored. A fresh journey is saved automatically when no valid saved journey exists. Only an actual restored journey receives the restoration announcement. An incompatible or expired saved journey is replaced with an accurate notice. If browser storage is unavailable, the existing warning appears and gameplay continues without saving. Preference storage failures also leave both controls usable.

## Action colors

Clickable game cards use an orange stripe, orange action text, and the existing hover lift and keyboard focus. Primary buttons, Return to book, and Replay narration use orange action styling. The entire pending chance-event card is one native roll button, with no nested button. After rolling, it becomes a blue informational card containing the result and an orange Continue button. Native media controls retain the browser's appearance.

## Epilogues

Four approved ending fragments live in `endings/`. Matching numbers, tie order, and sample score sets live in `endings.yml`. See `endings/README.md` for editing and source approval details.

Render the homepage and game with `quarto render index.qmd --profile adventure-preview --to html` from the OER project root. Keep the usual book preview running on port 4157. Open `http://127.0.0.1:4157/activities/ai-adventure/?preview=epilogues` to preview all four passages, a mixed profile, and an exact tie through the real conclusion renderer. The preview is local-only and does not access saved-game or preference storage. `Return to game` leaves sample mode.

For a local listening check, open [the epilogue player](http://127.0.0.1:4157/activities/ai-adventure/?preview=epilogues&listen=1). Choose a sample and use Play or Replay narration if the browser waits for a click. Try the mixed sample and switch the starting baseline. The scores select the story and its audio, while the baseline changes the displayed gains and losses. This listening test has its own Sound switch. The original visual preview stays quiet.

The local render looks beside the gameplay batch for `spring-v2-text-49-epilogues`. Each `audio/narration/epilogues/<id>.mp3` includes the epilogue, the shared paragraph in `_conclusion.qmd`, the fire and the book closing. The renderer checks the batch inventory in `narration.yml` against the current epilogues, shared paragraph, transcripts and MP3s. It uses only complete mixes with one verified closing and one book sound. Rerender after an updated batch arrives. A missing or stale mix leaves the story readable. The reflection is text only. Expand the final scores or, after a real journey, the recorded decisions below the reflection.

The conclusion selects one epilogue from the six final scores only. Its six meters lead with change from the chosen starting baseline, followed by start/final values. Real journeys retain decision history. See [the current spring results](DEVELOPMENT.md#numerical-review) for the route checks and tie order.
