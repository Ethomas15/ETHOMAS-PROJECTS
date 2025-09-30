# Copilot Instructions for ETHOMAS&SONS-Project

## Project Overview
This is a static website project for Ethomas & Sons, a digital brand. The codebase is organized by page, with each HTML file paired with its own CSS and (optionally) JS file. There are also shared image assets and a subfolder for a portfolio site.

## Key Structure
- Main site files: `builder.html`, `nav.html`, `project.html`, `site.html` (with corresponding `.styles.css` and optional `.js`)
- Images: `images/` (all site graphics)
- Portfolio: `MY_PORTFOLIO/` (personal/portfolio site, similar structure)

## Patterns & Conventions
- Each HTML file links to its own CSS file (e.g., `project.html` → `project.styles.css`).
- Images are referenced with relative paths (e.g., `images/E&S-Logo3.png`).
- Navigation is repeated across pages, sometimes as a separate `nav.html`.
- Minimal JavaScript; most interactivity is handled via HTML/CSS.
- Use semantic HTML5 structure (e.g., `<nav>`, `<section>`, `<footer>`).
- Consistent class naming: kebab-case, descriptive (e.g., `nav-control`, `logo-img`).

## Developer Workflow
- No build tools or frameworks; edit HTML/CSS/JS directly.
- No package manager or external dependencies.
- No automated tests or build scripts.
- Preview by opening HTML files in a browser.

## Project-Specific Guidance
- When adding new pages, follow the pattern: create `page.html`, `page.styles.css`, and (if needed) `page.js`.
- Keep navigation and footer consistent across all pages.
- Place all images in the `images/` directory and use relative paths.
- For portfolio updates, mirror the main site structure in `MY_PORTFOLIO/`.
- Avoid introducing frameworks or build steps unless explicitly requested.

## Examples
- To add a new service page: create `service.html`, `service.styles.css`, update navigation in all HTML files.
- To update branding: replace images in `images/`, update `<img>` tags as needed.

## Key Files
- `project.html`, `project.styles.css`, `project.js`: Main project page and styles/scripts.
- `images/`: All site images.
- `MY_PORTFOLIO/`: Portfolio subsite.

---
For any new automation, keep the workflow simple and static unless the user requests otherwise.
