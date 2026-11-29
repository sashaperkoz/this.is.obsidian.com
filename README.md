# this.is.obsidian.com

The Obsidian site: a static, single-page build on the Obsidian design system. No build step.

- `index.html` is the page: Hero, Past chapters, About, Founder, footer.
- `site.css` holds page-level glue (footer, band spacing). Use tokens only, never hex values.
- `obsidian/` is the design system runtime, copied as-is: `tokens.css`, `fonts/`, `components/bundle.css` and `bundle.js`, and the logo and poster assets.
- `design-system/` is the reference: the brand rules (`README.md`), `tokens.json` and each component's README.

Photos go where the hatched `.ob-slot` placeholders are. Swap each slot for an `<img>` with real alt text.

## Deploy

`.github/workflows/pages.yml` publishes the site to GitHub Pages on every push. In the repo, go to Settings → Pages and set Source to **GitHub Actions** once.

Preview locally with `python3 -m http.server` and open http://localhost:8000.
