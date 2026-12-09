# Antony Martin — Portfolio

Personal portfolio website: experience, skills, project case studies and photography.
Plain HTML/CSS/JavaScript — no build step — hosted on GitHub Pages.

## Structure

| Path | What it is |
| --- | --- |
| `index.html` | Main one-page portfolio |
| `project.html` | Case-study page, rendered from `?slug=` |
| `assets/js/projects.js` | **All project content** — edit this to add or change projects |
| `assets/js/main.js` | Home page behaviour (project grid, gallery, animations) |
| `assets/js/project.js` | Case-study page renderer |
| `assets/js/common.js` | Shared nav / reveal helpers |
| `assets/css/style.css` | All styles |
| `assets/img/gallery/` | Photos (full size) and `thumbs/` |

## Adding a project

Add an object to `PROJECTS` in `assets/js/projects.js` with a unique `slug`.
`order` controls its position; `featured: true` makes it a large card.
Fields left empty (`null` or `[]`) are simply not shown on the case-study page.

## Adding a photo

Put a ~1600px JPEG in `assets/img/gallery/` and a ~640px copy in `assets/img/gallery/thumbs/`
with the same file name, then add it to the `PHOTOS` list in `assets/js/main.js`.

## Previewing locally

```powershell
python -m http.server 8000
```
Then open http://localhost:8000 (the site uses JavaScript modules, so opening the file directly won't work).

## Publishing changes

```powershell
git add .
git commit -m "Describe your change"
git push
```
GitHub Pages redeploys automatically in about a minute.
