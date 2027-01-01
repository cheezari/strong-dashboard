# Strong Workout Analytics Dashboard

A minimal, distraction-free static web dashboard for visualizing your Strong CSV exports — no backend, no build step, and private when hosted on Cloudflare Pages behind Cloudflare Access.

## Files

- `index.html` — page structure
- `styles.css` — minimal dark/light theme styling (responsive for desktop & mobile)
- `app.js` — CSV parser (Strong v5 & v6), training block tracker, muscle body map, charts, heatmap, gym cost KPI, and workout detail modal
- `data.csv` — your Strong workout export (auto-loaded on page open)

## Host Privately on Cloudflare Pages + Cloudflare Access (Free)

This keeps your `data.csv` in a **private** GitHub repo, syncs automatically across your Pixel 8 Pro and MacBook Air, and blocks everyone except your login.

1. Create a **private** GitHub repository (e.g. `strong-dashboard`) and push the contents of this `dashboard/` folder (`index.html`, `styles.css`, `app.js`, and `data.csv`).
2. Sign in to the [Cloudflare Dashboard](https://dash.cloudflare.com/) and go to **Workers & Pages → Create → Pages → Connect to Git**.
3. Select your private GitHub repo, leave the build command blank, set the output directory to `/`, and click **Save and Deploy**.
4. Once deployed, go to **Zero Trust → Access → Applications → Add an application → Self-hosted**:
   - Name it `Strong Dashboard` and enter your `*.pages.dev` domain.
   - Add an **Allow** policy with **Emails** set to your own email address (one-time PIN or Google login).
   - Save the application.
5. Open your `*.pages.dev` URL on your MacBook Air and Pixel 8 Pro, sign in once, and you're set — anytime you replace `data.csv` in your private GitHub repo, both devices update automatically.

## Updating your data

- **Synced across all devices:** Replace `data.csv` in your private GitHub repo with your latest Strong export (`Profile → Settings → Export Strong Data`) and commit.
- **Quick local preview in browser:** Click **Load CSV** or drag and drop a fresh Strong export anywhere onto the page.

## Preview locally

```bash
python3 -m http.server 8765 --directory .
```

Then open `http://localhost:8765` in your browser.
