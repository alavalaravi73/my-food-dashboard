# Food Dashboard

A fast, static, mobile-first personal food dashboard built with **Astro 5** and **Tailwind CSS v4** (zero frontend framework runtime).

## Features
- **Recipes (`/`):** 34 recipes stored as Markdown files in `src/content/recipes/`, with meal-type color coding, 2-column mobile cards, fixed-benchmark 10-block macro bars (`35g` protein, `80g` carbs, `30g` fat), instant multi-word search, smart sorting, and auto-computed goal tags.
- **Foods to Avoid (`/foods`):** Zero-JS grocery and kitchen reference backed by `src/data/weight-loss-guide.json`.
- **Schedule & Cooking Tips (`/tables`):** Mobile-first 7-day lunch switcher (`Mon`–`Sun` + `All`) that auto-selects today, persists edits in `localStorage`, and includes a zero-JS collapsible **Tips** section backed by `src/data/cooking-tips.json`.

## Local Development

```bash
npm install
npm run dev
```

Build the static site into `dist/`:

```bash
npm run build
```

## Editing Content
- **Add a recipe:** Create a new `.md` file in `src/content/recipes/` matching the frontmatter fields (`name`, `category`, `serving`, `desc`, `kcal`, `protein`, `carbs`, `fat`, `order`).
- **Edit food guide lists:** Update `src/data/weight-loss-guide.json`.
- **Edit default 7-day lunch schedule or macro benchmarks:** Update `src/data/lunch-schedule.json`.
- **Edit cooking tips:** Update `src/data/cooking-tips.json`.

## Deployment (GitHub Pages)
Push to the `main` branch and enable **Settings → Pages → Build and deployment → Source: GitHub Actions**. The workflow in `.github/workflows/deploy.yml` automatically detects your repository name, configures Astro's `site` and `base` path, builds `dist/`, and publishes to GitHub Pages.
