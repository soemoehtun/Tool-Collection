---
description: Workspace design and frontend engineering guidelines for SMT Tool Collection using installed PC agents and skills.
---

# SMT Tool Collection — Agent & Design Configuration

This workspace is configured to use the locally installed **Personal Agent & Skill Library** (`~/.gemini/config/plugins/personal-agent-library`).

## Installed Design Agents & Skills

- **UI/UX Design Subagent**: `ui-ux-designer` — Invoke for research-backed usability critiques, typography/hierarchy audits, Fitts's/Hick's Law checks, and WCAG 2.2 AA accessibility reviews.
- **React & Frontend Subagents**: `react-specialist`, `frontend-developer` — Invoke for React 19 state architecture, responsive layout troubleshooting, and component refactoring.
- **Design Intelligence Skill (`ui-ux-pro-max`)**: Registered in `.agents/skills.json`. Run design-system or domain queries via:
  ```bash
  python3 ~/.gemini/config/plugins/personal-agent-library/skills/ui-ux-pro-max/scripts/search.py "<query>" --design-system -p "SMT Tool Collection"
  ```
- **Frontend Engineering Skill (`senior-frontend`)**: Registered in `.agents/skills.json`. Enforce semantic HTML, URL-synced filter state, keyboard navigation, unhappy-path states, and real-browser verification (`scripts/check_ui.mjs`).

## Design & Architecture Contract

1. **Color & Aesthetic System**:
   - Frosted white main heading bar (`rgba(255, 255, 255, 0.94)` + `#FFFFFF` footer) over a cool engineering slate canvas (`#F4F6F9`) with `IBM Plex Sans` + `IBM Plex Mono` typography.
   - Semantic WCAG AA/AAA category palettes: Map (`#164E8F`), Data (`#126348`), Window (`#4338CA`), and Calculators (`#9A3B08`).
   - Stock brand icon colors: `/favicon.svg` brand mark (`#102F50` + `#EDB641`), GitHub (`#181717`), Portfolio web globe (`#0284C7` + `#E0F2FE`), and LinkedIn (`#0A66C2` + `#FFFFFF`).
   - Fast micro-interactions (`150ms–230ms`) honoring `prefers-reduced-motion`.
2. **Unified Main Heading Navigation**:
   - Left: Stock brand mark + `SMT - Tool Collection` wordmark resetting active filters.
   - Right (Main Heading Controls): Search box FIRST (`🔍 Search tools…`), followed by a segmented category control (`All tools`, `Map`, `Data`, `Window`, `Calculators`) with semantic color dots and toggle-to-reset behavior.
   - Tablet & Mobile: Clean multi-row responsive stacking matching DOM/Tab order, `44px` touch targets, `16px` mobile search input font size, and zero horizontal overflow down to `320px`.
3. **Flush Table-Box Category Groups (`smt-tool-collection.vercel.app` style)**:
   - Each category renders in a compact 4-column side-by-side (`align-items: start`) card box (`padding: 0; overflow: hidden; border-radius: 8px`) with a full-bleed colored header strip (`Map Tools`, `Data Tools`, `Window Tools`, `Calculator Tools` — all >= 7.1:1 WCAG AAA with `#FFFFFF` title text), flush edge-to-edge divided tool rows, left hover accent bar, and inline search term `<mark>` highlighting.
4. **Data, Accessibility & State**:
   - Preserve all 10 external tool URLs (`src/data/tools.js`) and 3 author profile links in `Footer.jsx`.
   - Sync active search query (`?q=`) and category filter (`?category=`, supporting legacy `excel` -> `data` and `kpi` -> `window` aliases) with the URL, support `/` shortcut and `Escape` clear/blur, maintain `>= 3:1` non-text UI boundary contrast (WCAG SC 1.4.11) and `scroll-margin-top` (SC 2.4.11), and provide cross-category empty-state recovery.
