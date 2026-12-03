# srikarvardhan.me

Personal portfolio of Mangadoddi Srikar Vardhan, AI/ML engineer and researcher.

Data-driven multi-page site (HTML + CSS + vanilla JS; `node build.js` prerenders the data blocks, and a GitHub Action does it automatically), served via GitHub Pages on the custom domain [srikarvardhan.me](https://srikarvardhan.me).

## Pages
- `index.html` — home
- `projects.html` — shipped projects
- `research.html` — peer-reviewed publications
- `services.html` — freelance / work with me
- `about.html` — bio, experience, contact

## How it works
- **`data.js`** — single source of truth for every project and paper. Add an entry here and it shows up on the relevant page automatically. Set `featured: true` on a project to also surface it on the home page.
- **`app.js`** — renders the cards/publications from `data.js`, pulls **live GitHub star counts** and total stars via the public GitHub API (falls back to the baseline numbers in `data.js` when offline or rate-limited), animates the headline counters, and reveals sections on scroll.
- **`style.css`** — the v4 design system ("compression"): Anybody variable font whose width axis animates, Source Serif 4 for text, cool paper / indigo / ultramarine with a saffron highlighter. Design rules are kept in the owner's DESIGN_BRIEF.md.
- **`img/`** — optimized photos (`-800`/`-1600` in JPG + WebP), the portrait, the OG share image, and the AACL-IJCNLP 2026 attendance certificate.
- **`vendor/`** — self-hosted GSAP 3.15.1 + ScrollTrigger, used only for the photo reveal on the home page (respects `prefers-reduced-motion`; photos stay visible if it fails to load).

### Adding a project
Append an object to the `projects` array in `data.js`:
```js
{ section: "shipped", title: "My App", repo: "my-repo-name",
  desc: "What it does.", tags: ["Tag1", "Tag2"], cta: "GitHub →" }
```
`section` is one of `shipped`, `models`, `llm`. If `repo` is set, its live star count is fetched automatically.

## Local preview
```
python -m http.server 5500
```
Then open http://localhost:5500
