# Game audio

The game uses four character-selection cues and two shared interface effects, all hosted locally. The single **Sound** checkbox controls both effects and narration and starts checked in a fresh tab. An explicit opt-out stays off when that tab is refreshed. Enabling it plays the interface click as a sample. Each character selection plays its matching cue once instead of that click. Choice selections and the Begin adventure, Continue, and See your conclusion buttons retain the interface click; rolling retains the dice throw. Score changes and result types have no separate sound.

| Game filename | Original file | Source pack | Approximate duration |
| --- | --- | --- | --- |
| `selection.ogg` | `Audio/click_001.ogg` | Kenney Interface Sounds 1.0 | 0.10 seconds |
| `dice-roll.ogg` | `Audio/dice-throw-1.ogg` | Kenney Casino Audio 1.1 | 0.63 seconds |

Sources:

- https://kenney.nl/assets/interface-sounds
- https://kenney.nl/assets/casino-audio

Both packs identify these assets as Creative Commons Zero (CC0). The original pack license texts are retained as `interface-LICENSE.txt` and `casino-LICENSE.txt`. The samples are unchanged Ogg Vorbis files selected from the packs. A short media credit appears in the game's collapsed Sources and references section.

Effects and jingles use a gentle initial level of 35% of each source file's volume. The device's volume controls still apply. The game never waits for a clip to finish, and only one clip plays at a time. Unchecking Sound, leaving the page, or hiding its tab stops playback. Missing, unsupported, or blocked audio does not prevent a choice or dice result from being recorded. All results remain available as text. Sound preferences are separate from saved progress. The current tab remembers explicit checkbox choices until it closes.

To try another clip, replace the corresponding genuine `.ogg` file, update this source record and licenses if needed, render the game's `index.qmd`, and refresh. The renderer adds a content hash to help the browser load the replacement. Other formats require updating the two paths in `index.qmd` and the resource rule in `_quarto.yml`. Keep unapproved candidates outside the final game files.

## Character-selection cues

These four MP3s are full-cue conversions from Kenney Vleugels' *Music Jingles* (2014), licensed under CC0 1.0 Universal: https://kenney.nl/assets/music-jingles . They are installed for local gameplay testing; final subjective approval is not implied.

| Game filename | Original recording in the source pack |
| --- | --- |
| `characters/paladin.mp3` | `Audio/Steel jingles/jingles_STEEL03.ogg` |
| `characters/tinkerer.mp3` | `Audio/8-Bit jingles/jingles_NES00.ogg` |
| `characters/bard.mp3` | `Audio/Pizzicato jingles/jingles_PIZZI03.ogg` |
| `characters/rogue.mp3` | `Audio/Pizzicato jingles/jingles_PIZZI07.ogg` |

`characters/KENNEY-LICENSE.txt` preserves the original license text. `characters/sources.json` records original filenames, source and conversion hashes, and MP3 conversion details. The unchanged MP3s were converted with FFmpeg libmp3lame at 128 kbps. They are not AI-generated or remixed. The source audition package retains the original pack and Ogg recordings outside the game.

Character cues play at 35% volume, do not loop, and never delay navigation. Starting another sound, beginning narration, switching Sound off, hiding the tab, or leaving stops them, including playback still loading. The character MP3s, license, and source record are included by explicit resource rules. No original pack archive or audition page is copied into the game.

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

In the local listening preview, pause the fireside story or let it finish. With **Sound** on, hover over a character or use Tab to focus the card for 600 ms. The description plays once at 1×. Leave the card, move focus, press Escape or turn off Sound to stop. Touch selects directly. Choosing a character starts the name announcement and then the full character story.

The four approved local recordings are listed in `audio/narration/narration.yml`. Each preview needs a matching card description and MP3 checksum. The listening preview copies the installed clips into its review folder. Keep them out of release resources until publication is approved.

### Character openings

The character page uses the vignette’s **Listen to the scene** player. A single track covers the full story, so pausing, seeking and changing speed work across passages. **Replay narration** repeats the story without the name. **Begin adventure** immediately stops opening audio.

For local review, the [preview setup](../INTERFACE-REVIEW.md#listening-preview) assembles the six matching WAV masters in meter order into a single `opening.mp3` per character. The brief announcement is a separate sound. The player highlights the current passage using its start time. If a master is missing or the source text has changed, the story stays readable.

Keep the six source recordings in the Sound Partner’s staging folder. For future publication, install the approved full tracks at `audio/narration/characters/<character-id>/opening.mp3` for `paladin`, `tinkerer`, `bard` and `rogue`. The released game uses these ready-to-play files without FFmpeg. Keep both narration settings off in `settings.yml` until release approval. Preserve the existing jingles in `audio/characters/`.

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
3. The original Google Gemini Sulafat files are preserved. The playable set includes Scenes 1 and 2 plus 1A, 1D, 2A and 2C. Scene 2 retains its pacing-review status. The old 1B, 1C, 2B and 2D takes predate the current text. Remove the individual `narration: false` flag in `settings.yml` only after replacing and reviewing that take. This hold does not affect the choice’s chance stories.
4. For future Kokoro Heart (`af_heart`) clips, use original speed at both recording and playback. From the OER project root run `quarto render index.qmd --profile adventure-preview --to html`, then refresh the [local preview](http://127.0.0.1:4157/activities/ai-adventure/). The render discovers files and versions their URLs by content. Check the spoken passage against the displayed text with Sound on, then check quiet play with Sound off.
