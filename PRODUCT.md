# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Four audiences, all confirmed by Daniel (2026-12-20), none ranked above the others:

- **Clergy and Jewish professionals** who might adopt his tools, fork the prayerbooks, or invite him to teach their staff about AI.
- **Journalists and bookers** (conferences, scholar-in-residence weekends, podcasts) who need a bio, topics, photos, press and a way to reach him.
- **Congregants and the general public** who want to know who their rabbi is: what he teaches, sings and cares about.
- **Technologists and funders** evaluating the work itself.

Most arrive from a link (an article, a social profile, a colleague's email) and spend a minute or two deciding whether he is who they were told he is.

## Product Purpose

danielbogard.com is the one place that shows the whole of Rabbi Daniel Bogard's work accurately and currently. The site it replaces showed two projects and press from 2023–24.

Success: a visitor from any of the four audiences finds their part of the story within seconds, sees that it is current, and has a next step (read a book, try a demo, open a project, get in touch).

## Positioning

Taking care of people and working for a better world. Advocacy and social justice lead; music and prayer, and the things he builds, follow as the same work in other forms. (Daniel, 2026-12-20: "A rabbi who builds" is not the centre of who he is.)

A neighboring site could not copy this truthfully: the tools are in weekly use at a real congregation, and the same person leads the service, edits the prayerbook and wrote the software.

## Operating Context

- Pages: Home, Rabbi, Work (index plus one page per project), AI & the rabbinate, Justice, Press & speaking.
- Projects are grouped into six areas: Prayer, Torah, Music & worship, Care, Teaching, Civic.
- Hosted on Vercel from the `master` branch of `RavBogard/daniel-bogard-portfolio`, at danielbogard.com.
- Read mostly on phones, from links.

## Capabilities and Constraints

- Static site built with Astro. One markdown file per project in `src/content/projects/`; press, social links and contact in `src/data/site.ts`.
- **Advocacy is present but does not lead.** The Justice page sits below the rabbinate and current work. Family is mentioned only as Daniel has said publicly.
- **Honest status.** Each project states where it really stands (in use, pilot, public beta, not yet reviewed).
- **No real congregant, student or musician data** in any image.
- **Do not name or describe:** MavenAI, the trip apps, Brothers Lazaroff. May be named: the PROMO Missouri dashboard and the Missouri election forecast.
- Camp Indigo Point: he is a **co-founder**.
- Every press entry links to the piece.
- Undecided: a public contact address (none is published yet); the exact speaking topics.

## Brand Commitments

- Name on the site: Rabbi Daniel Bogard. Handle: @ravbogard.
- Voice: first person, plain, warm, direct. No hype words.
- Hebrew appears as Hebrew, set properly, never as decoration it can't back up.
- His sibling projects each have their own identity (Shirei Tfilah, The Story of Us, IsraeliElection.org, Week of Music). This site is the person, not any one of them.
- Daniel's verdict on the first rebuild (2026-12-20): good in many ways, but the aesthetic was "too generically Claude" (cream paper, navy ink, gold rule, Fraunces and Newsreader). That look is retired.

## Evidence on Hand

- Portrait: `src/assets/daniel-portrait.jpg` (his own courtesy photo). Cutout headshot: `public/press/rabbi-daniel-bogard-cutout.png`.
- A real page of Shirei Shabbat rendered from the public edition: `src/assets/siddur-31.jpg`. More pages can be rendered from the public repo.
- Screenshots: `src/assets/chevruta.png`, `src/assets/torah-heatmap.png`. Design mockup: `src/assets/haftarah-reading.png`.
- Fourteen written project pages and a press list (2023–2026) in the repo.
- Absent, do not fabricate: photos of him leading services or teaching; recordings; testimonials; audience numbers.

## Product Principles

1. The rabbinate leads. Software is how he serves, not who he is.
2. Show the thing. A real prayerbook page says more than a paragraph about it.
3. Say plainly where each project stands.
4. Current beats complete. The site should always look like it was updated this month.
5. Every audience gets a door on the first screen.

## Accessibility & Inclusion

Readable by older congregants on a phone. Text contrast at least 4.5:1, keyboard focus visible, Hebrew marked with `lang` and direction, motion respects reduced-motion settings.

## Design direction

- After ten seconds a visitor should remember the person.
- The site is wrong if it feels too precious or too tech.
- His face stays in the first screen.
- Current direction: cobalt ground, large Hebrew letterforms, short factual copy. He is an activist for trans kids, abortion rights, public education and anti-racism, and a musician. See DESIGN.md.
