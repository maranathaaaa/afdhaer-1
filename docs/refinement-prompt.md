# Safe GODCUSBO animation and styling refinement prompt

You are refining the GODCUSBO Next.js site in the real `xeureka/Afdher` repository on `main`. The goal is to improve animation consistency, perceived polish, focus states, and runtime safety without changing content, routes, layout structure, brand identity, or any crucial behavior. The audit found that the available workspace was not the requested Git checkout, so first verify the real checkout and re-run the baseline there. The immutable visual baseline is the Git tag `stable-ui-baseline` and the screenshot folder `/docs/audit/baseline/`; if either is absent, stop and report before editing.

## Hard KEEP LIST

- Preserve all copy/content, facts, product claims, names, numbers, TODO status, phone numbers, emails, and image-folder meaning.
- Preserve the route and navigation structure in `src/app/[...slug]/page.tsx`, `src/app/page.tsx`, and `src/components/GodcusboSite.tsx`.
- Preserve section order and page layout structure in `src/components/GodcusboSite.tsx`.
- Do not invent, remove, or silently alter EN/AM behavior. Current audit evidence shows `src/app/layout.tsx:27` is English-only and no Noto Sans Ethiopic/i18n setup was found; locale work requires explicit scope.
- Preserve all `ContactForm` and `InvestorForm` fields and any confirmed API contract. Do not invent submission behavior.
- Preserve SEO metadata/favicon in `src/app/layout.tsx`, robots, sitemap, and any JSON-LD if present in the real checkout.
- Preserve theme token names/values and current GODCUSBO brand colors/fonts unless a measured contrast defect requires an explicit exception.
- Preserve the green primary button with strong white text. The current measured white on `#166534` ratio is `7.13:1`.
- Add no shadows, drop-shadows, text-shadows, gradients, or new visual effects that violate the solid-border design rule.
- Preserve the glassy header and WhatsApp icon button in `src/components/GodcusboSite.tsx:29-35`.
- Do not reintroduce the legacy announcement bar or privacy/terms links into the active shell.
- Preserve count-up behavior in `src/components/StatCounter.tsx`; numeric stats count, CES 70:2017 stays static.
- Preserve existing accessible labels, hover/focus pause behavior, image alt text, lazy loading, and current reduced-motion behavior; improvements are allowed, regressions are not.
- Treat the first valid Lighthouse scores as a floor. Lighthouse and bundle size must not get worse.
- Preserve public component props/APIs: `ImageSlider(images, alt, compact)`, `GalleryGrid(images)`, `NetworkSlider`, `StatCounter`, and `GodcusboSite(path)`.
- Preserve source/file/folder structure and the supplied image folders: `images/about`, `images/products`, `images/works`, `images/team`, and `public/godcusbo/gallery`.
- Preserve GODCUSBO branding, the Afdher legal name, circular logo/favicon, and contact links.

## Audit findings to address, in priority order

### R1 — AUD-007 / AUD-006: unify active motion and reduced-motion behavior

- Files: `src/components/ImageSlider.tsx`, `src/components/GalleryGrid.tsx`, `src/components/StatCounter.tsx`, `src/app/globals.css`.
- Current behavior: slider interval `4200ms` at `ImageSlider.tsx:17`; image opacity transition `700ms` at line 23; gallery reveal/hover `700ms` at `GalleryGrid.tsx:10-11`; count-up duration `1500ms` at `StatCounter.tsx:17`; reduced motion currently covers only network/story marquee at `globals.css:242-246`.
- Target: add shared CSS variables for durations/easings while preserving current values; add reduced-motion states that disable autoplay/transform/reveal motion and show the final/static content immediately. Keep CES 70:2017 static. Do not change layout.
- Acceptance: all active animations have a reduced-motion branch; `ImageSlider` has no lint warning about `next` dependencies; slider remains keyboard accessible and hover/focus pause remains; no new dependency.
- Risk: Low/medium.
- Rollback: revert the single commit for R1; restore `stable-ui-baseline` if screenshot comparison changes KEEP-LIST areas.

### R2 — AUD-013: focus and press states for active controls

- Files: `src/components/ImageSlider.tsx`, `src/components/GodcusboSite.tsx`, `src/app/globals.css`.
- Current behavior: slider buttons have `aria-label`, hover styles, and no explicit `focus-visible` or disabled/loading state (`ImageSlider.tsx:25-27`); form inputs only change border color on focus (`GodcusboSite.tsx:50-52`).
- Target: add a visible `outline`/ring focus-visible treatment using existing ring tokens; add consistent pressed/active states; do not add shadows or change control dimensions/layout.
- Acceptance: keyboard tab path visibly identifies header, buttons, slider arrows/dots, links, inputs, selects, checkboxes, and submit buttons; focus never disappears; contrast remains at least 4.5:1 for text.
- Risk: Low.
- Rollback: revert R2 only.

### R3 — AUD-008: reduce observer/state overhead only if measured

- Files: `src/components/NetworkSlider.tsx`, `src/components/StatCounter.tsx`, any new active utility file.
- Current behavior: separate IntersectionObservers in `NetworkSlider.tsx:14` and each `StatCounter.tsx:13`; count-up calls React state every animation frame (`StatCounter.tsx:18-24`).
- Target: consolidate only if profiling demonstrates measurable benefit; preserve one-time trigger, final values, tabular numbers, and static CES behavior. Use compositor-friendly transforms/opacity only.
- Acceptance: no visible timing regression; same final values; no layout shift; no increase in JS bundle; before/after performance numbers documented.
- Risk: Medium.
- Rollback: revert R3 immediately if screenshots, CLS, or behavior regress.

### R4 — AUD-009: make the background marquee safe and controllable

- Files: `src/components/GodcusboSite.tsx:44-46`, `src/app/globals.css:195-202`.
- Current behavior: a duplicated image track runs at `70s linear`, opacity 20%, behind the dark process section; it has no pause control.
- Target: retain the same dark background and transparent image treatment, but pause on hover/focus where applicable, stop/reduce motion under `prefers-reduced-motion`, and avoid unnecessary duplicated image cost if the measured rendering cost is material.
- Acceptance: no content contrast regression; background stays behind content; no extra layout shift; reduced-motion is static; screenshot diff shows only the intended motion treatment.
- Risk: Medium.
- Rollback: revert R4.

### R5 — AUD-006 / AUD-014: unify slider and gallery loading behavior

- Files: `src/components/ImageSlider.tsx`, `src/components/GalleryGrid.tsx`.
- Current behavior: active slider uses autoplay/touch/swipe; gallery progressively reveals on `onLoad` but has no skeleton/error state.
- Target: preserve the current content and dimensions; add a flat mint loading state and an accessible error fallback if needed; maintain lazy loading and pause on hover/focus; keep route sliders compact.
- Acceptance: no blank layout or unexpected height shift while images load; arrows/dots remain keyboard reachable; no gradient/shadow additions; lazy image behavior is preserved.
- Risk: Medium.
- Rollback: revert R5.

### R6 — AUD-005 / AUD-010: quarantine legacy duplicate motion only after route proof

- Files: legacy `src/sections/*`, `src/components/Section-one.tsx`, `Section-two.tsx`, `src/components/ui/*`, `src/sections/Notification.tsx`, `package.json`.
- Current behavior: active `page.tsx` uses only `GodcusboSite`, while legacy files retain shadows, gradients, duplicate header/hero/footer, Framer Motion imports, and an announcement bar. Lint still scans them and fails.
- Target: do not delete or rewrite anything until the real route usage and build graph are verified. If safe, isolate/remove dead code in a separate change, preserving active public APIs and routes.
- Acceptance: lint errors are resolved only through justified source changes; active screenshots are unchanged; no dependency is removed unless bundle/build evidence proves it is unused and the size change is recorded.
- Risk: High.
- Rollback: revert the entire isolated commit; never combine with motion polish changes.

### R7 — AUD-012: introduce named motion tokens without changing visual values

- Files: `src/app/globals.css` and active components only.
- Current behavior: values are hard-coded: 220ms, 560ms, 700ms, 1500ms, 4200ms, 32s, 70s, 60ms stagger, and `ease`/cubic-bezier values.
- Target: define named variables matching those exact values first; migrate one active component at a time. Do not change color token values, radius, spacing, layout, or copy.
- Acceptance: computed visual behavior matches baseline; every changed variable has a source reference in the audit; no magic motion value is introduced in the migrated component.
- Risk: Low.
- Rollback: revert R7.

## Execution rules

1. Work only in the real `xeureka/Afdher` checkout on `main`. Do not edit the current non-Git `/home/eureka/Desktop/Code/Gesem` tree for the refinement run.
2. Make one small change per commit. Commit directly to `main` with a type-prefixed subject of no more than 72 characters, a blank line, then a body explaining what changed, why, files touched, and the audit finding ID.
3. Before every commit run install checks as appropriate, lint, typecheck, build, and project tests. Do not hide existing lint failures; report them separately.
4. After every commit, rerun Playwright captures for affected routes and compare against `/docs/audit/baseline` with an agreed pixel-diff threshold. Any unexpected change in KEEP-LIST areas is a failure and must be reverted immediately.
5. Push after every commit with `git push origin main`. If push authentication fails, stop immediately and report the exact error.
6. Do not add a dependency unless the audit shows a measured need. If adding one is justified, record the exact package and bundle-size delta before committing.
7. Never change content, routes, layout order, forms/API contracts, metadata, logo/favicon, locale contract, or public component APIs as part of animation polish.

## Stop condition

If two consecutive changes cause regressions, stop work, revert to the last good commit, and report the two regressions, affected screenshots/routes, measurements, and the last good commit SHA.

## Final report format

Report:

- Finding IDs changed, with exact files and a short before/after description.
- Lighthouse Performance, Accessibility, Best Practices, SEO, LCP, CLS, and TBT before/after for `/`, `/products`, `/invest`, and `/contact`.
- JavaScript bundle size per affected route and animation/slider library contribution before/after.
- Screenshot paths and pixel-diff threshold/results for every affected route and viewport/locale.
- Reduced-motion verification results.
- Lint/typecheck/build/test results.
- Any deferred finding and the reason.
- Commit SHAs and push status.

Do not execute this refinement prompt during the audit. This document is the handoff for a later controlled run.
