<div align="center">

<img src="public/autogrow-main-logo.png" width="320" alt="Autogrow Media Company logo" />

# Autogrow Media Company

**Your Content Partner**

*We do everything you would ever need to grow your brand online.*

</div>

---

Autogrow Media Company helps founders and growing brands plan, create, and manage social video and landing pages. This repository contains the active website build with live hero Vimeo showcase reels, a WebGL liquid-glass preloader, Cal.com booking, and labelled slots for upcoming portfolio, proof, and team assets.

> Portfolio slots (`01–04`), the introduction VSL video, client feedback/metrics, and team portraits still use placeholder slots until final approved assets are added.

## What's Built

- **Liquid-Glass Preloader (`PageLoader` + `LiquidGlassLogo`)**: Full-viewport light-theme preloader over a subtle uniform `/hero-texture.png` tint, rendering a WebGL sphere-to-horizontal-tile glass entrance (`tileHeightRatio={0.38}`) around the AutoGrow logo. Holds for ~2 seconds while initial hero embeds buffer, then transitions out with a synchronized blurred fade-out / page fade-in.
- **Hero Vimeo Marquee (`HeroVideoMarquee`)**: Continuous `requestAnimationFrame` horizontal marquee featuring 14 muted, looping Vimeo embeds (`9:16` portrait and `16:9` landscape) with Vimeo website controls hidden (`background=1`, `controls=0`), per-card playback readiness fade-in, pause on hover/focus, manual pause toggle, pointer drag/wheel scrubbing, and a static scrollable fallback under `prefers-reduced-motion: reduce`.
- **Minimal Expanded Audio Player**: Clicking any marquee video opens a minimal aspect-matched modal (`9:16` or `16:9`) that plays with audio via the Vimeo Player API (`player.js`), offering click-to-pause, a minimal Play/Pause + Mute/Unmute pill, and `Escape` / backdrop dismissal.
- **Typography & Themes**: `Geist` paired with `Libre Baskerville` italic in the hero (`Your Content Partner` + subtitle), light-mode default over `/hero-texture.png` with tight contrast shadows, and a dark-mode toggle in the floating `CardNav` header.
- **Editorial Sections & Booking**: Filterable portfolio slot grid (`01 to 04`), interactive challenge-led VSL chooser, full-width horizontal `PixelCard` service rows (`Video editing`, `Content partner`, `Landing pages`), Cal.com 15-minute Google Meet pop-up embed, `ProfileCard` team grid, and a layered Northeast India mountain footer.

## Run Locally

```bash
npm install
npm run dev
```

Vite prints a local URL, usually `http://localhost:5173`.

## Build & Preview

```bash
npm run build
npm run preview
```

## Remaining Content Slots

- Hero Vimeo showcase entries live in `heroVideos` inside `src/main.jsx`.
- Portfolio slots (`01 to 04`), VSL introduction video, client proof/quotes/logos, team names/portraits (`Person 1–4`), and footer social links in `src/main.jsx` are ready to be swapped for final approved assets.
- Launch checklist and positioning notes live in [PRD.md](PRD.md).

## Stack

- **Core:** React, Vite, CSS (`DM Mono`, `Geist`, `Libre Baskerville` via Google Fonts)
- **Media & Motion:** Vimeo Player API (`player.js`), ReactDrops `LiquidGlassLogo` (WebGL2)
- **UI & Booking:** `@calcom/embed-react`, `@hugeicons/react`, React Bits (`CardNav`, `PixelCard`, `ProfileCard`, `DitherButton`)

## Before Launch

- [ ] Replace portfolio slots (`01 to 04`) with approved project links and thumbnails.
- [ ] Add the unlisted introduction video to the VSL section.
- [ ] Replace/remove client quote, metric, logo strip, and team placeholders (`Person 1–4`).
- [ ] Wire footer social links and contact email.
- [ ] Confirm both Cal.com booking buttons open the intended Google Meet flow on desktop and mobile.
- [ ] Add privacy/terms links if required.
