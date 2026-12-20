---
title: Shirei Tfilah
area: prayer
tagline: The sung prayerbooks of Central Reform Congregation, published so any community can make its own.
status: In print and in the pews
year: "2026"
url: https://ravbogard.github.io/shirei-tfilah/
urlLabel: Read the books
repo: https://github.com/RavBogard/shirei-tfilah
featured: true
order: 1
image: ../../assets/siddur-31.jpg
imageAlt: A page of Shirei Shabbat showing the Sh'ma in large pointed Hebrew, with transliteration, translation, footnotes and a wayfinding margin.
imageCaption: The Sh'ma, from Shirei Shabbat.
facts:
  - k: Volumes
    v: Friday night (75 pp), Shabbat morning (151 pp), Rosh Hashanah machzor (202 pp)
  - k: Made with
    v: Typst, with the whole toolchain kept in the repository
  - k: License
    v: CC BY-NC-SA 4.0
---

*Shirei Tfilah* means "songs of prayer," and it is the family of prayerbooks we use at Central Reform Congregation. Every line of Hebrew is fully pointed, with all its vowels, and sits beside a transliteration you can sing from. The English translations are new. The footnotes teach as you go, and on the outside edge of each page a margin tells a latecomer where we are in the service.

There are three volumes, for Friday night, Shabbat morning and Rosh Hashanah (that one is the machzor, the High Holy Day prayerbook). They share one template, down to the palette and the margin, so a congregation that learns to read one can read them all. Adding a fourth book is one entry in a file.

The books are built by a program, and the build is strict. Before a PDF is released, automated checks look for text that overflows its box, ink outside the trim, missing fonts, and any page that has changed since the last approved printing.

I published it so other communities can fork it. The repository has a guide in which Claude interviews a congregation about its customs before changing a word. Texts licensed only to CRC are kept out of the public edition.
