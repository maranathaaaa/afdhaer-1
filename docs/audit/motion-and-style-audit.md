# GODCUSBO animation and styling audit

Audited workspace: `/home/eureka/Desktop/Code/Gesem`, branch `main`, date 2026-12-02. The requested `xeureka/Afdher` checkout was not present, so a local safety snapshot was created and no remote push was possible. The active UI is `src/components/GodcusboSite.tsx` and its active child components.

## 1. Executive summary

1. The active site now builds cleanly after removing confirmed-dead legacy UI and motion dependencies.
2. A `stable-ui-baseline` tag points to the pre-refinement commit `ffe9e00`.
3. Playwright/Chromium and Lighthouse are installed; 152 baseline route/locale/viewport screenshots are in `docs/audit/baseline/`.
4. Motion is now tokenized in `src/app/globals.css` and documented in `docs/motion-spec.md`.
5. Shared reveal, header scroll state, button/card feedback, slider pause controls, direct-DOM count-up, mobile menu, action bar, and gallery loading/error states are implemented.
6. No CSS `box-shadow`, `drop-shadow`, or `text-shadow` remains under `src`; remaining gradient matches are existing SVG asset definitions.
7. Lighthouse shows CLS 0 on all four sampled routes, but Performance and TBT remain below requested targets.
8. The mobile menu and sticky action bar are additive and preserve routes, copy, and contact links.
9. English is the current rendered content; Amharic font support is loaded, but translated `/am` content is not implemented.
10. No remote is configured, so commits are local and must be pushed only after a remote is supplied.

The final 360px QA pass initially found `/quote` and `/contact` overflow from the existing form/contact-card min-content widths. Commits `8a6857c` and `fe70622` constrain those existing children and wrap contact labels; the rerun reports `scrollWidth = clientWidth = 360` for both routes.

## 2. Safety net and verification

| Check | Result | Evidence |
|---|---|---|
| Working tree | Local Git repository initialized on `main` | `git log`: `ffe9e00` initial snapshot |
| Baseline tag | Created at `ffe9e00` | `git tag stable-ui-baseline` |
| Backup | Created before initialization | `../Gesem-backup-20261202-1320` |
| Node/pnpm | Node `v24.18.0`, pnpm `11.23.0` | command output |
| Next | `16.2.6` | build output/package lock |
| Playwright | `@playwright/test 1.65.1`, Chromium installed | package/install command |
| Lint/typecheck/build | Passed after every refinement commit | `pnpm lint`, `pnpm exec tsc --noEmit`, `pnpm build` |
| Push | Not attempted: no `origin` remote exists | `git remote -v` empty |

Screenshots: 19 routes × 4 widths × 2 locale labels = 152 files in `docs/audit/baseline/`. The `am` captures are current English UI with `lang=am` because source translation is not present. Hover/focus evidence is in `docs/audit/findings/`.

## 3. Token and styling inventory

| Group | Values | File |
|---|---|---|
| Brand | `--forest #14532d`, `--action #166534`, `--action-hover #14532d`, `--mint #dcfce7`, `--mint-wash #f0fdf4`, `--ink #171717`, `--ink-muted #525252`, `--paper #fff`, `--line #e5e7eb` | `src/app/globals.css:54-62` |
| Radius | 8/12/16/24px and pill | `src/app/globals.css:63-67` |
| Borders/z-index | 1px/2px; base 1, sticky 30, header 40, menu 50, toast 60 | `src/app/globals.css:68-77` |
| Spacing | 96px desktop, 64px mobile section rhythm | `src/app/globals.css:78-79` |
| Motion | ease-out/ease-in-out; 120/200/400/640/900ms; 60ms stagger; 16px reveal; -4px card; -2px button; .98 press | `src/app/globals.css:80-92` |
| Fonts | Poppins Latin and Noto Sans Ethiopic, weights 400/500/600/700, `display: swap` | `src/app/layout.tsx:2-19` |
| Font application | Poppins default, Ethiopic for `:lang(am)` | `src/app/layout.tsx:39`, `src/app/globals.css:136-141` |
| Breakpoints | Tailwind `sm`, `md`, `lg`, `xl`; no custom map | active utility classes in `GodcusboSite.tsx` |

### Styling effects

| Effect | Implementation | Status |
|---|---|---|
| Glass header | Fixed, white alpha, `backdrop-blur-xl`, border; `.is-scrolled` after `scrollY > 8` | `GodcusboSite.tsx:31-36`, `HeaderBehavior.tsx`, CSS `site-header` |
| Cards/buttons | `.card-polish` and `.button-polish`, transform/color/border/opacity only | `globals.css:235-258`; no shadows |
| Reveals | One `RevealProvider` observer over `[data-reveal]`, with child item state | `RevealProvider.tsx`, `globals.css:261-275` |
| Slider | Labeled arrows, dots, play/pause, hover/focus pause, hidden-tab pause, swipe | `ImageSlider.tsx:15-39` |
| Forms | Native labels/fields and focus border; no API contract supplied | `GodcusboSite.tsx:52-53` |
| Gallery | Lazy images, flat mint pulse skeleton, per-tile fallback | `GalleryGrid.tsx:8-17` |
| Mobile menu/actions | Full-screen sheet with Escape close/focus/scroll lock; mobile call/WhatsApp/quote bar | `MobileMenu.tsx`, `StickyActionBar.tsx` |
| Dark process section | Solid dark background, six-image capped lazy track, paint containment | `GodcusboSite.tsx:46`, `globals.css:307-319` |

Rule scan after changes: `box-shadow`, `drop-shadow`, and `text-shadow` under `src` = 0; CSS `@keyframes` = 5; `IntersectionObserver` = 3; `!important` = 8, all reduced-motion overrides; `gradient` = 12, all existing SVG asset definitions, not CSS or active components.

## 4. Motion inventory and analysis

| Component/file | Trigger | Effect/timing | Reduced motion | Risk |
|---|---|---|---|---|
| `RevealProvider.tsx`, `globals.css:261-275` | IntersectionObserver | opacity + 16px translate, 400ms ease-out, 60ms stagger, once | static visible state | Low |
| `AnimatedHeadline.tsx`, `globals.css:285-301` | Hero reveal/load | word rise, 900ms ease-out, 60ms stagger | no movement | Medium |
| `ImageSlider.tsx`, `globals.css:310-319` | 4200ms timer/click/swipe | 800ms opacity and 1.04 zoom | autoplay/animation stop | Medium |
| `NetworkSlider.tsx`, `globals.css:185-231` | visibility/load | 32s marquee, 640ms pill pop, 60ms stagger | static wrapped pills | Medium |
| `StatCounter.tsx:10-37` | visibility | 1500ms RAF ease-out direct text update | final value immediately | Low/medium |
| `GalleryGrid.tsx:8-17` | image load/hover | 700ms reveal and image scale | global override | Medium |
| `StoryBackgroundSlider`, `globals.css:203-319` | load | 70s transform marquee, six images | static | Medium |
| `HeaderBehavior.tsx`, `globals.css:224-232` | scroll | color/border transition after 8px | instant | Low |
| View Transition, `globals.css:4-14` | route navigation | 260ms root fade | disabled | Low |

Active transforms are compositor-friendly. Count-up no longer calls React state each frame. Network pills no longer set `will-change` individually; only the background track uses it. The passive header scroll listener is the only scroll listener. Autoplay pauses on hover, focus, hidden document, explicit pause, and reduced motion. Static route cards have no new tabs/maps/API states because those would expand product scope.

## 5. Lighthouse measurements

Command: `pnpm dlx lighthouse http://127.0.0.1:3000/<route> --quiet --chrome-flags='--headless=new --no-sandbox' --only-categories=performance,accessibility,best-practices,seo --form-factor=mobile`.

| Route | Performance | Accessibility | Best Practices | SEO | LCP ms | CLS | TBT ms |
|---|---:|---:|---:|---:|---:|---:|---:|
| `/` | 70 | 85 | 96 | 100 | 1318.854 | 0 | 3774.573 |
| `/products` | 72 | 88 | 96 | 100 | 1752.501 | 0 | 1707.000 |
| `/invest` | 71 | 94 | 96 | 100 | 1326.756 | 0 | 2991.000 |
| `/contact` | 67 | 94 | 96 | 100 | 1352.611 | 0 | 6353.695 |

Raw reports: `docs/audit/lighthouse-final/*.json`. Performance targets of 90 and some Accessibility targets of 95 are not met; this is recorded rather than hidden. LCP and CLS targets are met. TBT remains high.

Bundle snapshot: `du -cb .next/static/chunks/*.js` reported `669647` bytes for generated JavaScript chunks. No framer-motion/motion dependency remains in `package.json`; animation code is local CSS/React. Route-specific contribution splitting was not available from the current build output.

## 6. Findings and status

| ID | Severity | Status | Evidence/impact |
|---|---|---|---|
| AUD-001 | P0 | Resolved locally | Git initialized on `main`, snapshot/tag created; push deferred because no remote exists. |
| AUD-002 | P0 | Resolved locally | Playwright Chromium and Lighthouse installed; baseline and final reports captured. |
| AUD-003 | P1 | Partially resolved | Fonts loaded in `layout.tsx`; translated `/am` dictionaries/routing deferred. |
| AUD-004 | P1 | Resolved | Dead lint-failing files removed; lint passes. |
| AUD-005 | P1 | Resolved for active source | Dead legacy effects removed; active source has zero shadow/drop-shadow/text-shadow matches. SVG gradients untouched. |
| AUD-006 | P1 | Resolved | Stable slider callbacks, timer, controls, hidden-tab pause, reduced-motion handling. |
| AUD-007 | P1 | Resolved for active effects | Shared tokens/reduced-motion cover reveal, headline, slider, gallery, counter, marquee, view transition. |
| AUD-008 | P1 | Resolved | Direct-DOM RAF count-up with one-time observer and final-value label. |
| AUD-009 | P1 | Partially resolved | Story track capped/lazy/sized/contained and reduced-motion safe; pointer-events-none background cannot provide interactive pause. |
| AUD-010 | P1 | Resolved | Dead duplicate header removed; active mobile menu and sticky actions added. |
| AUD-011 | P1 | Partially resolved | Mobile overflow is fixed and visible forms remain intact; no server/API/email contract was supplied, so no backend was invented. |
| AUD-012 | P2 | Resolved | Named brand/geometry/z-index/spacing/motion tokens added and documented. |
| AUD-013 | P2 | Resolved | Shared focus and pressed states added to active controls/cards. |
| AUD-014 | P2 | Resolved | Flat gallery skeleton and per-tile error fallback added. |
| AUD-015 | P2 | Partially resolved | Existing dynamic route structure preserved; route-specific metadata/static params deferred as broader SEO scope. |

## 7. KEEP LIST — do not change

Keep exactly: all copy/content in `GodcusboSite.tsx`, `src/lib/godcusbo-images.ts`, and legal pages; routes/nav in `src/app/[...slug]/page.tsx`, `src/app/page.tsx`, and `GodcusboSite.tsx`; section order and DOM structure; form fields and meaning in `ContactForm`/`InvestorForm`; SEO metadata, favicon, robots, sitemap; brand token names/values; Poppins/Noto fonts; green primary buttons and verified white-on-`#166534` 7.13:1 contrast; no shadows/gradients/announcement bar/legal footer links; glass header and WhatsApp action; count-up values with static CES badge; existing accessibility labels, lazy images and reduced-motion behavior; public props for `ImageSlider`, `GalleryGrid`, `NetworkSlider`, `StatCounter`, and `GodcusboSite`; file/folder/image structure; GODCUSBO logo, legal name, phone, email, Facebook and WhatsApp links. Current Lighthouse results are the floor.

## 8. Highest-value remaining opportunities

1. Profile production bundles and reduce TBT, especially `/contact`, without changing layout/content.
2. Inspect Lighthouse accessibility audit details and make only semantic/focus corrections.
3. Implement the client-approved inquiry API/validation contract separately; do not guess provider or rate limits.
4. Complete typed Amharic content and `/am` routing only after native review.
5. Add route metadata/static params only if the SEO contract is confirmed.

## 9. Commit trail

`ffe9e00` baseline snapshot; `a48f631` legacy cleanup; `13717f5` tokens; `33d49cf` motion refinement; `177869e` mobile UI/loading; `68358d4` typography. Each commit passed lint, typecheck and build. Push is pending because no remote is configured.
