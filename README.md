> **Live:** https://eyeta-gallery.pages.dev  
> **Source:** https://github.com/joyeking/eyeta-gallery

# EYETA — Museum of Art in Addis Ababa

A full rebuild of the Framer design as a guided, scroll/drag 3D journey through a museum floor plan.

## Deploy

```bash
npm run build
npx wrangler pages deploy out --project-name eyeta-gallery --branch master
```

The site is a fully static export, so any static host works. Image files are served directly as WebP (`images.unoptimized`).

## Run

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

Node 18.18+ required. All imagery is supplied from the user's original high-resolution files;
`scripts/prepare-images.mjs` regenerates the 2048px WebP textures in `public/artworks` and
editorial images in `public/images` from `D:\Media\download\Work\ET art`.

## What is implemented

- Six themed rooms plus a long hall generated from a data-driven floor plan (`data/rooms.ts`) with doorways,
  wall geometry, a `CatmullRomCurve3` route and a clickable SVG minimap.
- One-camera motion model (`lib/store.ts`, `components/scene/CameraRig.tsx`): wheel, drag, arrow
  keys, room jumps and artwork inspection all write to a single `target` progress value that a
  single frame loop smooths toward.
- Artwork close-up: click a work → 5-second cubic ease-out glide → VIEW ARTWORK pill → Escape or
  click-away returns to the journey.
- Faked warm light pools instead of per-artwork real spotlights; dpr [1,2], fog, shared materials.
- GALLERY/LIST-style JOURNEY/INDEX toggle, aria-live walk hints, keyboard navigation,
  reduced-motion handling, WebGL fallback.
- `/about`, `/menu` (ARTIST / ART WORK / EXHIBITIONS tabs) and `/reservation` (validated booking
  form with persistent confirmation).

## Architecture notes

See `../AGENTS.md` for the complete build brief, the shutabug reference analysis and the GitHub
repo findings that informed the implementation. See `../Eyeta-Gallery-Analysis.md` for the research.

## Controls

- **W / A / S / D** — walk freely; **↑ / ↓** — forward/backward
- **Mouse drag** or **← / →** — turn left/right (no vertical look)
- **Wheel** — move forward/backward along your view direction
- A gentle guide draws you toward artworks and slows you at a 3.4 m viewing distance, but you can always override it
- Click artwork — look closer; **Escape** / click away — step back
- Minimap — jump to a room; **INDEX** — accessible list of all rooms and works
- Clicking any framed artwork opens a detail panel with the image, artist, room and collection information and a link to the artist page.
- Artist pages: /artists/mezgebu-tesema, /artists/zerihun-yetmgeta, /artists/julie-mehretu