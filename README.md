# Joshua Anthony Portfolio

An editorial portfolio for Joshua Jayakar Anthony, presented as a product engineering and creative development practice. The site is intentionally content-led: complex systems, product work, interactive experiences, and service offerings are presented through a restrained layout with motion used to guide attention.

The visual direction is inspired by the information architecture and interaction rhythm of Adam Hickey's portfolio, but the content, data, imagery, animation system, and implementation in this repository are original.

## What Is In The Site

### Shared Navigation

The fixed navigation is mounted once in `src/App.jsx`, so it remains stable while React Router changes pages.

- `JA` is the home link. On hover or focus it types out `Joshua Jayakar Anthony`; pointer leave or blur reverses the typewriter before returning to `JA`.
- `Work`, `Services`, and `Contact` link to the corresponding homepage anchors.
- `Email` opens an email address popover with a copy action.
- `LinkedIn` opens Joshua's LinkedIn profile in a new tab.
- On small screens, the navigation collapses into a menu.

### Homepage: `/`

The homepage is assembled in `src/pages/HomePage.jsx` and contains the following sections, in order.

1. **Hero**

   The first viewport introduces Joshua as a product engineer and creative developer. It contains the circular portrait, the main editorial headline, a short positioning statement, conversation and selected-work actions, and a three-column proof rail covering systems, products, and experiences.

2. **Selected Work**

   Three project cards are driven by the `projects` array in `src/data/content.js`:

   - Payments Platform: a distributed fintech transfer workflow.
   - Operations Console: an internal workspace for investigating transaction failures.
   - Creative Runtime: a cinematic browser portfolio runtime.

   Each card includes a cover image, category, role, title, and technology tags. Cards support a fine-pointer 3D tilt effect and navigate to a full project page.

3. **Services**

   Four service cards are driven by the `services` array:

   - Working Product Prototype
   - Systems & Platform Foundation
   - Embedded Product Engineering
   - Interactive Web Experiences

   Each card links to a service detail page and explains the main outcome of that engagement.

4. **How I Work: Butterfly Lifecycle**

   `src/components/ProcessStory.jsx` implements a four-step scroll story:

   - Potential: egg cluster
   - Discovery: caterpillar
   - Formation: chrysalis
   - Release: butterfly

   `IntersectionObserver` changes the active step while the right-hand stage remains sticky on desktop. The butterfly is CSS-drawn, not a 3D model. At the release step, clicking the butterfly doubles the count: `1 -> 2 -> 4 -> 8 -> 16 -> 32`.

   Once 32 is reached, the source swarm remains visible while two butterflies leave together every 50ms. The live count falls from 32 to 0 as each pair departs. The global swarm then settles across the document: some butterflies sit beside text or page edges, and one is positioned above the LinkedIn navigation icon. Clicking any scattered butterfly makes it orbit the current cursor, rotate 180 degrees during the orbit, and then return smoothly to the lifecycle origin.

5. **Start A Conversation**

   This contact band follows the butterfly section and uses the same dark background as the services section. It includes the heading, the diagnosis-first contact paragraph, and three horizontal actions:

   - Email me
   - Connect on LinkedIn
   - Contact me

6. **Footer**

   The footer contains the name, practice description, and current year.

The former About section was intentionally removed. The navigation no longer exposes an About link.

### Project Detail Pages

Each project route is rendered by `src/pages/ProjectPage.jsx` using the matching object in `projects`.

- `/work/payments-platform`
- `/work/operations-console`
- `/work/creative-runtime`

Every page contains a breadcrumb, project category, title, summary, role, stack, cover image, sticky table of contents, challenge, approach list, outcome section, stats, next-project navigation, and the shared contact/footer block.

Project cover links use the View Transition API when supported. Browsers without the API use normal navigation.

### Service Detail Pages

`src/pages/ServicePage.jsx` renders the service matching the route parameter.

- `/services/product-prototype`
- `/services/systems-foundation`
- `/services/embedded-engineering`
- `/services/interactive-experiences`

Each service page includes a dark service hero, situation statement, four-step process, deliverables list, service CTA, and shared contact/footer block.

### Fallback Page

Unknown routes render `src/pages/NotFoundPage.jsx`, which provides a 404 message and a return-home action.

## Interaction Systems

- `RevealObserver.jsx`: observes `[data-reveal]` elements and adds the visible state when they enter the viewport.
- `CustomCursor.jsx`: renders a dot and ring cursor on fine-pointer devices, with light-mode behavior for dark sections.
- `PageProgress.jsx`: tracks document scroll progress in the fixed top bar.
- `ScrollManager.jsx`: coordinates hash scrolling and route changes.
- `TransitionLink.jsx`: prepares project image view transitions.
- `Lightbox.jsx`: provides an image lightbox where used by project content.
- `GlobalButterflySwarm.jsx`: owns the released, document-wide butterfly layer and pointer-based return paths.
- `MusicControl.jsx`: owns the fixed music button and native audio playback.

## Music

The music button is fixed at the bottom-right of the viewport and is mounted outside the route tree, so its position does not change during scrolling or internal navigation.

The current track is `public/audio/better.wav`, an electronic loop downloaded from OpenGameArt and identified on its source page as CC0. It starts only after the visitor presses play, loops continuously, and plays at 42% volume. The previous generated `public/audio/neon-pulse.wav` file remains in the repository but is no longer used by the player.

Source and license reference: [OpenGameArt Electronic Music Loop](https://opengameart.org/content/electronic-music-loop).

## Technology

- React 19 for component composition and state.
- React Router for homepage, project, service, and fallback routes.
- Vite for development and production bundling.
- Lucide React for interface icons.
- Native browser APIs: `IntersectionObserver`, View Transition API, Web Animations API, Pointer Events, and HTML audio.
- CSS animations and custom properties for the butterfly lifecycle and responsive motion.

The current implementation does not use Three.js, React Three Fiber, GSAP, Mixamo, or a GLTF character. The earlier concept explored those tools, but the implemented product is a lightweight CSS and HTML portfolio runtime.

## Project Structure

```text
portfolio3/
├── public/
│   ├── audio/
│   │   ├── better.wav
│   │   └── neon-pulse.wav
│   └── images/
├── src/
│   ├── components/
│   ├── data/content.js
│   ├── pages/
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── index.html
├── package.json
├── package-lock.json
├── REFERENCE_AUDIT.md
└── vite.config.js
```

## Local Development

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

The Vite server normally uses the next available port. The current local preview has been running at `http://127.0.0.1:3005/`.

Production verification:

```bash
npm run build
npm run preview
```

## Editing Guidance

- Update project and service content in `src/data/content.js` rather than duplicating copy in page components.
- Keep shared navigation, footer, cursor, progress, and music behavior in `src/components`.
- Keep the global typography and responsive rules in `src/styles.css`.
- Preserve reduced-motion behavior in the final CSS block when adding motion.
- Keep image files in `public/images` and audio files in `public/audio`.
- Run `npm run build` after changes that touch routing, CSS, assets, or animation state.
