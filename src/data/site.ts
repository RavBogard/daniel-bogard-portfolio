// Site-wide facts. Edit here; every page reads from this file.

export const SITE = {
  name: "Rabbi Daniel Bogard",
  title: "Rabbi Daniel Bogard",
  role: "Rabbi at Central Reform Congregation, St. Louis",
  description:
    "Rabbi Daniel Bogard of Central Reform Congregation in St. Louis. Activist for trans kids and their families in Missouri, and for abortion rights, public education and anti-racism. Musician, prayerbook editor, and builder of tools for Jewish communities.",
  // Set an address here and a contact link appears on the Press page and in the footer.
  email: "",
  crc: "https://www.centralreform.org",
};

export const SOCIAL = [
  { name: "Instagram", url: "https://www.instagram.com/ravbogard" },
  { name: "TikTok", url: "https://www.tiktok.com/@ravbogard" },
  { name: "X", url: "https://x.com/ravbogard" },
  { name: "GitHub", url: "https://github.com/RavBogard" },
];

export const NAV = [
  { href: "/rabbi", label: "Rabbi" },
  { href: "/justice", label: "Justice" },
  { href: "/work", label: "Work" },
  { href: "/ai", label: "AI & the rabbinate" },
  { href: "/press", label: "Press & speaking" },
];

// The order here is the order areas appear on the Work page.
export const AREAS = [
  { id: "prayer", name: "Prayer", he: "תפילה", blurb: "Prayerbooks for the congregation, and a phone reader that matches the printed page numbers." },
  { id: "torah", name: "Torah", he: "תורה", blurb: "Tools for the weekly Torah reading: for students learning to chant it, and for the Shabbat morning study table." },
  { id: "music", name: "Music & worship", he: "שירה", blurb: "What the band reads from, what the livestream shows, and the Week of Music." },
  { id: "care", name: "Care", he: "חסד", blurb: "Who is sick or grieving, and who needs a call today." },
  { id: "teaching", name: "Teaching", he: "לימוד", blurb: "A course, and a website that keeps every class." },
  { id: "civic", name: "Civic", he: "אזרחות", blurb: "Elections and legislatures in Missouri and Israel, with sources." },
] as const;

// `title` is a short description of the piece, shown as plain text (not a quoted headline).
export type Press = { year: string; outlet: string; title: string; url: string; topic: "ai" | "justice" | "tech" | "community" };

// Newest first. Every entry needs a working link.
export const PRESS: Press[] = [
  { year: "2026", outlet: "St. Louis Jewish Light", title: "Understanding Israel's complicated election", url: "https://stljewishlight.org/world-news/understanding-israel-complicated-election", topic: "tech" },
  { year: "2026", outlet: "St. Louis Jewish Light", title: "IHRA legislation won't make Missouri Jews safer (op-ed, co-signed)", url: "https://stljewishlight.org/opinion/ihra-legislation-wont-make-missouri-jews-safer", topic: "justice" },
  { year: "2025", outlet: "eJewishPhilanthropy", title: "New Torah tech tool shows which parts of the Bible are the hottest", url: "https://ejewishphilanthropy.com/new-torah-tech-tool-shows-which-parts-of-the-bible-are-the-hottest", topic: "tech" },
  { year: "2025", outlet: "St. Louis Jewish Light", title: "What Jews have argued about for 2,000 years, now you can see it", url: "https://stljewishlight.org/news/news-local/jewish-torah-commentary", topic: "tech" },
  { year: "2025", outlet: "NPR", title: "Clergy, sermons and AI", url: "https://www.npr.org/2025/07/19/nx-s1-5468637-e1", topic: "ai" },
  { year: "2024", outlet: "KBIA", title: "Rabbi Daniel Bogard's son motivates him to testify: “Missouri is my home”", url: "https://www.kbia.org/missouri-news/2024-04-05/rabbi-daniel-bogards-son-motivates-him-to-testify-missouri-is-my-home", topic: "justice" },
  { year: "2024", outlet: "Georgetown Law Journal", title: "The Free Exercise Clause in Transition, an article about Rabbi Bogard", url: "https://www.law.georgetown.edu/georgetown-law-journal/in-print/volume-112/volume-112-issue-3-march-2024/the-free-exercise-clause-in-transition-examining-religious-challenges-to-state-bans-on-gender-affirming-care/", topic: "justice" },
  { year: "2024", outlet: "Boston University Law Review", title: "The Free Exercise Right to Life (co-author), on abortion as religious liberty", url: "https://www.bu.edu/bulawreview/files/2024/05/CARILLO.pdf", topic: "justice" },
  { year: "2023", outlet: "Keshet", title: "Landres Courage for Dignity Award, with Rabbi Karen Kriger Bogard", url: "https://www.keshetonline.org/previous-outstanding-honorees", topic: "justice" },
  { year: "2023", outlet: "Slate", title: "A rabbi's testimony against Missouri's anti-trans legislation", url: "https://slate.com/news-and-politics/2023/06/missouri-anti-trans-legislation-judaism-testimony.html", topic: "justice" },
  { year: "2023", outlet: "The Washington Post", title: "Missouri's transgender bills and the families they target", url: "https://www.washingtonpost.com/health/2023/02/28/missouri-transgender-bills/", topic: "justice" },
  { year: "2023", outlet: "MSNBC", title: "On trans rights in Missouri (video)", url: "https://www.youtube.com/watch?v=43dvBUnNsoM", topic: "justice" },
  { year: "2023", outlet: "St. Louis Post-Dispatch", title: "Aisha Sultan column", url: "https://www.stltoday.com/news/local/column/aisha-sultan/article_c5a2ad98-213c-4dae-94c4-630faabdd124.html", topic: "justice" },
  { year: "2023", outlet: "Kveller", title: "This Missouri rabbi won't stop fighting for his trans child", url: "https://www.kveller.com/this-missouri-rabbi-wont-stop-fighting-for-his-trans-child/", topic: "justice" },
];
