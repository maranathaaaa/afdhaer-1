# GODCUSBO animation and styling audit

Audit target: current workspace `/home/eureka/Desktop/Code/Gesem`, inspected on 2026-12-02. The requested repository `xeureka/Afdher` was not present, and this directory is not a Git checkout. Findings therefore describe the source that is actually available, not an unverified remote repository.

## 1. Executive summary

1. The active UI is a compact Next.js App Router shell centered on `GodcusboSite` (`src/components/GodcusboSite.tsx:28-81`) with shared sliders, gallery loading, a marquee, and count-up effects.
2. `pnpm install --frozen-lockfile` passed; `pnpm exec tsc --noEmit` passed; `pnpm build` passed with exit 0.
3. `pnpm lint` failed with 3 errors and 5 warnings, including purity and effect-pattern errors in legacy UI files and warnings in the active slider.
4. No Playwright browser or Lighthouse executable was available, so screenshots, keyboard testing, CLS, LCP, TBT, Lighthouse scores, and real bundle-size measurements are unavailable.
5. The current tree has no Amharic locale setup: `src/app/layout.tsx:27` is `lang="en"`, and no Noto Sans Ethiopic loading or EN/AM routing was found.
6. The design-token layer is mostly the default shadcn/Tailwind theme; the GODCUSBO brand values are largely hard-coded Tailwind classes in components rather than shared tokens.
7. Active GODCUSBO cards and buttons are visually coherent, but legacy unused components contain shadows, gradients, duplicate hover systems, and unrelated Gesem-era patterns that still affect lint/audit surface.
8. The active slider uses a timer, CSS transitions, touch gestures, and focus/hover pausing, but has a missing hook dependency warning and no explicit reduced-motion handling.
9. The network marquee and background marquee animate compositor-friendly transforms, but the background image track is large and its accessibility/pause behavior is not equivalent to the network marquee.
10. The safest refinement path is to consolidate motion tokens and reduced-motion behavior in active components only, with screenshot comparison in the correct Git checkout before any commit.

## 2. Baseline, repository, and verification

| Check | Command | Result | Evidence |
|---|---|---|---|
| Repository | `git status --short --branch` | Blocked: `fatal: not a git repository` | Workspace root `/home/eureka/Desktop/Code/Gesem` |
| Requested checkout | `find /home/eureka -maxdepth 6 -iname '*afdher*'` | No checkout found | Command run during audit |
| Install | `pnpm install --frozen-lockfile` | Passed; already up to date | pnpm output |
| Node | `node --version` | `v24.18.0` | Command output |
| Package manager | `pnpm --version` | `11.23.0` | Command output |
| Lint | `pnpm lint` | Failed: 3 errors, 5 warnings | `src/components/ui/sidebar.tsx:611`, `src/hooks/use-mobile.ts:14`, `src/sections/Notification.tsx:52`; warnings include `src/components/ImageSlider.tsx:19,21` |
| Typecheck | `pnpm exec tsc --noEmit` | Passed | Command output |
| Build | `pnpm build` | Passed, exit 0 | Next 16.2.6; 7 static generation workers |
| Playwright | `command -v playwright` | Unavailable | No executable/config found |
| Lighthouse | `command -v lighthouse` | Unavailable | No executable found |
| Browser | `command -v chromium`, `google-chrome`, `chromium-browser` | Unavailable | No browser executable found |
| Git tag/commit/push | `git tag`, commit, push | Not attempted because there is no Git repository/remote | Must be rerun in `xeureka/Afdher` |

The build reports the following route shape: `/`, `/_not-found`, dynamic `/[...slug]`, `/privacy-policy`, `/robots.txt`, `/sitemap.xml`, and `/terms-of-service`. Public route coverage is implemented through one dynamic catch-all rather than separate route files (`src/app/[...slug]/page.tsx:1-7`).

## 3. Token and styling inventory

### Theme tokens

| Token/group | Value | Location | Notes |
|---|---|---|---|
| Radius base | `0.625rem` | `src/app/globals.css:54-55` | Derived radius tokens at lines 17-20 |
| Background/foreground/card/popover | Default OKLCH values | `src/app/globals.css:56-61` | Not GODCUSBO-specific |
| Primary/secondary/accent | Default OKLCH values | `src/app/globals.css:62-69` | Active site mostly uses Tailwind green classes instead |
| Border/input/ring | `oklch(0.922 0 0)`, `oklch(0.922 0 0)`, `oklch(0.708 0 0)` | `src/app/globals.css:71-73` | Ring is consumed via `outline-ring/50` at line 125 |
| Dark palette | Default dark OKLCH values | `src/app/globals.css:89-120` | Not visibly coordinated with the active custom green classes |
| Active brand colors | `green-800`, `green-900`, `green-950`, `green-50`, `green-100`, `neutral-*`, `#020617`, `#f8fafc` | `src/components/GodcusboSite.tsx:28-81` | Hard-coded utility classes, not named brand variables |
| Motion colors/effect colors | `#166534`, `#f0fdf4`, `#84cc16`, `#000`, `#e5e7eb` | `src/app/globals.css:149-164,255-281` | Legacy `.creative-hover-card` rules; duplicated blocks |

### Fonts and type

| Area | Finding | Evidence |
|---|---|---|
| Loaded family | Inter only | `src/app/layout.tsx:1-8` |
| Body application | `--font-inter` is applied to `<body>` | `src/app/layout.tsx:27-29` |
| Poppins | Not found in source | Static search for `Poppins` returned no result |
| Noto Sans Ethiopic | Not found in source | Static search returned no result |
| Type scale | Primarily inline Tailwind sizes: `text-xs`, `text-sm`, `text-lg`, `text-xl`, `text-2xl`, `text-3xl`, `text-4xl`, `text-5xl`, `text-6xl`, `text-7xl` | `src/components/GodcusboSite.tsx:28-81`; legacy components also use ad hoc values |
| Weight scale | `font-bold`, `font-extrabold`, `font-medium`, `font-light`, `font-black` | Active and legacy component classes |

### Spacing, radius, border, z-index, breakpoints

| Category | Inventory | Evidence |
|---|---|---|
| Spacing | Tailwind utilities such as `p-5`, `p-8`, `py-20`, `gap-2`, `gap-5`, `mt-7`, `px-6`; no documented shared spacing scale | `src/components/GodcusboSite.tsx:28-81` |
| Radius | Mostly `rounded-full`, `rounded-2xl`, `rounded-3xl`, `[2.5rem]`; base custom radius only in `globals.css:54-55` | Active shell and CSS |
| Borders | Active cards/inputs use Tailwind `border`/`border-2`; legacy CSS includes 1px and 2px/3px pseudo borders | `src/components/GodcusboSite.tsx:28-81`, `src/app/globals.css:149-150,255-267` |
| Z-index | `z-10`, `z-20`, `z-50`, `z-40`, `z-30`, `z-1`, plus numeric CSS `z-index: -1/-2` | `src/components/GodcusboSite.tsx:28,44-46`, `src/sections/NavBar.tsx:34-68`, `src/app/globals.css:137,153,167` |
| Breakpoints | Tailwind defaults are used: `sm`, `md`, `lg`, `xl`; no custom project breakpoint map found | Active classes in `src/components/GodcusboSite.tsx:28-81` |

### Motion tokens

There is no shared motion-token layer. Values are hard-coded per component:

| Value | Location | Use |
|---|---|---|
| 1500ms | `src/components/StatCounter.tsx:17` | Count-up duration |
| 4200ms | `src/components/ImageSlider.tsx:17` | Image slider interval |
| 32s | `src/app/globals.css:204-206` | Network marquee |
| 70s | `src/app/globals.css:200-202` | Background image marquee |
| 560ms | `src/app/globals.css:228-229` | Network pop-in |
| 60ms increments | `src/app/globals.css:232-240` | Network pop stagger |
| 700ms | `src/components/GalleryGrid.tsx:10-11`, `src/components/ImageSlider.tsx:23` | Image reveal/opacity and hover transform |
| 260ms | `src/app/globals.css:8-12` | View Transition root |
| 220ms | `src/app/globals.css:215` | Network pill hover |
| 400ms/500ms/700ms/1000ms | Legacy components and CSS | Multiple hover, slider, and float effects |

## 4. Rule-compliance scan

The scan covered `src`, excluding generated `.next` and dependencies. Counts below are occurrence counts, not unique effects.

| Rule/term | Count/observation | Main locations |
|---|---:|---|
| `box-shadow`/shadow utilities | Many occurrences; at least 20 active/legacy matches | `src/sections/Hero.tsx`, `CTA.tsx`, `CTA2.tsx`, `Fotter.tsx`, `NavBar.tsx`, `LogoTwicker.tsx`, `src/components/Section-one.tsx`, `Section-two.tsx`, `ui/*`, `ImageSlider.tsx` |
| `drop-shadow` | 1 direct utility | `src/sections/CTA2.tsx:74` |
| `text-shadow` | 0 | No match |
| `gradient` | Multiple CSS/utility/SVG matches | `src/sections/Notification.tsx:34,41`, `src/sections/Hero.tsx:95,160`, `src/sections/CTA.tsx:34,36`, `src/sections/CTA2.tsx:31`, `src/components/Section-one.tsx:75`, `Section-two.tsx:71,112`, `src/sections/LogoTwicker.tsx:72-73`, SVG assets |
| Inline `style=` | Multiple legacy UI/component matches | `src/components/ui/sidebar.tsx:134,191,630`; SVG mask attributes also include `style=` |
| `!important` | 3 CSS occurrences | `src/app/globals.css:181,244,298`; plus legacy utility classes with `!` in components |
| `@keyframes` | 3 active global keyframes plus legacy inline keyframes | `src/app/globals.css:185,190,195`; `src/sections/Hero.tsx` contains inline `float` keyframes |
| `IntersectionObserver` | 2 | `src/components/NetworkSlider.tsx:14`, `src/components/StatCounter.tsx:13` |
| `requestAnimationFrame` | 2 | `src/components/StatCounter.tsx:22,24` |
| `setInterval` | 2 active slider/marquee-related matches | `src/components/ImageSlider.tsx:17`, legacy `src/sections/Hero.tsx:56` |
| `framer-motion`/motion | Dependency present and legacy components use it | `package.json:19,21`; `src/sections/*`, `src/components/Section-two.tsx` |
| Hex/rgb/OKLCH outside theme | Many | Active classes and legacy CSS; examples `src/components/GodcusboSite.tsx:29,39,42,44`, `src/app/globals.css:149,164,255,266,281` |
| Non-Poppins/Noto fonts | Inter loaded; serif classes used in legacy UI | `src/app/layout.tsx:2-8`, `src/sections/CTA.tsx:48-50`, `src/sections/CTA2.tsx:31` |
| Gesem text | 0 in current `src` after rename scan | Confirmed by `rg -i gesem src` |
| Somali locale code | No locale/i18n setup found | Only Somali proper names/content references, no locale switch |
| Announcement bar | Legacy `Notification` exists and is imported by legacy `NavBar` | `src/sections/NavBar.tsx:4,44-48`, `src/sections/Notification.tsx` |
| Privacy/terms links | Routes exist | `src/app/privacy-policy/page.tsx`, `src/app/terms-of-service/page.tsx`; active `GodcusboSite` footer does not link them |

The scan shows a material mismatch with the stated no-shadow/no-gradient/solid-border design brief. The active GODCUSBO shell uses some shadows in `GodcusboSite`, and the unused legacy tree contains substantially more non-compliant effects.

## 5. Styling-effects inventory

| Effect | Components/pages | Implementation and consistency |
|---|---|---|
| Glassy sticky header | Active `Header`, all `GodcusboSite` pages | Fixed header at `src/components/GodcusboSite.tsx:29`, `bg-white/85`, `backdrop-blur-xl`, border; no scroll-state change. Legacy `NavBar` has a second scroll-aware header with shadow and announcement bar (`src/sections/NavBar.tsx:34-48`). Two implementations are inconsistent. |
| Card borders | `Cards`, product cards, route media, forms | Mostly `border` and rounded-3xl in `src/components/GodcusboSite.tsx:48-81`; not consistently 2px, and many legacy cards use 1px/shadow. |
| Hover lift/border changes | Active `Cards`, product links, network pills, gallery images | Active cards use `hover:-translate-y-1` and border/background changes (`GodcusboSite.tsx:48`); network uses CSS translate/scale (`globals.css:213-226`); gallery uses image scale (`GalleryGrid.tsx:10-11`). Not unified. |
| Mint panels | Home/route forms and contact cards | `bg-green-50`, `bg-green-100` utility classes; no shared mint token. |
| Arch frames | Not present in active `GodcusboSite` shell | Legacy components use rounded frames; active route media uses rounded rectangles. Coverage gap relative to brief. |
| Overlapping product cut-outs | Not present in active shell | No active product cut-out component found. |
| Pill buttons/icon buttons | Active header, hero, footer, forms, sliders | Rounded controls exist; hover/focus/disabled/loading states are incomplete or inconsistent. `ImageSlider` arrows have hover but no explicit focus-visible or disabled state (`ImageSlider.tsx:25-27`). |
| Forms | `ContactForm`, `InvestorForm` | Focus border only; no error/success/loading behavior, no honeypot/rate limit/API submission. `GodcusboSite.tsx:50-52`. |
| Dropdowns | Native `<select>` in forms | No custom chevron or open-state styling. |
| Accordions/tabs/tables/skeletons | No active implementation found | Legacy Radix primitives exist but are not used by active shell. |
| Dark investor/CTA sections | `/invest` dark form section and home process section; footer CTA | Active dark sections use solid `#020617` and white text; background image marquee added in active home process section via `GodcusboSite.tsx:56`, with opacity overlay in `StoryBackgroundSlider` (`:44`). |
| Mobile menu/sticky action bar | Active header has no full mobile menu or bottom action bar | Legacy `NavBar` has an animated drawer (`src/sections/NavBar.tsx:52-68`); active header collapses to a Contact icon. Coverage gap. |
| Floating WhatsApp | Header/contact/footer links | Links exist; no fixed floating WhatsApp button in active shell. |

## 6. Motion inventory

| Component/file:line | Page/section | Trigger | Properties/duration/easing/delay | CSS/JS/library | Reduced motion | Repeat/risk |
|---|---|---|---|---|---|---|
| `ImageSlider.tsx:15-19` | Home hero, product route media | Timer; pause on hover/focus | 4200ms interval; image opacity transition 700ms at line 23; easing implicit | JS interval + CSS transition | No | Repeats; medium due to autoplay and large images |
| `ImageSlider.tsx:21,25-27` | Same sliders | Touch/click/hover/focus | Button hover color; no duration token; swipe threshold 45px | JS + Tailwind | No | Repeats; low/medium |
| `GalleryGrid.tsx:10-11` | `/gallery` | Image load and hover | 700ms opacity/translate reveal; 700ms image scale hover | JS `onLoad` + CSS transition | No | Once per loaded image plus repeat hover; medium due masonry/reflow |
| `NetworkSlider.tsx:11-22`, `globals.css:185-240` | Home location strip | IntersectionObserver, hover/focus | 32s linear marquee; 560ms pop; 60ms stagger; hover translate -6px/scale 1.08 | CSS + JS observer | Partial: marquee/pop disabled under reduce | Marquee repeats; medium |
| `StatCounter.tsx:10-29` | Home stats | IntersectionObserver | 1500ms, cubic ease-out; `requestAnimationFrame`; no stagger | JS | No | Once; medium due four independent observers/state updates |
| `StoryBackgroundSlider`, `globals.css:195-202` | Home process section | Page load | 70s linear transform marquee; opacity 20% images; no pause | CSS transform | Partial: disabled under reduce | Repeats; high/medium due large image track and visual motion behind content |
| `globals.css:4-12` | Route navigation | Browser navigation | 260ms ease root view transition | CSS View Transitions | No explicit reduced-motion override | On navigation; medium compatibility risk |
| `src/sections/Hero.tsx:56,127-185` | Legacy home hero | Timer, hover, touch | 4000ms slider interval; 1000ms image transition; 6s float; arrows | JS + Framer Motion-independent CSS | No | Repeats; high as dead duplicate implementation |
| `src/sections/NavBar.tsx:34-151` | Legacy header/mobile drawer | Scroll, click, hover | 500ms classes; Framer Motion spring drawer; 800-1000ms scroll links | Framer Motion + react-scroll | No | Repeats; medium/high duplicate |
| `src/sections/Notification.tsx:34-41` | Legacy announcement bar | Load | shimmer 6s infinite, gradient | CSS | No | Repeats; medium; conflicts with keep-list absence of announcement bar |
| `src/components/Section-one.tsx:54-75` | Legacy sections | Hover | 500ms transitions, hover lift -3, rotate 6, gradient progress | CSS | No | Repeats; medium |
| `src/components/Section-two.tsx:41-135` | Legacy cards | Hover/while-in-view | 500-700ms; several shadows/gradients | CSS + Framer Motion | No | Repeats; high visual noncompliance |
| `src/sections/CTA.tsx:34-65`, `CTA2.tsx:16-74`, `Fotter.tsx:56-92` | Legacy CTA/footer | Hover/click | 300-700ms, scale/translate/rotate, shadows/gradients | CSS + Framer Motion | No | Repeats; high duplicate/dead |

### Motion analysis

**Consistency.** Active components use 220ms, 560ms, 700ms, 1500ms, 4200ms, 32s, and 70s values without shared variables. Similar hover affordances use `-translate-y-1` in cards, `-6px` in network pills, and larger legacy lifts up to `-translate-y-3`. Reveal distances differ between network pills (14px) and gallery (Tailwind `translate-y-5`, 20px). Slider timing differs between active (4200ms) and legacy (4000ms).

**Performance.** Active animations are mainly transform/opacity, which are compositor-friendly. The count-up updates React state on every animation frame for four separate observer instances; it is measurable work but bounded. The background marquee duplicates image nodes and animates a large image track for 70 seconds, with no pause control. `will-change` appears only on network pills (`globals.css:216`), where it is applied to every duplicated pill. Legacy code has many shadows/gradients and more animated surfaces. No CLS, LCP, or TBT measurement was possible without a browser/Lighthouse run.

**Accessibility.** Reduced-motion handling exists only for the network marquee/pop and story background track (`globals.css:242-246`). It does not cover `ImageSlider`, `GalleryGrid`, `StatCounter`, View Transitions, legacy float/slider/drawer effects, or other transitions. Active slider arrows have accessible labels and pause on hover/focus; autoplay has no visible pause control. Counters expose their current changing value rather than a separate final-value screen-reader treatment. No keyboard/Amharic browser verification was possible.

**Coverage gaps.** Active pages have no accordions, tabs, tables, skeletons, map, mobile drawer, sticky bottom action bar, or fixed WhatsApp button. Active route pages mostly use static cards plus a route slider; they do not have the richer reveal/hover coverage described in the original design brief.

**Dead/duplicate code.** `src/app/page.tsx` imports only `GodcusboSite`, while legacy `src/sections/*` and many `src/components/*` remain in the tree. This creates duplicate hero, nav, footer, CTA, motion, and styling systems. The `framer-motion` and `motion` dependencies remain in `package.json:19-21`, though the active `GodcusboSite` path does not import them.

## 7. Measurements and unavailable tests

### Browser measurements

| Measurement | Status |
|---|---|
| Full-page screenshots at 360/768/1280/1536 in EN/AM | Not captured: no Playwright/browser executable; see `docs/audit/baseline/README.md` |
| Hover/focus screenshots | Not captured for same reason |
| Lighthouse Performance/Accessibility/Best Practices/SEO | Not available: Lighthouse executable absent |
| LCP/CLS/TBT | Not available without browser trace |
| Per-route JS bundle and animation-library contribution | Not measured; no browser bundle analyzer was configured |
| Reduced-motion runtime verification | Static CSS scan only; no browser available |
| Keyboard-only navigation | Not executed; no browser available |
| Amharic clipping | Not executed; no Amharic locale implementation found statically |
| 360px horizontal overflow | Not executed; static risk remains because legacy/current layouts were not rendered |

The absence of browser measurements is a finding, not a zero score. No Lighthouse numbers should be treated as a baseline floor until the correct checkout and browser tooling are available.

## 8. Findings

| ID | Severity | Evidence | Impact | Suggested fix |
|---|---|---|---|---|
| AUD-001 | P0 | No Git metadata; `git status` fails in `/home/eureka/Desktop/Code/Gesem` | Cannot create `stable-ui-baseline`, commit docs, or push to `xeureka/Afdher/main` | Run the audit in the real checkout or provide its absolute path and authenticated remote |
| AUD-002 | P0 | No Playwright/browser/Lighthouse executable | Required visual baseline, runtime accessibility, and performance measurements are missing | Install/provide browser tooling in the correct checkout; rerun full capture matrix |
| AUD-003 | P1 | `src/app/layout.tsx:27`; no Poppins/Noto/i18n matches | EN/AM behavior and Amharic typography required by the brief are absent | Add/restore locale and font setup only after confirming current product requirements |
| AUD-004 | P1 | `pnpm lint`: `src/components/ui/sidebar.tsx:611`, `src/hooks/use-mobile.ts:14`, `src/sections/Notification.tsx:52` | CI-quality lint fails before refinements can be trusted | Fix or isolate existing lint failures in a separate non-motion change |
| AUD-005 | P1 | `src/app/globals.css:149-166,255-283`; many `shadow-*`/gradient matches | Violates stated no-shadow/no-gradient/solid-border rules, especially in legacy effects | Remove or quarantine unused legacy effects only after screenshot comparison |
| AUD-006 | P1 | `src/components/ImageSlider.tsx:15-19`, lint warning line 19 | Slider timer hook has missing dependency warning and autoplay behavior is not tokenized | Stabilize callback/dependency pattern and add a shared interval token plus pause control |
| AUD-007 | P1 | `src/components/ImageSlider.tsx:23-27`, `GalleryGrid.tsx:10-11`, `StatCounter.tsx:10-29` | Active animations lack reduced-motion coverage | Add shared reduced-motion behavior without changing content/layout |
| AUD-008 | P1 | `src/components/StatCounter.tsx:13-29` | Four independent observers and per-frame React updates may create avoidable work | Use one shared observer/animation utility or preserve behavior with measured batching |
| AUD-009 | P1 | `src/components/GodcusboSite.tsx:44`, `globals.css:195-202` | Background image marquee repeats large images behind content and never pauses | Reduce image duplication/opacity and add hover/focus/reduced-motion behavior after measuring |
| AUD-010 | P1 | `src/components/GodcusboSite.tsx:28-35` versus legacy `src/sections/NavBar.tsx:34-151` | Two header implementations with different behavior; active one lacks mobile drawer/sticky bottom actions | Remove or quarantine dead duplicate only after route/browser comparison |
| AUD-011 | P1 | `src/components/GodcusboSite.tsx:50-52` | Forms have no error, success, loading, honeypot, rate limiting, or submission logic | Do not invent API behavior; document/implement only with confirmed backend contract |
| AUD-012 | P2 | `src/app/globals.css:16-120` plus hard-coded classes in `GodcusboSite.tsx` | Brand tokens, motion tokens, radius, spacing, and breakpoints are not centrally governed | Introduce only additive named variables preserving existing values |
| AUD-013 | P2 | `src/components/ImageSlider.tsx:25-27` | Slider arrows have labels but no explicit focus-visible/disabled/loading treatment | Add visible focus ring and consistent pressed state |
| AUD-014 | P2 | `src/components/GalleryGrid.tsx:10-11` | Gallery loading is progressive but has no skeleton/empty/error state | Add a flat mint skeleton/error state consistent with current borders |
| AUD-015 | P2 | Dynamic catch-all `src/app/[...slug]/page.tsx:1-7` | Route-specific metadata/semantics are not visibly implemented; one dynamic page serves all content | Preserve routes but add route metadata only if source-of-truth requirements are confirmed |

## 9. KEEP LIST — do not change

The following are hard constraints for any later refinement run:

1. **All copy/content** in `src/components/GodcusboSite.tsx`, `src/lib/godcusbo-images.ts`, legal pages, and the supplied content brief. Do not rewrite facts, names, numbers, phone numbers, product claims, or TODO status.
2. **Routes and navigation structure** in `src/app/[...slug]/page.tsx:1-7`, `src/app/page.tsx`, and `GodcusboSite.tsx:15-18`. Do not remove or rename requested routes.
3. **Section order and page layout structure** in `GodcusboSite.tsx:56-81`. Refinement may tune effects only; it must not reorder or remove sections.
4. **EN/AM behavior**: current code does not provide it, so a later agent must not silently invent or remove a locale contract. Any locale work must be explicit and separate.
5. **Form fields and future API logic**: preserve `ContactForm` and `InvestorForm` fields in `GodcusboSite.tsx:50-52`; do not change field names/meaning or invent submission behavior.
6. **SEO metadata and favicon** in `src/app/layout.tsx:10-17`, plus `src/app/robots.ts` and `src/app/sitemap.ts`.
7. **Theme token names/values** in `src/app/globals.css:16-120`, and current brand utility colors in active GODCUSBO components unless a measured contrast failure proves a change necessary.
8. **Button spec**: light/green primary treatment with strong white text; measured white on `#166534` is `7.13:1`, above the 4.5:1 threshold.
9. **No-shadow/no-gradient/solid-border rule** for any new or refined active GODCUSBO effect; do not add more shadows or gradients.
10. **Glassy header with WhatsApp icon button** in `GodcusboSite.tsx:29-35`; preserve header placement and actions.
11. **Absence of the announcement bar and privacy/terms links from the active shell**; do not reintroduce the legacy `Notification` bar or legal links into the active footer without explicit scope.
12. **Count-up behavior** in `StatCounter.tsx:10-31`: numeric stats count up; CES 70:2017 remains static.
13. **Accessibility behaviors already present**: slider button labels, hover/focus pause, `alt` text, native labels, lazy gallery images, and reduced-motion handling already present in `globals.css:242-246` must remain or improve.
14. **Current Lighthouse scores as a floor**: no scores were obtained in this environment, so the first valid browser-enabled run must establish the floor before refinements.
15. **Component props/public APIs**: preserve `ImageSlider` props (`images`, `alt`, `compact`), `GalleryGrid` images prop, `NetworkSlider`, `StatCounter`, and `GodcusboSite` path prop.
16. **File/folder structure and supplied image folders**: preserve `public/godcusbo/gallery`, `images/about`, `images/products`, `images/works`, `images/team`, and the active source locations.
17. **Brand identity**: GODCUSBO, the Afdher cooperative legal name, the circular logo/favicon, and contact links must not change.

## 10. Opportunities ranked by value versus risk

| Rank | Opportunity | Value | Risk | Why |
|---:|---|---|---|---|
| 1 | Add a shared active motion token layer using the current measured values | High | Low | Improves consistency without changing visual intent |
| 2 | Add reduced-motion handling to active slider, gallery, count-up, and view transitions | High | Low | Direct accessibility improvement; preserve static final states |
| 3 | Add visible focus-visible/pressed states to active slider and form controls | High | Low | Improves keyboard usability without layout change |
| 4 | Consolidate active reveal observation/batching after browser measurement | Medium | Medium | Could reduce work, but requires regression screenshots |
| 5 | Add slider pause control and consistent timer behavior | Medium | Medium | Improves autoplay accessibility while preserving content |
| 6 | Quarantine unused legacy motion/style components | Medium | Medium/high | Removes conflicting rules, but needs source-usage confirmation and route screenshots |
| 7 | Add flat loading/error states to gallery/forms | Medium | Low | Improves perceived polish without gradients/shadows |
| 8 | Add route-specific metadata/locale work | High product value | High scope | Not an animation-only change; should be separate and explicitly authorized |

## 11. Audit conclusion

The current source builds and typechecks, but the audit cannot claim a visual/performance baseline because the requested Git checkout and browser tooling are missing. The most important safe refinement targets are reduced-motion coverage, shared motion values, focus states, and active/legacy effect separation. No refinement code was changed in this audit.
