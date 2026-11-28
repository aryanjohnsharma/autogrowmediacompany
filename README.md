<div align="center">

<img src="public/autogrow-draft-logo.png" width="112" alt="Autogrow draft logo" />

# Autogrow Media Company

**Edit the video. Build the page.**

Video editing · Landing pages · End-to-end content partnership

<br />

<img src="https://readme-typing-svg.demolab.com?font=Geist&weight=500&size=18&duration=3200&pause=900&color=B6F24A&center=true&vCenter=true&width=740&lines=Video+that+moves+people.;Pages+built+to+convert.;A+creative+partner%2C+end+to+end." alt="Video that moves people. Pages built to convert. A creative partner, end to end." />

<br />

![Dark editorial agency website preview placeholder](https://placehold.co/1200x560/11120f/b6f24a?text=AUTOGROW+MEDIA+COMPANY+%E2%80%94+WEBSITE+PREVIEW)

</div>

---

Autogrow edits social video, builds landing pages, and helps teams plan content. This repository contains the first website draft, with clear slots for approved work, client feedback, results, and team details.

> The logo, portfolio entries, client proof and team details currently include draft or placeholder material. Replace these with approved assets before launch. The enquiry form is a UI prototype and does not send data yet.

## The feel

- A dark-first charcoal interface with the green from the draft logo reserved for key actions.
- Geist for headings and body copy; DM Mono for production notes and metadata.
- Frame marks and aspect ratios around the showreel and portfolio slots.
- A light-mode switch, responsive CardNav, and a filterable work index.
- React Bits’ CardNav and static ProfileCard placeholders for the team.
- Team photos, portfolio videos, client proof, and outcomes remain labelled placeholders until approved assets are provided.
- A split directory footer closes with a bold, dimensional wordmark over the Double-Decker Living Root Bridge at Nongriat, Meghalaya.
- Reduced-motion support and no autoplaying video.

## Run locally

```bash
npm install
npm run dev
```

Vite prints a local URL, usually `http://localhost:5173`.

## Build

```bash
npm run build
npm run preview
```

## Add the real work

Portfolio entries are defined near the top of `src/main.jsx`. For each approved sample, provide a title, category, media URL, poster image, aspect ratio and client-credit permission. Vimeo and unlisted YouTube links can be added later. Keep the visible placeholder state until a valid link is ready. Prefer click-to-load embeds so third-party players do not load before a visitor asks to see them.

Other launch content and acceptance criteria live in [PRD.md](PRD.md). The draft mark is stored at [`public/autogrow-draft-logo.png`](public/autogrow-draft-logo.png); replace it with the final vector identity when available.

## Stack

React · Vite · CSS · Lucide · React Bits (free CardNav and ProfileCard components). Fonts load from Google Fonts in this draft. React Bits components are copied into `src/components` and kept reviewable. The project registry is configured in `components.json`. If adding other React Bits components, retain their license and source attribution as applicable.

## Before launch

- [ ] Replace draft logo with final SVG and confirm light/dark treatments.
- [ ] Add real showreel and at least three approved work samples.
- [ ] Replace/remove client, metric, testimonial and team placeholders.
- [ ] Connect the form to the selected inbox or CRM and add real success/error states.
- [ ] Add privacy/terms links and confirm any analytics/consent requirements.
- [ ] Confirm copy, mobile layout, keyboard states, reduced motion and social preview.

## Credit

The design review follows guidance from [unslop by Damir Sokolovsky](https://github.com/heydamir/unslop), licensed under CC BY 4.0.

The footer landscape is the Double-Decker Living Root Bridge at Nongriat, Meghalaya, photographed by [PJeganathan](https://commons.wikimedia.org/wiki/User:PJeganathan) and used under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The original image is in `public/nongriat-root-bridge.jpg`; the on-page presentation uses a CSS crop. See `public/nongriat-root-bridge.CC-BY-SA-4.0.txt` for the image credit.

<div align="center">

<sub>INDEPENDENT BY DESIGN · BUILT WITH INTENT</sub>

</div>
