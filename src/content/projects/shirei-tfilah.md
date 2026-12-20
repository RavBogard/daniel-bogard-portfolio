---
title: Shirei Tfilah
area: prayer
tagline: A congregation's sung prayerbooks, typeset from one codebase and open for any community to make its own.
status: In print and in the pews
year: "2026"
url: https://ravbogard.github.io/shirei-tfilah/
urlLabel: Read the books
repo: https://github.com/RavBogard/shirei-tfilah
featured: true
order: 1
image: ../../assets/siddur-31.jpg
imageAlt: A page of Shirei Shabbat showing the Sh'ma in large pointed Hebrew, with transliteration, translation, footnotes and a wayfinding margin.
imageCaption: The Sh'ma, from Shirei Shabbat. Every page of every volume is built from source by the same template.
facts:
  - k: Volumes
    v: Friday night (75 pp), Shabbat morning (151 pp), Rosh Hashanah machzor (202 pp)
  - k: Made with
    v: Typst, with the whole toolchain kept in the repository
  - k: License
    v: CC BY-NC-SA 4.0
---

*Shirei Tfilah*, "songs of prayer," is the prayerbook family of Central Reform Congregation. Every line of Hebrew is fully pointed and sits beside a transliteration you can sing from. The English translations are new. Footnotes teach as you go, and a margin system on the outside edge of each page tells a latecomer where the service is.

All three volumes share one template, one palette and one wayfinding system, so a congregation that learns to read one can read them all. Adding a fourth book is one entry in a file.

The books are built by a program, and the build is strict. Before a PDF is released, automated checks look for text that overflows its box, ink outside the trim, missing fonts and any page that has changed since the last approved printing.

It is published so that other communities can fork it. The repository includes a guide in which Claude interviews a congregation about its customs before changing a word. Texts licensed only to CRC are kept out of the public edition.
