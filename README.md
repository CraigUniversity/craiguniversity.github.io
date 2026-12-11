# Craig University (`craiguniversity.github.io`)

A zero-build, data-driven parody university website designed with an institutional two-column editorial layout.

## Local Preview & Deployment
- **Preview locally:** `python3 -m http.server 8000` and open `http://localhost:8000`.
- **Deploy:** Push to `craiguniversity.github.io` and enable GitHub Pages (no build step required).

## Making Future Edits Easily
- **All site content lives in `data.js` (`window.CRAIG`):** Edit navigation links, `"Information For"` items, homepage hero slides, news articles, 7-day calendar events, colleges/majors/sample courses, tuition figures, global campuses, traditions, and the faculty directory in one place.
- **Shared shell in `app.js`:** The left sidebar, top utility bar, live site search, mobile menu, and footer are rendered dynamically from `data.js` across every HTML page.
- **Images:** All images are original AI-generated assets stored in `assets/` and logged in `IMAGES.md`.

## Release checklist

- This is a zero-build GitHub Pages site; publish the repository root as-is.
- Run `python3 -m http.server 8000` and spot-check the home page, a news story, the campus map, admissions calculator, and Common App flow.
- `data.js` references six distinct news images (`assets/news-*.jpg`); their provenance and offline prompts are recorded in `IMAGES.md`.
- `404.html` provides a branded fallback for missing GitHub Pages routes.
- The Common App is intentionally local-only: it generates a fictional decision letter in the browser and does not submit or store data.
