# Autogrow Media Company — Website PRD

**Status:** Draft for founder review · **Version:** 1.0 · **Owner:** Autogrow Media Company

## 1. Product summary

Build a distinctive, conversion-focused website for Autogrow Media Company, an independent creative partner helping brands make more effective content. The site should explain and sell three connected offers: video editing, landing pages, and ongoing end-to-end content guidance and production. It should make the quality and approach tangible through a portfolio-led story, then make starting a conversation easy.

This is a polished draft with intentional content slots. The founder will supply final company details, identity assets, team information, portfolio links (Vimeo or unlisted YouTube), testimonials, and verified outcomes. No customer, result, or endorsement is to be invented.

## 2. Goals and success criteria

- Communicate the three offers and how they connect within the first screen and a short scroll.
- Establish an ownable visual identity that feels considered, direct, and human rather than template-led.
- Give future visitors enough evidence to assess craft and fit: work samples, process, real people, quotes, and substantiated results.
- Drive qualified enquiries through one clear primary path: a short project enquiry.
- Work well on mobile, support keyboard and reduced-motion preferences, and offer dark and light themes.
- Make the draft easy to complete by replacing labelled placeholders without redesigning the page.

**Launch acceptance:** all `[PLACEHOLDER]` content is either replaced with founder-approved material or removed; sample media links load and have poster/fallback states; contact form submits to the chosen inbox/CRM; responsive layouts and theme toggle work; no fabricated claims remain; final logo and legal/privacy links are supplied.

## 3. Audience

**Primary:** founders, creators, marketing leads, and small in-house teams who need video output, a launch/conversion page, or a consistent content partner but do not want to coordinate disconnected vendors.

**Audience needs:** a fast sense of taste and capability; clarity on deliverables and collaboration; confidence that creative work is informed by audience and business goals; a low-friction way to discuss an unfinished brief.

## 4. Positioning and message

**Working positioning:** an independent creative partner that connects the idea, the edit, the page, and the next iteration.

**Working headline:** “Make good work travel.”

**Supporting message:** Autogrow turns ideas into video, pages, and a content system that gives people a reason to stop, stay, and take action.

**Voice:** confident but not grandiose; specific, warm, plain-spoken, and craft-aware. Avoid guaranteed virality, vague growth promises, empty superlatives, and generic urgency.

## 5. Scope

### In scope for this first release

- One responsive, single-page marketing site with sticky navigation and anchor links.
- Hero with direct value proposition, primary enquiry CTA, secondary work CTA, and a featured reel slot.
- Filterable selected-work grid with video/page types and labelled media placeholders.
- Point-of-view narrative, three service descriptions, and a three-step working loop.
- Testimonial, verified metric, client logo, and team placeholders.
- Enquiry form UI with name, work email, service interest, optional context, confirmation state.
- Dark theme on first visit, user-controlled light/dark toggle.
- Minimal footer and essential navigation.
- Master PRD and project README.

### Out of scope until separately agreed

- CMS, authentication, client portal, analytics dashboard, blog, pricing calculator, payment, or automated lead scoring.
- Claiming specific results before documentation and approval.
- Mailing-list/newsletter collection until a useful newsletter and consent process exist.

## 6. Information architecture and section requirements

1. **Navigation:** temporary wordmark, Work, What we do, Approach, About, Let’s talk; accessible theme toggle; mobile menu.
2. **Hero:** headline under 12 words; supporting copy; CTA to contact and CTA to work; showreel placeholder with explicit pending label. Trust cues must be real; current year and independent positioning can remain factual once confirmed.
3. **Work:** editorial portfolio, not generic cards. Provide 9:16 and 16:9 framing, category labels, titles and link slots. Filters: all, video, pages. A media item is not marked playable until its URL exists.
4. **Point of view:** explain that effective content is purposeful and attention is earned through story/craft.
5. **Services:** video editing; landing pages; ongoing content partnership, including guidance, production, distribution learning, and iteration.
6. **Approach:** find the signal → make the thing → read the room. Avoid implying guaranteed reach or sales.
7. **Proof:** real quote with named/approved attribution; validated metrics with context and time period; client marks used with permission.
8. **Team:** founder and collaborators with approved names, roles, short bios, and portraits.
9. **Enquiry:** quick lead form with clear labels and success/error states; route to approved CRM/email endpoint.
10. **Footer:** essential links, contact, copyright, and privacy/terms when supplied.

## 7. Content and asset slots

| Asset | Draft location | Required before launch |
|---|---|---|
| Draft logo | `public/autogrow-draft-logo.png` | Replace with approved SVG/vector when available; confirm clear space and dark/light treatment |
| Showreel | Hero reel frame | Vimeo or YouTube unlisted URL, poster image, runtime, caption/transcript, permission to show |
| Work samples 01–04 | Portfolio cards in `src/main.jsx` | URLs, approved thumbnails, title, service/category, client credit permission, outcome if substantiated |
| Company description | Hero and About | Founder-approved one-liner and longer description |
| Founding year / location | Hero metadata | Confirm or remove current draft field |
| Client proof | Proof section | Exact quote, name, role, company, consent; verified metric, baseline, period, source |
| Team | Team section | Name, role, approved bio, portrait, alt text |
| Contact details | Footer and form | Email address, CRM/form endpoint, response-time expectation |
| Brand system | CSS tokens | Final SVG logo, chosen green value, light-mode approval, any usage rules |
| Legal | Footer | Privacy notice, terms if needed, cookie/analytics disclosure if applicable |

Use `src/main.jsx` data arrays and labelled `[PLACEHOLDER]` copy as the current content map. The attached PNG is a draft mark only and must not be mistaken for the final vector identity.

## 8. Functional requirements

- Theme control toggles dark/light without changing page content. Persist preference after implementation of storage; default dark.
- Mobile menu opens/closes by button and navigation selection, with correct accessible labels and focus behavior.
- Work filters show the matching entries and expose selected state to assistive technology.
- Video cards must open/play only after a valid unlisted URL and poster are added. Use privacy-appropriate embed settings and do not autoplay with sound.
- Contact form validates name and email, announces submission result accessibly, and sends data only after a real endpoint is configured. Current local draft only shows a confirmation state and does not transmit data.
- Navigation anchors use smooth scrolling where motion is allowed.
- Scroll reveals are subtle, one-time, and fall back to visible content for reduced motion or unsupported observers.

## 9. Visual and interaction direction

**Aesthetic:** an independent edit suite / production notebook. Think precise frame marks, timecode, restrained editorial layouts, tactile paper/grain, and short production annotations. Keep the mood intentional and grounded in the work. Use the supplied structural reference as a guide, not a mandate.

- Dark first: near-black olive charcoal surfaces, warm off-white text, muted neutral labels, one acid-green accent sampled loosely from the draft mark.
- Two type families only: Geist for display/body; DM Mono for metadata and production annotations.
- Uneven editorial composition and varied media aspect ratios; avoid uniform three-card feature rows, generic blobs, stock imagery, fake client logos, and unearned claims.
- React Bits free components support selected interactions: DarkVeil adds a restrained green shader behind the hero, CardNav provides the expandable navigation, Magnet gives the contact CTA a small cursor pull, and ProfileCard frames team placeholders. Keep the shader confined to the hero and tune it for mobile and reduced-motion settings; portfolio media remains the visual priority. Keep copied source in the repo and respect each component’s license.
- Motion should clarify hierarchy and feedback. Respect `prefers-reduced-motion`; do not use cursor hijacking or scroll-jacking.

## 10. Technical requirements

- React + Vite single-page frontend; current draft uses plain CSS and Lucide icons.
- Responsive layout from narrow phones through desktop; semantic landmarks, heading hierarchy, form labels, visible focus styles, 44px touch targets where practical, contrast checks.
- Lazy-load below-the-fold media and use poster images/reserved aspect ratios to limit layout shift.
- Build titles, description, theme color, favicon, Open Graph metadata, and social preview before public launch.
- Keep secrets and form credentials out of client code.
- Verify production build and manual keyboard/mobile/theme/media/form flows before release.

## 11. Analytics and measurement

Add analytics only after selecting a provider and documenting consent/privacy needs. Candidate events: `work_filter_selected`, `work_sample_opened`, `contact_cta_clicked`, `enquiry_form_started`, `enquiry_form_submitted`. Primary KPI: qualified enquiries. Supporting measures: work sample engagement, CTA-to-form-start, form completion, and source attribution. Define a baseline before judging performance; do not optimize for raw views alone.

## 12. Risks and dependencies

- No confirmed audience niche, positioning proof, people, portfolio, service packages, or contact endpoint yet. Copy is provisional and must be reviewed by the founder.
- Placeholder cards and metrics must not ship as real work or claims.
- Third-party video embeds can affect load performance and privacy; load on intent or use a privacy-enhanced mode after choosing provider.
- Google Fonts currently load Geist and DM Mono remotely; self-host or approve external font requests for production.
- Draft logo is a PNG screenshot-like asset with black background and green ring; use temporarily and replace with transparent/vector master.

## 13. Open decisions for founder

1. Which customer segment or industry should lead the home page?
2. What is the preferred contact route and expected response time?
3. Which work can be shown publicly, and what performance evidence is approved?
4. Is “Autogrow Media Company” the display name, or should a shorter “Autogrow” lockup lead?
5. Which social profiles and legal/privacy links are required at launch?

## 14. Release checklist

- [ ] Founder confirms positioning, audience, services, and CTA wording.
- [ ] Replace draft logo and confirm dark/light logo variants.
- [ ] Add at least 3 approved portfolio entries with links and posters.
- [ ] Replace/remove all people, quote, logo, and metric placeholders.
- [ ] Connect form endpoint and verify accessible success/error feedback.
- [ ] Add privacy/legal content and analytics only if approved.
- [ ] Check mobile, keyboard, reduced motion, contrast, and external link behavior.
- [ ] Verify metadata/social preview, production build, and deployment URL.
