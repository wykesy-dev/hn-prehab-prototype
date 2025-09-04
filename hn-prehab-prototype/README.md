# Head & Neck Prehabilitation — Trial Prototype

A single‑page React + TypeScript + Tailwind app that demonstrates the prehab plan view with real booking links and built‑in calendar holds (Google Calendar deeplinks + downloadable `.ics`).

## Quick start

```bash
# 1) Install deps
npm install

# 2) Run dev server
npm run dev

# 3) Open the URL printed by Vite (e.g., http://localhost:5173)
```

## Deploy (one‑click)

- **Vercel**: Import the folder as a new project — it auto‑detects Vite.
- **Netlify**: New site → Import from Git → Build command: `npm run build`, Publish dir: `dist`.

## Where to edit booking links

Open `src/App.tsx` and replace URLs like:
```tsx
<a href="https://your-booking-platform.com/physio" ...>Book physio</a>
```
with your real endpoints (Coviu/Calendly/HotDoc/etc.).

## Notes

- Minimal UI components live in `src/components/ui/*` (no external UI kit required).
- Tailwind is already configured. Tweak styles in `src/index.css` or the tiny UI components.
