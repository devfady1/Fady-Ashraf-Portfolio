# Fady Ashraf — portfolio

Personal site for Fady Ashraf, a full-stack developer in Assiut, Egypt who builds clinical
software: clinics platforms, hospital management, and the integration work that ties them to
devices, prescriptions and payments.

Arabic first, English second. The whole site is a static page with a language toggle, no build
step and no dependencies.

## The idea

The site is told in chapters rather than sections. The opening is a full-bleed poster: one graded
portrait, the name at display scale, twelve column rules across the frame, and a single violet
accent on near-black. Each chapter after it takes over the whole screen and hands off to the next.

Five projects are documented, in the order they are worth reading:

| # | Project | What it is |
|---|---------|------------|
| 01 | Balsam | clinics platform, Saudi Arabia |
| 02 | Salama | hospital management system, Libya |
| 03 | SOTRAH | safety vest with a 60 GHz radar, built with a team |
| 04 | SAKANK | housing and rental platform |
| 05 | LaBort | lab and diagnostics tooling |

## Running it

No tooling needed. Open `index.html`, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Structure

```
index.html          the whole page, all nine chapters
styles.css          one stylesheet: tokens, chapters, poster hero
app.js              language toggle, reveal-on-scroll, chapter rail, contact form
assets/             the portrait, graded into the hero panel
fonts/              Alexandria, IBM Plex Sans Arabic, Inter, Instrument Serif (self-hosted)
```

## Notes

- Arabic is the primary language (`lang="ar" dir="rtl"`); English is a toggle, not a separate page.
- Fonts are self-hosted so the page renders the same everywhere and needs no third-party request.
- The portrait in `assets/` belongs to Fady Ashraf and is not covered by the MIT licence below.

## Licence

The code is MIT (see `LICENSE`). The portrait, the project writing and the name are the author's own.

---

## بالعربي

موقع شخصي لفادي أشرف، مطوّر Full-Stack من أسيوط يبني أنظمة طبية.

الموقع عربي أولًا، والإنجليزي تبديل. صفحة ثابتة بالكامل، بدون build وبدون أي مكتبات خارجية.

للتشغيل: افتح `index.html` مباشرة، أو شغّل `python3 -m http.server 8000` من المجلد.
