# Strong Workout Analytics Dashboard

A minimal, distraction-free static web dashboard for visualizing Strong CSV exports — no backend, no build step, and hosted directly on GitHub Pages.

**Live dashboard:** https://cheezari.github.io/strong-dashboard/

## Features

- **Time range filter:** `1M`, `3M`, `6M`, `1Y`, `2Y`, and `All` (anchored to the latest workout date in your log)
- **KPI summary cards:** Workouts, Working Sets, Total Volume, Avg Duration, and **Gym Cost** (with an inline `£/mo` input saved in your browser to calculate total cost and cost per workout)
- **Consistency heatmap:** GitHub-style calendar with year switcher, active weeks, longest weekly streak, hover tooltips, and click-to-inspect workout details
- **Exercise progression explorer:** Searchable dropdown sorted by working sets *within the active time range*, with `Est. 1RM (Epley)`, `Top Weight`, `Volume`, and `Total Reps` toggles plus an all-time PR strip
- **Training block tracker:** Automatically groups workouts into blocks (e.g. `3xFB` → `Workout A / B / C`) and shows the last logged working sets and e1RM delta for every exercise
- **Muscle volume body map:** Front & Back anatomical SVG silhouettes color-coded by average weekly working sets, with hover tooltips and a muscle breakdown grid
- **Muscle group & trend charts:** Weekly sets per muscle bar chart, muscle distribution doughnut chart, monthly volume & working sets combo chart, and weekly frequency bar chart
- **Recent workouts & personal records:** Searchable, sortable tables with a full set-by-set workout detail modal (warm-up, failure, drop-set, and superset badges)
- **Dark & light themes:** Respects system preference with a manual toggle

## Files

- `index.html` — page structure (Chart.js + PapaParse via CDN)
- `styles.css` — minimal dark/light theme styling (responsive for desktop & mobile)
- `app.js` — Strong v5/v6 CSV parser, muscle-group mappings, block tracker, body map, charts, and modal
- `data.csv` — Strong workout export (auto-loaded on page open)

## Updating your data

- **Update the live site:** Replace `data.csv` in this repository with your latest Strong export (`Profile → Settings → Export Strong Data`) and commit. GitHub Pages automatically updates.
- **Try your own CSV locally:** Click **Load CSV** or drag and drop any Strong v5/v6 export onto the page. It is parsed entirely in your browser — nothing is uploaded.

## Preview locally

```bash
python3 -m http.server 8765 --directory .
```

Then open `http://localhost:8765` in your browser.
