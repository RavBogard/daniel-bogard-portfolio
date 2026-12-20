# Design

The site is a magazine profile of one person. A visitor should leave remembering him, so his photograph and his name open the home page and everything else stays plain.

## What it must not be

- Too precious: no cream paper, no bookish serif, no gold rules, no ornament.
- Too tech: no dark dashboards, no monospace, no gradient or glass.

## Colour

White page, near-black ink, one deep green. Green backs the opening photograph and marks the name on the photograph, links, dates and Hebrew section words. One black band per page carries the section that most needs attention; the footer is the same black. Dark mode swaps page and ink and turns the band light.

| Token | Light | Use |
| --- | --- | --- |
| `--paper` | `#ffffff` | Page |
| `--ink` | `#121110` | Text, rules, buttons |
| `--ink-2` | `#57524c` | Secondary text |
| `--accent` | `#0f6b3f` | Photo panel, underlines, selection, focus |
| `--accent-ink` | `#0c5c36` | Green text on white |

## Type

- Archivo Variable for everything. Headlines use its narrow width (70%) at weight 800 with tight leading; running text uses the normal width.
- Heebo Variable for Hebrew, bold.
- No small uppercase labels above headings. A section is named once, in the left column, as a real heading.

## Layout

- Home opens with his cut-out portrait standing on a green panel that runs to the right edge of the page, with a black nameplate overlapping it. The copy names the three strands of his work, justice first. On a phone the photograph comes first.
- Sections start with a 3px black rule, the section name on the left and the content beside it.
- Lists of projects and press are ruled rows, not cards.
- Square corners throughout. The only shadow is under the prayerbook page, because it is a picture of a sheet of paper.

## Motion

One moment: the portrait rises in and the nameplate slides on. Both are off under reduced motion.

## Photographs

The site depends on photographs of him. Today there are two portraits; pictures of him leading, teaching and singing should replace or join it as they arrive.
