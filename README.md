# James Fartro's website

A personal site: a home page and a projects page, set in a quiet desert landscape:
pale-gold haze by day, night on the sand when the visitor's system is in dark mode.
Plain HTML, CSS and JavaScript, with no build step.

- `index.html`: home page
- `projects/index.html`: projects page
- `404.html`: page-not-found page
- `style.css`: styles for every page, including the light and dark palettes, the grain, the heat haze and the drifting sand
- `script.js`: the footer year and the résumé request button
- `fonts/`: Cinzel (headings) and IBM Plex Sans (body), self-hosted, each with its OFL license
- `publish.ps1`: optional deploy to Cloudflare Pages

The horizon in each page's hero is an inline SVG coloured from `style.css`. All motion is CSS and stops under `prefers-reduced-motion`.

Hosted with GitHub Pages from the `main` branch at https://jamesfartro.com.
