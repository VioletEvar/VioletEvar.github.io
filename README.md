# Yitian Liu — Personal Academic Homepage

A clean, minimalist, bilingual (**English / 中文**) static academic homepage built with zero external build dependencies—ready to open locally or deploy directly to GitHub Pages.

## Files

- `index.html` — Semantic page structure & navigation
- `styles.css` — Editorial light/dark theme, typography, responsive & print styles
- `data.js` — All bilingual profile info, updates, research focus, 6 publications, BibTeX & education
- `diagrams.js` — Bespoke theme-adaptive SVG schematics for each paper & hero emblem
- `app.js` — EN/ZH switcher, light/dark toggle, topic filtering, expandable highlights, and BibTeX modal

## Quick Customization

Open `data.js` and edit `SITE_DATA.profile`:

- **Chinese name**: Update `profile.name.zh` (e.g. `"刘XX · Yitian Liu"`)
- **Portrait photo**: Add `avatar.jpg` in this directory and set `profile.avatar: "./avatar.jpg"`
- **Email / Personal GitHub**: Set `profile.email` and `profile.github` (they automatically appear as buttons in the hero bar)
- **Add new publications**: Append an entry to `SITE_DATA.publications`

## Local Preview & Deployment

- **Local preview**:
  ```bash
  python3 -m http.server 8000
  ```
  Then open `http://localhost:8000` (supports `?lang=zh` and `?lang=en`).
- **GitHub Pages**: Push all files to your `<username>.github.io` repository (or enable Pages on the `main` branch root).
