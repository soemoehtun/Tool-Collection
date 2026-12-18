# SMT Tool Collection

A minimalist, responsive directory of 10 mapping, data, Windows, and calculator tools. This folder contains the latest local design, including changes that have not been pushed to GitHub.

## Start locally

Requires Node.js 20.19+ or 22.12+ and npm.

1. Open Terminal in this folder.
2. Install the project dependencies:

   npm ci

3. Start the website:

   npm run dev -- --port 5174

4. Open the local URL shown in Terminal. If port 5174 is already in use, Vite will use another port.

## Build for hosting

Run `npm run build`. The generated `dist/` folder can be deployed to static hosting. Run `npm run preview` to inspect that build locally.

## Files

- `src/data/tools.js`: tool names, categories, URLs, and search keywords.
- `src/App.jsx`: search and category filtering.
- `src/components/`: header, search, directory, footer, and icons.
- `src/styles.css`: responsive layouts, colors, hover and focus states.
- `public/terrain.svg`: the radio tower and landscape illustration below the directory.
- `public/icons/`: app icon, favicon, and Apple touch icon.
- `public/manifest.webmanifest`: app metadata and icon configuration.
- `index.html`: HTML entry point and font loading.
- `package.json`, `package-lock.json`: scripts and pinned dependency versions.
- `vite.config.js`: Vite build configuration.

## Current design

The header pairs the brand mark with search and five category filters. An underline shows the active filter. Select it again to return to all categories. Tool rows show their outbound arrow on hover or keyboard focus.

The page starts in your device's light or dark appearance. Use the moon or sun in the header to switch themes. The browser remembers your choice locally. The landscape follows the selected theme.

The directory opens with four compact category tables. Tablets place the three smaller groups beside Map Tools. Phones stack the groups in reading order. **Grouped** and **List** switch between category tables and an alphabetical list, keeping the same search and category. List view adds `?view=list` to the URL.

Search matches all words in any order across tool names, categories, and keywords. For example, `CSV split` finds Combine & Split File. Search and category filters sync with the URL (`?q=` and `?category=`) so filtered views can be bookmarked or shared. Press `/` to focus search and `Escape` to clear or blur it. If a category has no results, you can see matches in other categories or reset the filters.

Workspace agent and design skill configuration lives in `AGENTS.md` and `.agents/skills.json` (wired to the installed `ui-ux-designer` agent and `ui-ux-pro-max` / `senior-frontend` skills).

The manifest and icons are prepared for a PWA. Offline caching and a service worker are not implemented.

No backend or environment variables are required. Dependencies, generated builds, Git history, and optional AI development-agent files are deliberately excluded from this copy.

## Links

Repository: https://github.com/soemoehtun/Tool-Collection
GitHub: https://github.com/soemoehtun
Portfolio: https://soemoetun.vercel.app/
LinkedIn: https://www.linkedin.com/in/soe-moe-tun-04346b186/
