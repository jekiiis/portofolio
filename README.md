# Muhammad Fadhillah Muzaqi — Portfolio

A single-page personal developer portfolio built with semantic HTML5, hand-written CSS, and vanilla JavaScript. No frameworks, no build step, no external dependencies.

## Sections

- **Home** — intro, role, and quick links to the CV and contact
- **About** — short profile and "at a glance" details
- **Skills** — languages, web development, databases, tools, and networking
- **Experience** — internships and organizational roles
- **Projects** — featured work with responsibilities, features, and tech stack
- **Education** — degree, campus, and areas of study
- **Contact** — email, GitHub, LinkedIn, and location

## Run locally

The site works by opening `index.html` directly, but a local server is recommended so relative paths and the CV download behave exactly like production.

```bash
# Python 3
python -m http.server 8123

# or Node.js
npx serve .
```

Then open <http://localhost:8123/>.

## Project structure

```text
website-pribadi/
├── index.html          # All page content and metadata
├── css/
│   └── style.css       # Theme, layout, responsive rules, animations
├── js/
│   └── script.js       # Mobile nav, scroll spy, reveal animations
├── assets/
│   ├── cv.pdf          # Downloaded by the "Download CV" button
│   ├── favicon.svg     # Site icon
│   └── images/         # profile.jpg (hero portrait) and other images
└── README.md
```

## Editing content

- **Text, links, and sections:** edit `index.html`. Each section has a stable `id` (`#home`, `#about`, `#skills`, `#experience`, `#projects`, `#education`, `#contact`) used by the navbar.
- **Colors, typography, spacing, breakpoints:** edit the custom properties and rules in `css/style.css`. The palette lives at the top of the file under `:root`.
- **Navigation behavior, scroll spy, animations:** edit `js/script.js`.
- **Project links:** the project cards intentionally have no repository or demo links, because those URLs were not provided. To add one, wrap the card title in an `<a>` or add an `<a>` inside `.project-body`, then use the real URL. Do not add placeholder links.

Keep new content inside the existing classes (`.section`, `.section-head`, `.project-card`, etc.) so the layout and responsive rules continue to apply. When adding a section, also add a matching `<li>` in `.site-nav-list` with the same number used by its `.kicker`.

## Replacing the CV

1. Put the new PDF at `assets/cv.pdf`, overwriting the current file (keep the filename), **or** use a new filename and update the `href` on the "Download CV" link in `index.html`.
2. Keep the `download="Muhammad-Fadhillah-Muzaqi-CV.pdf"` attribute so the file downloads with a clean name instead of opening in the browser.
3. If you change the filename, update the `href` on every "Download CV" link.

Avoid linking to cloud drives; keep the PDF inside the repository so the download always works.

## Deploying to GitHub Pages

1. Create a repository on GitHub and push this folder as the repository root:

   ```bash
   git init
   git add .
   git commit -m "Build personal portfolio"
   git branch -M main
   git remote add origin https://github.com/<username>/<repo>.git
   git push -u origin main
   ```

2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**.
4. Select the `main` branch and the `/ (root)` folder, then save.
5. Wait for the deployment to finish and open `https://<username>.github.io/<repo>/`.

All paths are relative (`css/style.css`, `assets/cv.pdf`), so the site works from a repository subpath without configuration. If you use a custom domain, add a `CNAME` file at the project root containing the domain.

## Notes

- The design is dark-only by intent, uses system font stacks, and respects `prefers-reduced-motion`.
- The mobile menu is keyboard accessible: it closes with `Escape` and returns focus to the toggle.
- Tested with Playwright at widths from 320 px to 1920 px, plus an axe-core accessibility audit with zero violations.
