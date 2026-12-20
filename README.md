# danielbogard.com

The personal site of Rabbi Daniel Bogard. Built with [Astro](https://astro.build); Vercel deploys every push to `master`.

## Changing things

| To change | Edit |
|---|---|
| A project, or add one | `src/content/projects/<name>.md` (copy any file; the front matter is explained in `src/content.config.ts`) |
| Press coverage, social links, contact address, navigation | `src/data/site.ts` |
| The home page, Rabbi, AI, Justice and Press pages | `src/pages/*.astro` |
| Colors and type | the variables at the top of `src/styles/global.css` |
| Photos for download on the Press page | `public/press/` |

A project appears on the Work page automatically. Set `featured: true` to put it on the home page, and `order` to place it.

Setting `email` in `src/data/site.ts` adds a contact link to the Press page and the footer.

## Running it

```bash
npm install
npm run dev      # preview at localhost:4321
npm run build    # builds into dist/
```

## Rules the content keeps

- Each project states where it really stands (in use, pilot, public beta).
- No real congregant, student or musician data in any image.
- Every press entry links to the piece.
- The prayerbook page image is rendered from the public edition of Shirei Tfilah.
