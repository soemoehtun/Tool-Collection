# SMT - Tool Collection

A compact, responsive React directory inspired by Calculator.net, with original SMT branding. Includes 10 tools with destination URLs sourced from `Tool_Collection_sitemap_optimized.html`.

## Run locally

Requires Node.js 20.19+ or 22.12+.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production

```sh
npm run build
npm run preview
```

Deploy the generated `dist/` directory to a static host. No environment variables or backend are required.

## Editing the collection

Update `src/data/tools.js` to change tools, categories, destination URLs, or search keywords. Search results and category filters are derived from this data. Components are in `src/components/`; all styles are in `src/styles.css`.

Search matches names, categories, and keywords without case sensitivity. Category filters work together with the search field; the brand link resets both. External tools open in a new tab; The KPI tool links to its Windows release on GitHub. The landing page does not recreate individual tools.

The layout uses four columns on desktop, two on tablet, and one on mobile. Keyboard focus, a skip link, live search result announcements, and reduced-motion support are included. Google Fonts are optional; system fonts provide a fallback.

## Hosting on Vercel

Use the Vite framework preset, `npm run build` as the build command, and `dist` as the output directory. The site now requires a build step; the root HTML is the React entry point. No environment variables are needed.

The footer links to [GitHub](https://github.com/soemoehtun) and [Portfolio](https://soemoetun.vercel.app/).
