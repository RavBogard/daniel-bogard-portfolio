# Design

The site should give a sense of one person. A visitor should leave remembering him, so his face and his own words open the home page.

## What it must not be

- Too precious: no cream paper, no bookish Latin serif, no gold rules.
- Too tech: no dark dashboards, no monospace, no gradient or glass.

## Colour

Deep green is the ground he stands on, not an accent. White and a pale sage wash alternate between sections; there is no pure black.

| Token | Light | Use |
| --- | --- | --- |
| `--paper` | `#FFFFFF` | Page |
| `--wash` | `#E9F0EA` | Alternate bands, page heads |
| `--ink` | `#11201A` | Text |
| `--ink-2` | `#44524B` | Statuses and captions only |
| `--green` | `#0E4D34` | Hero, one band per page, footer |
| `--accent-ink` | `#0E5C3B` | Links, large Hebrew words |
| `--on-green` | `#F3F7F2` | Text on green |

Dark mode has its own values for each token in `src/styles/global.css`.

## Type

- Schibsted Grotesk for h1 and h2 only.
- Archivo at normal width for text and small headings.
- Frank Ruhl Libre for Hebrew, set large. It is the one ornament, and it echoes the prayerbooks.
- No small uppercase labels above headings.

## Layout

- Home opens on a full-width green band with his name and introduction on the left and his cut-out portrait on the right, head breaking above the band.
- Sections differ in shape: split, wide with a hanging Hebrew word, paired, on white, wash or green.
- The prayerbook page is shown large and slightly rotated, overlapping the band below it.
- Lists are hairline rows, not cards.

## Motion

On load the portrait rises into place. Off under reduced motion. Nothing else moves.

## Voice

Copy is first person and spoken, modelled on his testimony and sermons. No slogans, no tidy three-part lists, no headings that sum him up. Press bios are third person.
