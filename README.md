# Zhizheng Wang · Portfolio

Live site: https://zhizheng28.github.io/web/

Personal portfolio for Zhizheng Wang, AI/ML Engineer and M.S. Data Science student at the University of Michigan.

Plain HTML, CSS and JavaScript with no build step. Pushing to `main` deploys to GitHub Pages through `.github/workflows/static.yml`.

## Updating content
- **Text:** everything lives in `index.html`, one block per section.
- **Photos:** web-sized JPGs (about 1000px) live in `assets/images/`, and logos in `assets/logos/`. Full-size originals stay in `assets/originals/`, which git ignores.
- **Resume:** replace `assets/Resume.pdf`.
- **Preview locally:** run `python3 -m http.server` and open http://localhost:8000.
