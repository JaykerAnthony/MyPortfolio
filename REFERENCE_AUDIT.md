# Adam Hickey Website Reference Audit

Reference: https://adamhickey.com/#case-studies

Audited from the live HTML, CSS, and JavaScript on 2026-09-02. This document
captures structure and behavior, not the site's copyrighted copy or assets.

## Route Map

### Homepage

- `/#hero`: animated portrait, statement, CTAs, career proof rail, client logos
- `/#case-studies`: four primary case-study cards
- `/#problems`: four service/engagement cards
- `/#how-i-think`: three-stage scroll-driven design story
- `/#visual-work`: identity and illustration shelf
- `/#earlier-experience`: links to two career archive pages
- `/#about`: biography and zoomable photographs
- `/#contact`: email CTA and footer

### Primary Case Studies

- `/case-study/sap-product-maturity.html`
- `/case-study/usda-operational-overhead.html`
- `/case-study/dispatch-complexity.html`
- `/case-study/innovators-studio-visual-identity.html`

Each follows: hero, sticky table of contents, overview, approach/system section,
impact section, next-case-study CTA, and footer.

### Archive Case Studies

- `/case-study/hybrid-designer.html`
- `/case-study/enterprise-consulting.html`

These use the same shell but simplify the body to overview and project
highlights.

### Engagement Pages

- `/engagement/ai-product-prototype.html`
- `/engagement/design-system-foundation.html`
- `/engagement/embedded-senior-product-design.html`
- `/engagement/brand-identity-illustration.html`

Each follows: compact hero, situation, four-step process, deliverables,
one-person working model, qualification CTA, and footer.

## Global Visual System

- Warm white, charcoal, sage, muted blue-green, and restrained caramel accents.
- Montserrat for interface text; Crimson Text for editorial headlines.
- Fixed white navigation with a subtle shadow after 8px of scrolling.
- Content uses generous vertical rhythm and full-width color bands.
- Cards are used only for repeated work and engagement items.
- Desktop and mobile share the same information order.
- A custom dot-and-ring cursor appears only for fine pointers.
- The cursor ring trails the pointer with a 0.18 interpolation factor.
- On interactive elements the ring expands from 34px to 60px.
- Cursor color is calculated from the painted background and flips on dark areas.

## Homepage Motion

### Initial Load

- A two-second logo reveal video replaces the static logo before first paint.
- The animation gives up after 1.2 seconds if playback has not started.
- It settles back to the pixel-aligned static SVG after ending or after 3 seconds.
- The portrait is a muted looping MP4 with a poster image and pause/play control.
- The hero title is split into words and characters on desktop.
- Characters rise 8px and fade in over 380ms.
- Character delay starts at 80ms and advances by 26ms per character.
- Mobile displays the title immediately to preserve natural line wrapping.
- Supporting hero elements enter through 500ms fade-and-rise transitions.

### Scroll Reveals

- Reveal targets begin at opacity 0 and translateY(20px).
- IntersectionObserver adds the visible state once, at roughly 15% visibility.
- Duration is 500ms with `cubic-bezier(0.22, 1, 0.36, 1)`.
- Repeated children stagger in 60ms increments, capped at 600ms.
- Without JavaScript, content remains visible.

### Case Cards

- Desktop fine pointers get a shallow magnetic 3D tilt.
- Pointer location maps to approximately 6-8 degrees of rotation.
- Active tracking follows over 120ms.
- Pointer exit returns over 500ms.
- The thumbnail scales to 1.04 and receives a soft 24px/48px shadow.
- Titles shift from charcoal to deep sage on hover.
- Touch and reduced-motion modes keep cards static.

### Cross-Page Case Transition

- The selected thumbnail receives `view-transition-name: case-hero`.
- The destination case-study hero uses the same transition name.
- Supporting browsers morph thumbnail to hero over 450ms.
- The easing is `cubic-bezier(0.4, 0, 0.2, 1)`.
- View transitions are disabled below 768px and for reduced motion.

### Engagement Cards

- Cards fade and rise with the shared observer system.
- Their illustrations settle from scale 1.045 and opacity 0.6 over 850ms.
- Hover raises the card 3px and strengthens its border.
- The action label brightens and increases its arrow gap.

### Scroll-Driven Story

- Desktop uses a sticky visual stage alongside a three-step scroll runway.
- Anime.js draws an SVG blueprint, grows a branching tree, prunes branches,
  and reveals leaves and fruit.
- The playhead is mapped piecewise to the three step centers.
- A 110ms exponential damping constant adds scroll inertia.
- Pointer position adds subtle scene parallax.
- A canvas dot field changes color by active chapter.
- The visual runs only while intersecting the viewport.
- Mobile replaces the scrub with simpler one-shot scene drawings.
- Reduced motion jumps directly between held chapter states.

### Overlays

- Email links open an anchored email-copy popover.
- The popover fades and rises over 160ms, traps expected keyboard behavior,
  repositions on scroll, and restores focus when closed.
- About photographs open a lazily created lightbox.
- The lightbox fades over 240ms and the image scales from 0.985 to 1.
- Mobile supports tap-to-zoom and drag-to-pan.
- Escape resets zoom first, then closes the lightbox.
- Scroll locking compensates for scrollbar width to prevent layout shift.

## Detail Page Behavior

- Fixed shared header and one-shot logo reveal.
- Thin fixed page-progress bar with an 80ms linear width transition.
- Sticky horizontal table of contents beneath the main navigation.
- Active table-of-contents link updates from section position.
- Anchor navigation scrolls smoothly and accounts for the fixed header.
- Content blocks fade up as they enter the viewport.
- Case-study heroes participate in the homepage view transition.
- Footer and email popover behavior are consistent with the homepage.

## Responsive Behavior

- The cross-document hero morph is desktop-only.
- Desktop magnetic tilt and custom cursor require a fine pointer.
- Mobile uses natural headline wrapping and static case thumbnails.
- Sticky story choreography becomes a simpler linear/mobile presentation.
- Tables of contents become horizontally scrollable without a visible scrollbar.
- Lightbox images gain mobile zoom and pan controls.
- Navigation maintains at least 44px interactive targets.

## Accessibility and Resilience

- Skip links are present on the homepage and detail pages.
- Videos are muted, inline, poster-backed, and manually pausable where looping.
- Focus-visible rings are defined for navigation and overlay controls.
- Popovers and lightboxes restore focus to their opener.
- The lightbox traps its single focusable control.
- All major motion systems honor `prefers-reduced-motion`.
- JavaScript-dependent hidden states are gated behind an early `.js` class.
- Observer fallbacks reveal content immediately.
- Logo animation failure falls back to the static mark without layout shift.

## Implementation Priorities for Portfolio3

1. Match the information architecture and editorial pacing before adding motion.
2. Build the fixed navigation, reveal observer, motion preference hook, and
   responsive layout as shared foundations.
3. Implement case cards and detail-page routing with shared project data.
4. Add the 450ms thumbnail-to-hero view transition as progressive enhancement.
5. Add the sticky scroll story only after desktop and mobile content flows work.
6. Add the cursor, lightbox, and email popover last; they should not carry core
   navigation or information.

## Verification Limitation

The live source and every linked HTML route were inspected. An interactive
browser was not connected in this session, so rendered screenshots, exact
frame-by-frame visual timing, hover hit-testing, and device viewport checks
remain to be performed when browser control is available.
