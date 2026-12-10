# Diagram versions for case-study pages

Each case-study diagram in `src/visuals/` comes in up to three versions:

| File | Used | Drawn at |
| --- | --- | --- |
| `name.svg` | The wide original: top-of-page diagrams on desktop, and the home-page cards (`card-*.svg`) | 1200 wide |
| `name-col.svg` | The 680px reading column on desktop, and tablets (601–1,100px) | 576 wide |
| `name-phone.svg` | Phones (600px and below) | 310 wide |

`VisualFigure.astro` inlines every version a diagram has, and `global.css` shows the one that fits.
Each version is drawn at close to the size it's shown, so the text stays readable and nothing scrolls
sideways.

The column and phone versions are drawn by the Python scripts in this folder. The wide originals are
edited by hand.

## Changing a diagram

Diagram wording, captions and alt text are approved copy, and the same words appear in up to three
files. To change any of them:

1. Edit the wide original in `src/visuals/name.svg` by hand.
2. Edit the same words in the script that draws the other two versions:
   - `build_vs_buy.py`: build-vs-buy
   - `social_listening_flow.py`: social-listening-data-flow
   - `process_and_charts.py`: people-partner-journey, roi-chart, release-plan, ses-delivery-plan
   - `containers.py`: ses-integration, portfolio-review, agent-architecture
3. Update the alt text in the case study's file in `src/content/work/` if the meaning changed.
4. Redraw the column and phone versions from the repository root:

   ```sh
   python3 scripts/diagrams/build_all.py
   ```

5. Look at the page at desktop, tablet and phone widths before committing.

The scripts need Python 3 and nothing else. Text is wrapped by an estimate of DM Sans character widths
(`tw()` in `svgkit.py`), so check that no line runs past its box after a wording change.

## Adding a diagram

Draw a column and a phone version too, with a new function in one of the scripts and a line in its
`build()`. A diagram with no phone version still works, but on phones it falls back to the wide
original in a frame that scrolls sideways.

Each SVG's arrowhead markers need ids unique on the page (for example `rp-col`, `rp-colb`), because
the hidden versions sit in the same page as the visible one.
