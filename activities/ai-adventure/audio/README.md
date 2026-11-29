# Game audio

The game uses four character-selection cues and two shared interface effects, all hosted locally. The single **Sound** checkbox controls both effects and narration and starts checked in a fresh tab. An explicit opt-out stays off when that tab is refreshed. Enabling it plays the interface click as a sample. Each character selection plays its matching cue once instead of that click. Choice selections and the Begin adventure, Continue, and See your conclusion buttons retain the interface click; rolling retains the dice throw. Hover, score changes, and result type have no separate sound.

| Game filename | Original file | Source pack | Approximate duration |
| --- | --- | --- | --- |
| `selection.ogg` | `Audio/click_001.ogg` | Kenney Interface Sounds 1.0 | 0.10 seconds |
| `dice-roll.ogg` | `Audio/dice-throw-1.ogg` | Kenney Casino Audio 1.1 | 0.63 seconds |

Sources:

- https://kenney.nl/assets/interface-sounds
- https://kenney.nl/assets/casino-audio

Both packs identify these assets as Creative Commons Zero (CC0). The original pack license texts are retained as `interface-LICENSE.txt` and `casino-LICENSE.txt`. The samples are unchanged Ogg Vorbis files selected from the packs. A short media credit appears in the game's collapsed Sources and references section.

Playback uses a gentle initial level of 35% of each source file's volume. The device's volume controls still apply. The game never waits for a clip to finish, and only one clip plays at a time. Unchecking Sound, leaving the page, or hiding its tab stops playback. Missing, unsupported, or blocked audio does not prevent a choice or dice result from being recorded. All results remain available as text. Sound preferences are separate from saved progress. The current tab remembers explicit checkbox choices until it closes.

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

The same **Sound** checkbox enables native Play/Pause controls and a **Replay narration** button beside recorded passages. Turning Sound off stops effects and narration together. When Sound is on, new recorded scenes and selected outcomes start automatically at 1.25× speed. Turning Sound on during a recorded passage starts its narration too. The native player lets the learner pause or change speed; Replay starts the passage again at the current chosen speed. Rolling the die does not automatically repeat the same outcome. If automatic playback is blocked, a short message offers manual Play.

Five approved MP3s are installed under `narration/01-tenacity-1/`: `scene.mp3` and `outcome-a.mp3` through `outcome-d.mp3`. The player maps these files to the authored scene and choice IDs. Only the story and selected choice outcome are narrated; the score table, rationales, and dice results remain text. Vignette 2 now has the same five filenames under `narration/02-tenacity-2/`, copied from the Sound Partner’s quicker review takes for gameplay testing in the feedback version. Their separate pacing approval remains pending in the provenance record. These files are already paced at about 175 words per minute, before the game’s default 1.25× playback. Later scenes do not yet have recordings.

Narration stops on screen changes, when Sound is turned off, and when the tab is hidden or left. Unavailable recordings do not block play. The public provenance record is `narration/narration.yml`; credit also appears in Sources and references. The activity resource list copies narration MP3s only from the numbered vignette folders; character cues have their own explicit resource rule. It excludes `_drafts`, `_sources`, manifests, generation scripts, and private production material. Keep generator scripts, credentials, draft recordings, and private production records outside the activity.

The QMD passages remain the source of truth. If their wording changes, check the source-text hashes recorded in the public narration record and replace the affected recording before approving the revised passage. Render `index.qmd`, refresh the preview, and test both the scene and matching choice outcome after installing audio. No background music is included.


To add later recordings, use the established numbered folder and the filenames `scene.mp3`, `outcome-a.mp3`, `outcome-b.mp3`, `outcome-c.mp3`, and `outcome-d.mp3`. Rendering discovers existing files for every configured vignette, while missing files simply leave that passage text-only. Keep approval and source-text hashes accurate in `narration/narration.yml`; do not mark audition recordings approved before review.
