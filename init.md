# Project Initialization Notes

This file is a handoff document for future implementation work. Read it before changing the project so the current architecture and interaction decisions are clear.

## Identity

- Project name: Joshua Anthony Portfolio
- Directory: `/Users/joshuajayakaranthony/Documents/portfolio3`
- App type: Vite single-page React portfolio
- Visual direction: editorial, quiet, systems-oriented, with purposeful motion
- Primary subject: Joshua Jayakar Anthony, product engineer and creative developer
- Reference direction: Adam Hickey's portfolio information architecture and type scale; this repository uses original content and implementation

## Current Truth

The implemented site is a React and CSS portfolio. It is not a Three.js scene and does not contain a GLTF character, Mixamo animation, or GSAP timeline. The earlier product idea mentioned those technologies, but the working implementation uses CSS-drawn butterfly stages, HTML structure, browser animation APIs, and responsive editorial layout.

Do not describe the current site as 3D or as an anime character experience unless that is deliberately reimplemented later.

## Stack And Ownership

| Tool or API | Used for |
| --- | --- |
| React 19 | Component rendering, local interaction state, route-level UI |
| React Router | Homepage, project pages, service pages, and fallback routing |
| Vite | Development server and production bundling |
| Lucide React | Navigation, action, and status icons |
| CSS custom properties | Color, typography, motion timing, and responsive tokens |
| IntersectionObserver | Scroll-driven reveal and process-step activation |
| Web Animations API | Butterfly orbit and return-to-origin animations |
| View Transition API | Project cover morph when navigating between project pages |
| Pointer Events | Custom cursor and butterfly click interactions |
| Native HTML audio | CC0 music playback, looping, and play/pause state |
| ffmpeg | Local conversion of the downloaded CC0 WAV asset |

## Route Map

`src/App.jsx` mounts shared application chrome and defines the routes.

| Route | Component | Content |
| --- | --- | --- |
| `/` | `HomePage.jsx` | Hero, selected work, services, butterfly process, contact, footer |
| `/work/payments-platform` | `ProjectPage.jsx` | Payments project detail from `projects` data |
| `/work/operations-console` | `ProjectPage.jsx` | Operations project detail from `projects` data |
| `/work/creative-runtime` | `ProjectPage.jsx` | Creative runtime project detail from `projects` data |
| `/services/product-prototype` | `ServicePage.jsx` | Product prototype service detail |
| `/services/systems-foundation` | `ServicePage.jsx` | Systems and platform service detail |
| `/services/embedded-engineering` | `ServicePage.jsx` | Embedded engineering service detail |
| `/services/interactive-experiences` | `ServicePage.jsx` | Interactive experiences service detail |
| any other path | `NotFoundPage.jsx` | 404 fallback |

## Shared App Shell

The order in `App.jsx` matters. These components are mounted above `Routes` and persist across internal navigation:

1. `PageProgress`: fixed top scroll progress bar.
2. `Navigation`: fixed header, JA typewriter, hash links, email popover, mobile menu, LinkedIn link.
3. `ScrollManager`: hash and route scroll behavior.
4. `RevealObserver`: shared reveal observer for `[data-reveal]` elements.
5. `CustomCursor`: fine-pointer cursor dot and ring.
6. `GlobalButterflySwarm`: released butterflies that persist across routes.
7. `MusicControl`: fixed play/pause button and audio element.

## Homepage Behavior

`HomePage.jsx` owns the page composition. The About section was intentionally removed. Do not restore an About navigation link unless a new About section is added.

The current section order is:

1. Hero and portrait.
2. Selected work cards.
3. Services cards.
4. Four-step butterfly process.
5. Start a conversation contact band.
6. Shared footer.

The contact band uses the dark `--ink` background to match the services section. Its heading is `Start a conversation`; its paragraph is followed by horizontal Email me, Connect on LinkedIn, and Contact me actions.

## Butterfly State Machine

The lifecycle is split between `ProcessStory.jsx` and `GlobalButterflySwarm.jsx`.

### Local lifecycle

- Scroll activation is driven by `IntersectionObserver`.
- Active stages are controlled by `data-active="0"` through `data-active="3"`.
- The stage visuals are CSS elements: eggs, caterpillar, chrysalis, and butterfly.
- Clicking the release butterfly doubles the local count: `1`, `2`, `4`, `8`, `16`, `32`.
- At 32, `ProcessStory` dispatches the `butterflies:release` window event.
- The local source swarm stays visible while its displayed count decreases.
- `GlobalButterflySwarm` dispatches `butterflies:departed` events in pairs every 50ms.
- The lifecycle count decrements in response to those events until it reaches zero.

### Global swarm

- The component is mounted in `App.jsx`, so it survives React Router navigation.
- It records the actual lifecycle scene origin when release begins.
- One butterfly is anchored above the LinkedIn navigation icon.
- Other butterflies are placed near text targets or page edges at document coordinates.
- The global layer is pointer-through except for the butterfly buttons.
- Clicking any butterfly uses the Web Animations API to move it toward the current pointer, orbit around the pointer, rotate from 0 to 180 degrees, and return to the captured lifecycle origin.
- The orbit-and-return duration is currently 3100ms.
- Returned butterflies are removed from the global layer after their animation finishes.

When changing this system, preserve the event names `butterflies:release` and `butterflies:departed` unless all producers and consumers are updated together. Also preserve the 32-item cap to avoid unbounded DOM growth.

## Music

`MusicControl.jsx` uses native `<audio>` playback. It is fixed at the bottom-right and is mounted in the app shell, so it does not move when the user scrolls or changes routes.

- Current source: `/audio/better.wav`
- Current label: `Electronic Music Loop - CC0`
- Current volume: `0.42`
- Playback starts only after a user click because browsers block unsolicited audio.
- `better.wav` is the converted CC0 electronic loop from OpenGameArt.
- `neon-pulse.wav` is an older generated loop and is currently unused.

If replacing the track, update the `src`, accessible `trackName`, and license note in `README.md`. Do not add copyrighted music without a license that covers this website.

## Typography And Visual Tokens

Typography is centralized in `src/styles.css`:

- Mobile hero: `2.25rem`
- Desktop hero: `3.85rem`
- Mobile section/page title: `2.125rem`
- Desktop section title: `3rem`
- Desktop detail/service page title: `4.25rem`
- Project title: `2.125rem`
- Lead text: `1.125rem`
- Body text: `1rem`

The type scale was aligned to the reference site's measured CSS endpoints. Do not reintroduce viewport-proportional font-size rules; the project uses stable breakpoint tokens so text does not jump unpredictably between devices.

Primary tokens:

- `--paper`: warm page ground
- `--white`: soft white surfaces
- `--ink`: dark services, contact, and footer background
- `--sage`: primary green accent
- `--coral`: secondary accent and progress color
- `--coral-green`: green palette used by other content where applicable
- `--cyan`: project and butterfly accent
- `--amber`: project and butterfly accent

## Content And Assets

`src/data/content.js` is the source of truth for all project and service data. Keep route components generic and put new titles, summaries, tags, approaches, outcomes, stats, deliverables, and steps in this file.

Public assets:

- `public/images/joshua-portrait.webp`: hero portrait currently displayed.
- `public/images/payments-platform.webp`: payments project cover.
- `public/images/operations-console.webp`: operations project cover.
- `public/images/creative-runtime.webp`: creative runtime project cover.
- `public/images/joshua-studio.webp` and `joshua-personal.webp`: stored but not currently displayed.
- `public/audio/better.wav`: active CC0 electronic loop.
- `public/audio/neon-pulse.wav`: unused earlier generated loop.

The `source-assets/images` directory, when present in the project history, contains original source images. Do not expose private reference images in the rendered layout without an explicit content decision.

## Verification Workflow

Run from the project directory:

```bash
npm install
npm run build
npm run dev -- --host 127.0.0.1 --port 3005
```

Before committing a change:

1. Run `npm run build`.
2. Check the route touched and at least one mobile width.
3. Check reduced-motion behavior for new animations.
4. Check that fixed controls do not move or cover primary actions.
5. Check that audio still starts from a user gesture and that the source file is present.
6. Inspect `git diff` and `git status` before committing.

The in-app browser was unavailable during the latest implementation session, so visual browser QA was not completed there. A future session with browser access should test the butterfly release, pair departure timing, return orbit, LinkedIn perch, music control, mobile nav, and internal route persistence.

## Safe Extension Points

- Add content through `src/data/content.js`.
- Add reusable UI in `src/components` and mount cross-route systems in `App.jsx`.
- Add homepage-only sections in `HomePage.jsx` after deciding their relationship to the butterfly process and contact band.
- Add new routes in `App.jsx` and reuse `ProjectPage` or `ServicePage` when the data shape matches.
- Keep motion state bounded and event names documented.
- Keep the site usable when animation, View Transitions, custom cursor, or audio are unavailable.
