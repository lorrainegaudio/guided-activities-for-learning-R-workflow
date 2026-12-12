# Epilogues: Phase 1

Edit the four passages in `which-number.qmd`, `bring-the-check.qmd`, `walk-you-through-it.qmd`, and `another-file.qmd`. Each file has an `.epilogue-title` and `.epilogue-passage`. Keep the surrounding classes and `data-epilogue` identifier. These are included fragments, not separate pages to render.

The text was recovered verbatim from the approved Design Story Arc drafts (ChatGPT thread `6b182907-7e60-83e8-9b21-54ed73e6065f`, draft turn `ae3be2f0-1798-4ca7-b7c7-69f85a379026`, approval turn `d872ac2b-c666-460c-9613-237fec253c36`). The approved heading is **Epilogue**. The later Bard profile has high Learner, Instructor, University, and Society, yellow Personal Life, and strong Colleagues.

## Where the numbers live

`../endings.yml` is the single editable source for inclusive target ranges, six shared weights, the fixed tie order, and local preview sample scores. All of these numerical choices are provisional. Ranges use raw points, currently 0–20, rather than percentages. The score bounds themselves continue to come from `../settings.yml`.

Matching uses only the six final scores. A score inside a target range contributes zero mismatch. A score outside contributes its squared distance to the nearest edge, multiplied by that meter's weight. Lowest total wins; an exact tie uses the lower `tieOrder`. All four profiles are always considered, so mixed profiles still select one passage. Baseline, character identity, and decision history do not enter the matcher.

The current target translations are test parameters, not calibrated claims about what a playstyle can reach. Lower band currently means 0–6 points, yellow 7–13, and green 14–20; boundary ranges are narrower where the approved qualitative profile calls for them. Display color cutoffs remain in `../settings.yml` and have not been changed in this phase. If either set is edited, review their alignment.

## Local preview in RStudio

Save your edited files. From the OER project folder, run this in the **Update game** Terminal:

```bash
quarto render index.qmd --profile adventure-preview --to html
```

In the **Game preview** Terminal, start the regular book preview if it is not already running:

```bash
quarto preview --profile adventure-preview --port 4157 --host 127.0.0.1 --no-browser --no-navigate --no-watch-inputs --render none
```

Open `http://127.0.0.1:4157/activities/ai-adventure/?preview=epilogues`. Choose one of the four passage samples, Mixed profile, or Exact tie. The baseline selector changes only the displayed start values and deltas. It does not change the selected epilogue for identical final scores.

For a direct sample link, append `&sample=bring-the-check` (or `which-number`, `walk-you-through-it`, `another-file`, `mixed`, or `tie`). Refresh with Command–R after rendering. The preview uses the actual conclusion renderer and matcher. It bypasses all saved-game and preference storage, hides the Save and Sound controls, and creates no fictional decision history. It is enabled only on localhost/127.0.0.1/IPv6 loopback. The ordinary game URL has no preview query.

## Scope and saved journeys

Phase 1 adds the conclusion screen, deterministic matcher, and local fixtures. Starting scores, all scene choices, dice faces/effects, and the existing game content version are unchanged. A real completed journey keeps its decision history; a sample preview does not manufacture one. The existing save validator still reconstructs real choices and rolls. This work does not establish representative-playstyle reliability or cross-character reachability; those remain later-phase checks.

`_conclusion.qmd` is the shared shell. `epilogues.js` is the pure matcher; `game.js` displays the chosen passage and the baseline deltas. The ending is derived again from the final scores on reload rather than independently randomized or stored as a second source of truth. Editing the provisional matching rules can change which epilogue the same saved final scores select during development. Freeze/version those rules when the design is ready to release.
