# Paing Min Khant — Frontend Developer Portfolio

Static HTML, CSS and vanilla JavaScript. No build step; works on GitHub Pages.

## Project structure

```text
index.html
README.md
assets/
  css/style.css                   site styles
  js/config.js                    portfolio content and links
  js/main.js                      page rendering and contact form
  js/game.js                      racing game
  resume/Paing-Min-Khant-CV.pdf   downloadable CV
```

## Edit portfolio content

Update `assets/js/config.js` to change your name, profile, skills, projects, links,
experience, CV path, and public EmailJS settings. Keep private EmailJS keys out of
this static site.

Project cards are text-only and do not display project screenshots. Update each
project's `description`, `tech`, `highlights`, and repository or demo links in the
config file.

For a local profile photo, place it in `assets/images/` and set `photo` in the
config to its relative path.

## Run locally

Open `index.html` directly, or serve this folder with a static web server:

```powershell
python -m http.server 4173
```

Then open `http://127.0.0.1:4173/`.

## Publish with GitHub Pages

Upload the contents of this folder to the repository root. GitHub Pages serves
`index.html` as the home page; no second index file is required. Then choose
**Settings → Pages → Deploy from a branch → main / (root)**.
