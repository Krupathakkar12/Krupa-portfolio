# Krupa Thakkar — Portfolio

Editorial portfolio website for **Krupa Thakkar**, AI Engineer, Software Developer, and Full-Stack Developer (BCA — AI & ML, Sir Padampat Singhania University, Udaipur).

Built with **React 19**, **Framer Motion**, **Lucide React**, and **esbuild**.

## Sections

1. **Hero** — Full-viewport dark stage with infinite project filmstrip marquee, transparent studio portrait cutout, editorial serif typography, and quick CTA.
2. **Who I Am & Key Stats** — Scroll-scaled sky-blue centerpiece card flanked by 4 key metrics (`9.0/10` CGPA, `2.5+` yrs experience, `11+` projects, `Top 100` Microsoft Noida).
3. **About Me** — Scroll-driven arched clip-path reveal over icy-blue blueprint grid with circular portrait orb, bio, metadata row, and Resume PDF download.
4. **Selected Work 3D Carousel** — Interactive tilted browser-frame deck showcasing CLOZZY, Orions AI, Reality Prediction Engine, EduQuest, and Bhu-Drishti.
5. **Case Studies & Complete Archive** — Deep-dive spotlights (including a live interactive scenario heatmap matrix) plus a filterable archive of all **13** projects from Krupa's portfolio & zip bundle.
6. **Interactive Physics Skills Stack** — Gravity, collision, and drag-and-toss circular bubbles with sweeping sky-blue wave divider.
7. **Journey Radial Dial** — Rotating circular compass dial covering education, Tech Extensor experience, and hackathon wins (`2021`–`2026`).
8. **Achievements Ledger** — Animated counter and hairline-divided honors & certifications list.
9. **Contact & Footer** — One-click copy email, LinkedIn/GitHub/Resume PDF links, and direct email note composer.

## Local Build

```bash
npm install
npm run build
```

Or directly via Node:

```bash
node scripts/build.mjs
```

This outputs production bundles to `Asset/dist/app.js` and `Asset/dist/app.css`.

## Deploy to Vercel

- Framework Preset: `Other`
- Build Command: `npm run build`
- Output Directory: `.`
- `vercel.json` is pre-configured with download headers for `Asset/cv/Krupa_Thakkar_Resume.pdf` and optimal caching for `Asset/img/*` and `Asset/dist/*`.
