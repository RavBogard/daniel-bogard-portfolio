# Design

The site should give a sense of one person. A visitor should leave remembering him, so his face and his own words open the home page.

## What it must not be

- Too precious: no cream paper, no bookish Latin serif, no gold rules.
- Too tech: no dark dashboards, no monospace, no gradient or glass.

## Colour

Cobalt blue is the ground he stands on, not an accent. White and a pale blue wash alternate between sections; there is no pure black. (The CSS token names still say "green".)

| Token | Light | Use |
| --- | --- | --- |
| `--paper` | `#FFFFFF` | Page |
| `--wash` | `#EEF1FB` | Alternate bands, page heads |
| `--ink` | `#10131F` | Text |
| `--ink-2` | `#454A5C` | Statuses and captions only |
| `--green` | `#1B3FD1` | Hero, one band per page, footer |
| `--accent-ink` | `#1B3FD1` | Links, large Hebrew words |
| `--on-green` | `#FFFFFF` | Text on the blue |

Dark mode has its own values for each token in `src/styles/global.css`.

## Type

- Schibsted Grotesk for h1 and h2 only.
- Archivo at normal width for text and small headings.
- Frank Ruhl Libre for Hebrew, set large. It is the one ornament, and it echoes the prayerbooks.
- No small uppercase labels above headings.

## Layout

- Home opens on a full-width blue band with his name and introduction on the left and his cut-out portrait on the right, head breaking above the band.
- Sections differ in shape: split, wide with a hanging Hebrew word, paired, on white, wash or blue.
- The prayerbook page is shown large and slightly rotated, overlapping the band below it.
- Lists are hairline rows, not cards.

## Motion

On load the portrait rises into place. Off under reduced motion. Nothing else moves.

## Voice

Short and factual. Say what he does and what a thing is, then stop. No slogans, no musing, no chattiness. The home headline is his name. Press bios are third person.
