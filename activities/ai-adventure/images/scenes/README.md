# Scene illustrations

This folder contains the fourteen scene-image destinations for the Human-Centered AI Adventure. Missing images display a placeholder beside the scene text. Lorraine will supply the descriptions and approve one illustration at a time.

## Final filenames

Save genuine PNG files here using these stable filenames. The numeric prefix and module id match the vignette QMD, even if its visible title changes.

| Scene | Current title | Final PNG filename |
| --- | --- | --- |
| 1 | Scene 1: It worked yesterday | `01-tenacity-1.png` |
| 2 | Scene 2: One error after another | `02-tenacity-2.png` |
| 3 | Scene 3: Vectors, notes, and a Mad Lib | `03-transparency-1.png` |
| 4 | Scene 4: Putting it into words | `04-transparency-2.png` |
| 5 | Scene 5: Is it just me? | `05-courage-1.png` |
| 6 | Placeholder scene 6 | `06-courage-2.png` |
| 7 | Placeholder scene 7 | `07-autonomy-1.png` |
| 8 | Placeholder scene 8 | `08-autonomy-2.png` |
| 9 | Placeholder scene 9 | `09-open-mindedness-1.png` |
| 10 | Placeholder scene 10 | `10-open-mindedness-2.png` |
| 11 | Placeholder scene 11 | `11-curiosity-1.png` |
| 12 | Placeholder scene 12 | `12-curiosity-2.png` |
| 13 | Placeholder scene 13 | `13-thoroughness-1.png` |
| 14 | Placeholder scene 14 | `14-thoroughness-2.png` |

Full folder: `/Users/lorrainegaudio/GitHub/OER_r/activities/ai-adventure/images/scenes/`.

## Player continuity

Use `../stakeholders/learner.png` as the approved reference. Keep the same learner in the left foreground, viewed from behind and over the shoulder, facing toward the right into the scene. Preserve the short relaxed dark-brown hair, muted teal clothing, and softly shaded warm tan complexion. Keep the face mostly out of view. Do not mirror the learner between images or create a different learner for each RPG character. There is one shared illustration per scene, used for Paladin, Tinkerer, Bard, and Rogue alike.

Keep the approved softly painted adventure-book style, contemporary university world, and muted teal, sage, slate, cream, warm wood, and amber palette. Lorraine supplies the people, setting, props, actions, and mood for each individual scene. Scenes 6-14 still have placeholder stories, so do not invent their briefs.

Suggested framing is landscape 3:2, around 1536 by 1024 pixels. The game preserves the full image's aspect ratio rather than cropping it. Keep the learner and key action legible at a modest display size. Avoid embedded labels, readable code, logos, watermarks, and multi-panel compositions. Image-only information must also be available in the written scene or concise alt text.

## Install an approved image

1. Discuss one scene with Lorraine and use the approved Learner artwork as a visual reference when generating its draft.
2. Show one draft, revise as requested, and wait for explicit approval. Keep unapproved drafts outside these final filenames.
3. Save the approved genuine PNG to its exact filename above. Preserve an earlier approved version before any authorized replacement.
4. Update its `scene-<number>-<module-id>` entry in `../image-slots.yml`: alt text when needed, an accurate credit, the generation prompt, and approval date. Leave unknown provenance blank.
5. Render `activities/ai-adventure/index.qmd` from the OER project root and refresh the local preview. Verify the scene and image together. The image appears automatically; no story or game logic edit is needed.

The scene text remains in `vignettes/_<number>-<module-id>.qmd`. Keep its `.vignette-image` wrapper and inline `adventure_image(...)` call. Artwork changes do not change scores, dice results, or saved progress. Do not deploy or push the game as part of this artwork workflow.
