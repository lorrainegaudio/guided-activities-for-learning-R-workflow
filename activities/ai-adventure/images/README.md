# Adventure artwork

This is the home for the game's ten approved illustrations. Work on one image at a time with Lorraine. The artwork's style and subjects are still to be discussed. The game keeps its existing placeholders until the corresponding image file is present at render time.

## Final destinations

All filenames below are relative to this `images/` folder. The files must be genuine PNG images, not JPEG or WebP files renamed with a PNG extension.

| Image | Final filename |
| --- | --- |
| Learner | `stakeholders/learner.png` |
| Personal Life | `stakeholders/personal-life.png` |
| Colleagues | `stakeholders/colleagues.png` |
| Course Instructor | `stakeholders/instructor.png` |
| University | `stakeholders/university.png` |
| Society | `stakeholders/society.png` |
| Paladin | `characters/paladin.png` |
| Tinkerer | `characters/tinkerer.png` |
| Bard | `characters/bard.png` |
| Rogue | `characters/rogue.png` |

The paths and alternative text are maintained in `image-slots.yml`. These paths are already connected to the six stakeholder tiles and four character cards. After copying an approved file to its final destination, render the activity's `index.qmd` again, then refresh the browser. The picture appears without editing the character descriptions, stakeholder prose, or game JavaScript.

## One image at a time

1. Let Lorraine choose the asset and describe her idea. Discuss a common visual style before the first picture.
2. Generate one draft with the available image generation tool. Show it for review and revise as requested.
3. Wait for explicit approval of that image. Drafts stay outside the final asset filenames. Do not generate the remaining assets automatically.
4. Copy the approved PNG into its destination above. Do not replace an existing approved image unless Lorraine authorizes the replacement. Preserve the earlier approved file before replacing it.
5. In `image-slots.yml`, record an accurate credit, the generation prompt, and the approval date. Do not invent tool/model details, dates, licensing claims, or source links. For outside artwork, preserve its required attribution and actual reuse terms.
6. Review alt text. Empty alt text is the default because the visible names and prose already explain the role. If the picture contributes additional meaning, provide concise useful alt text in that slot. Do not repeat the adjacent character description.
7. Render and verify the approved image in the game. Check the actual card, keyboard behavior, and a narrow screen. Confirm that the image loads from the rendered site rather than only from the source folder.
8. Report the saved path and ask Lorraine which asset she wants to discuss next.

## Composition and accessibility

A square composition is a practical starting point for these cards; 1024 by 1024 pixels is a suggested working size, not an established visual-style decision. The game preserves aspect ratio and displays the image at up to about 12rem high. Keep important features visible at that small size, with breathing room around the subject. Labels remain ordinary game text, so the artwork does not need embedded titles or lettering. Transparency is optional and should be discussed with Lorraine.

Keep all four characters welcoming and equally legitimate choices. Do not use moralized lighting, villain imagery, or demographic stereotypes to rank their relationship with AI. Discuss the people and scenes with Lorraine rather than assigning age, race, gender, disability, or body type based on a role name. Stakeholder pictures may be scenes or symbolic illustrations rather than individual portraits.

The first approved image can become a reference for visual consistency across later images. Record the chosen style and reference in the top `style` section of `image-slots.yml`. Do not infer that a suggested style has already been approved.

## Local render

From the OER project folder in RStudio's Terminal:

```bash
quarto render activities/ai-adventure/index.qmd --to html
```

Then refresh the local game. An image copied after the last render will still show its placeholder until the next render. The renderer adds an image content hash to its URL to help the browser pick up an approved replacement.

Do not edit generated HTML, deploy, commit, or push unless separately requested.
