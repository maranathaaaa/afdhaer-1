# GODCUSBO safe refinement handoff

Work on `/home/eureka/Desktop/Code/Gesem`, branch `main`, from the current commits after `68358d4`. The audit and first refinement pass already removed dead legacy UI, added shared tokens, unified active motion, added reduced-motion behavior, mobile navigation/actions, gallery loading/error states, and Poppins/Noto Sans Ethiopic loading. The goal of the next run is measured performance/accessibility polish only—not a redesign. The immutable visual reference is tag `stable-ui-baseline` (`ffe9e00`) and the baseline screenshots in `docs/audit/baseline/`; phase evidence is in `docs/yc-polish/phase2`, `phase3`, `phase4`, and `phase6`.

## Hard constraints

- Never rewrite copy, facts, names, numbers, phone/email/product claims, image meaning, legal content, routes, navigation, section order, layout structure, form fields/meaning, SEO metadata, favicon, robots, sitemap, logo, legal name, or contact links.
- Preserve public props for `ImageSlider(images, alt, compact)`, `GalleryGrid(images)`, `NetworkSlider`, `StatCounter`, and `GodcusboSite(path)` and the current `src`/`public/godcusbo` structure.
- Preserve token names and current brand values in `src/app/globals.css`, including action green `#166534` and the verified white contrast ratio `7.13:1`.
- Add no box-shadow, drop-shadow, text-shadow, CSS gradients, gradient masks, or shimmer gradients. Use solid borders, flat tints, spacing, type, transform, and opacity.
- Preserve the glass header and WhatsApp button, no announcement bar, no privacy/terms footer links, count-up behavior, static CES 70:2017, existing alt text/lazy loading/labels/pause behavior, and current Lighthouse results as a floor.
- Do not add dependencies unless a measured need is proven and the exact bundle delta is reported.
- Reduced motion must stop autoplay, marquee, reveals, zooms, and transitions while keeping final/static content visible.

## Current evidence and remaining findings

- Lighthouse final reports are `docs/audit/lighthouse-final/{home,products,invest,contact}.json`: Performance 70/72/71/67; Accessibility 85/88/94/94; Best Practices 96; SEO 100; LCP 1318.854/1752.501/1326.756/1352.611ms; CLS 0 on all; TBT 3774.573/1707/2991/6353.695ms.
- Generated JS chunk snapshot is 669647 bytes from `du -cb .next/static/chunks/*.js`; route-specific contribution was not available.
- AUD-003 is partial: fonts exist, but translated `/am` dictionaries/routing are deferred.
- AUD-009 is partial: the story background is capped to six lazy images and reduced-motion safe, but is pointer-events-none and has no interactive pause.
- AUD-011 is deferred: forms have no supplied API/email contract; do not invent one.
- AUD-015 is partial: dynamic routes remain; route-specific metadata/static params are broader SEO scope.
- No CSS shadow/drop-shadow/text-shadow remains under `src`; SVG asset gradient definitions remain untouched.

## Prioritized plan

1. **PERF-001 / AUD-008:** profile TBT and bundle cost. Inspect Lighthouse audit details and a production trace before editing. Touch only files proven responsible. Animate only transform/opacity. Acceptance: no content/layout/route diff, CLS remains 0, each Lighthouse category does not fall, and TBT improves on the affected route. Risk: medium. Roll back the single commit if any baseline area changes.
2. **A11Y-001 / AUD-003:** inspect the current Lighthouse accessibility failures and fix only evidenced semantics/focus/contrast defects. Do not begin Amharic translation in this run. Acceptance: Accessibility reaches at least 95 where possible, all active controls retain visible focus, and no text clips at 360px. Risk: low/medium.
3. **MOTION-001 / AUD-009:** if profiling shows story background cost, pause its track while off-screen using the existing observer pattern or remove unnecessary duplicate DOM while keeping the dark section and image treatment unchanged. Acceptance: reduced motion is static, text contrast remains unchanged, no layout shift, and no new gradients/shadows. Risk: medium.
4. **SEO-001 / AUD-015:** only if the client confirms the SEO metadata contract, add route metadata/static params without changing route names or content. Acceptance: sitemap/robots/favicon remain intact and all route screenshots preserve structure. Risk: medium.
5. **FORMS-001 / AUD-011:** stop and request the approved API/email/rate-limit contract if form behavior is required. Never guess Resend/SMTP, secrets, response times, validation names, or reference-code behavior.

## Execution rules

- Work directly on `main`. One small logical change per commit, with a type-prefixed imperative subject of 72 characters or fewer, blank line, then files, reason, and finding ID.
- Before every commit run `pnpm lint`, `pnpm exec tsc --noEmit`, `pnpm build`, and project tests if present. Run Lighthouse on all four sampled routes for performance work.
- Capture affected routes with Playwright at relevant widths and compare with `docs/audit/baseline/`; use an agreed pixel-diff threshold and treat unexpected KEEP-LIST changes as failure.
- Push only if a remote is configured and authentication works. If push authentication fails, stop and report the exact error. The current repository has no remote.
- If two consecutive changes cause regressions, stop, revert to the last good commit, and report both regressions and measurements.

## Final report

Report finding IDs changed; exact files; before/after Lighthouse categories, LCP, CLS, TBT; JS bundle sizes and dependency deltas; screenshot paths and diff results; reduced-motion and keyboard results; lint/typecheck/build/tests; deferred work and reasons; commit SHAs and push status. Do not claim an improvement without a command or captured artifact.
