# Game audio

The single **Sound** checkbox controls narration and effects. Selections, Begin adventure and Continue use the interface click. A die roll plays the dice sound. Character cards use a spoken announcement on selection. The opening and conclusion have their own effects mixed into their narration.

| Game filename | Original file | Source pack | Approximate duration |
| --- | --- | --- | --- |
| `selection.ogg` | `Audio/click_001.ogg` | Kenney Interface Sounds 1.0 | 0.10 seconds |
| `dice-roll.ogg` | `Audio/dice-throw-1.ogg` | Kenney Casino Audio 1.1 | 0.63 seconds |

Sources:

- https://kenney.nl/assets/interface-sounds
- https://kenney.nl/assets/casino-audio

Both packs identify these assets as Creative Commons Zero (CC0). The original pack license texts are retained as `interface-LICENSE.txt` and `casino-LICENSE.txt`. The samples are unchanged Ogg Vorbis files selected from the packs. A short media credit appears in the game's collapsed Sources and references section.

Effects and announcements use a gentle initial level of 35% of each source file's volume. The device's volume controls still apply. The game never waits for a clip to finish, and only one clip plays at a time. Unchecking Sound, leaving the page, or hiding its tab stops playback. Missing, unsupported, or blocked audio does not prevent a choice or dice result from being recorded. All results remain available as text. Sound preferences are separate from saved progress. The current tab remembers explicit checkbox choices until it closes.

To try another clip, replace the corresponding genuine `.ogg` file, update this source record and licenses if needed, render the game's `index.qmd`, and refresh. The renderer adds a content hash to help the browser load the replacement. Other formats require updating the two paths in `index.qmd` and the resource rule in `_quarto.yml`. Keep unapproved candidates outside the final game files.

## Fireside release

The source tag `ai-adventure-fireside-49` contains all 155 MP3s and both OGG effects. The ordinary Quarto build uses these files directly. The previous jingle files, original credit record and older narration are recoverable from `ai-adventure-fireside-review-49`. Scene 02 remains inactive. Its earlier takes stay in the source folder and are excluded from the release.

- Michael (`am_michael`) reads the four names in `characters/<id>.mp3`. Each latch uses edited sounds from the two Kenney packs above. See [the cue record](characters/sources.json) for sources and checksums.
- Michael reads `narration/welcome.mp3` with wind chimes by Esc861, a page turn by planish and fire by Dma62. He also reads the four `narration/epilogues/<id>.mp3` mixes. Each includes the selected epilogue, shared closing, fire and a single original hardcover sound. The reflection is text only.
- Heart (`af_heart`) reads the four cards, four continuous character stories, ten scenes, 42 immediate passages and 86 chance stories. Scenes 01B and 01C use the replacement takes.
- Both voices use Kokoro-82M by hexgrad via sherpa-onnx. [The inventory](narration/narration.yml) includes credits, effect origins, timing, hashes and the corresponding QMD files. [Sources and references](../_references.qmd) shows the credits to players.

## Narration recordings

The **Sound** checkbox covers narration, clicks, the die and character cues. Each recorded passage starts at **1×**. The native player supports Play, Pause and speed changes where the browser offers them. **Replay narration** starts that passage again at the selected speed. If autoplay is blocked, use Play. The game displays results immediately and never waits for audio to finish. Advancing, turning off Sound or hiding the tab stops playback and cancels queued clips.

### Where approved MP3s go

All paths below are relative to `audio/narration/`. Use lowercase IDs from `settings.yml`. Keep the number and ID from the original QMD filename, even if the scene leaves the active list and returns later. The permanent mapping is in `_narration-helpers.R`. A choice keeps its authored ID when its position changes.

| Passage | Example file | Record only |
| --- | --- | --- |
| Scene | `01-tenacity-1/scene.mp3` | The scene story in `.vignette-story` |
| Shared immediate outcome | `01-tenacity-1/outcome-c.mp3` | The choice’s own `.choice-outcome` |
| Character-specific immediate outcome | `06-courage-2/outcome-b-tinkerer.mp3` | The `.choice-outcome` inside the selected `.fixed-outcome-source` |
| Chance story | `01-tenacity-1/rolls/c-shortcut-spreads.mp3` | The resolved result’s `.roll-narrative` |
| Character card | `characters/bard/preview.mp3` | The paragraphs in `.character-description` |
| Full character opening | `characters/bard/opening.mp3` | The six `.starting-rationale` passages, in order |

Immediate files use `outcome-<choice-id>.mp3` or `outcome-<choice-id>-<character-id>.mp3`. If the character has a different passage and its audio is missing, that passage stays text-only.

Chance files use `rolls/<choice-id>-<result-id>.mp3`. The result ID matches the QMD’s `data-result`. In 1C the Rogue’s 2 and other characters’ 4–6 all use `c-shortcut-spreads.mp3`. The Rogue’s 4 uses `c-finished-script.mp3`. Omit headings, the face, result label, scores, tables, `.effect-rationale` and reflection. Rolling stops the immediate outcome, plays the die once, then starts the chance story once. A failed or blocked cue is skipped. A stalled cue has a two-second limit before narration proceeds. Restoring the result screen does not roll again.

### Character card previews

Human-Centered AI Adventure character descriptions narrated with the Heart voice in [Kokoro-82M v1.0](https://huggingface.co/hexgrad/Kokoro-82M) by hexgrad. Generated locally using [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx).

Pause the fireside story or let it finish. With **Sound** on, hover over a character or use Tab to focus the card for 600 ms. The description plays once at 1×. Leave the card, move focus, press Escape or turn off Sound to stop. Touch selects directly. Choosing a character starts the name announcement and then the full character story.

### Character openings

The character page uses the vignette’s **Listen to the scene** player. A single track covers the full story, so pausing, seeking and changing speed work across passages. **Replay narration** repeats the story without the name. **Begin adventure** immediately stops opening audio.

The six offsets in each character’s inventory entry keep the highlighting in sync. The four assembled recordings are ready to play without any audio-generation software. Keep source WAVs in staging. For a new batch, see the [optional listening review](../INTERFACE-REVIEW.md#optional-staging-review).

The six original passage filenames remain unchanged. Each excludes headings, percentages and later meter explanations.

| Meter ID | Filename |
| --- | --- |
| `learner` | `01-learner.mp3` |
| `personalLife` | `02-personal-life.mp3` |
| `colleagues` | `03-colleagues.mp3` |
| `instructor` | `04-course-instructor.mp3` |
| `university` | `05-university.mp3` |
| `society` | `06-society.mp3` |

### Installing and verifying a replacement

1. Confirm the final QMD wording, passage boundaries and approval with Lorraine. Keep drafts, WAVs, scripts and private production records outside the activity. Only put finished game MP3s at these paths.
2. Archive the previous take outside the game. Retain provider, voice, source and audio hashes, terms and actual approval status in `narration/narration.yml`. Update the credit in `_references.qmd` when the active narrator changes.
3. Update the affected `approved_clips` entries, `source_files` checksums and paragraph offsets when needed. A changed QMD holds its associated recordings until reviewed. A changed shared closing affects all four mixes. Keep IDs and character variants matched to their source. For the final file or QMD checksum, use `shasum -a 256 filename` in the Terminal.
4. Render from the OER root using `quarto render index.qmd --profile adventure-preview --to html` and refresh the [local game](http://127.0.0.1:4157/activities/ai-adventure/). Verify the passage, audio and silent reading. Confirm the ordinary build with `quarto render index.qmd --to html` before publication.
