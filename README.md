# srikarvardhan.me

Personal portfolio of Mangadoddi Srikar Vardhan, AI/ML engineer and researcher.

Data-driven multi-page site (HTML + CSS + vanilla JS, no build step), served via GitHub Pages on the custom domain [srikarvardhan.me](https://srikarvardhan.me).

## Pages
- `index.html` — home
- `projects.html` — shipped projects
- `research.html` — peer-reviewed publications
- `services.html` — freelance / work with me
- `about.html` — bio, experience, contact

## How it works
- **`data.js`** — single source of truth for every project and paper. Add an entry here and it shows up on the relevant page automatically. Set `featured: true` on a project to also surface it on the home page.
- **`app.js`** — renders the cards/publications from `data.js`, pulls **live GitHub star counts** and total stars via the public GitHub API (falls back to the baseline numbers in `data.js` when offline or rate-limited), animates the headline counters, and reveals sections on scroll.
- **`style.css`** — all styling and motion. Palette: warm paper, ink black, single garnet accent.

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
