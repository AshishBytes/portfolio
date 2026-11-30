# Links page roadmap

This document is the working plan for the overall `apps/links` page, including its design, content, and any justified update automation. The creator-style profile is the chosen direction for the page, not a separate site or a limited subtask. Read this before implementing the next stage. It records verified facts separately from decisions and ideas so future work does not turn assumptions into content.

## Current status

**Overall: In progress — creator-profile portal implemented from verified config only.** Campaign-style selected work, audience demographics, and automation remain omitted until Ashish supplies verified sources.

| Area | Status | Evidence / next step |
|---|---|---|
| Existing Next.js app and config-backed profile/social links | Complete (existing) | Verified in `apps/links/app/page.tsx` and `packages/config`. |
| Original visual direction | Complete (current pass) | Dark dossier layout in `apps/links/app/globals.css`; no shared UI with `apps/portfolio`. |
| Content inventory and verified sources | Partial | Inventory lists repo-backed fields. Campaign titles, audience stats, and extra biography remain unresolved. |
| Creator-style sections | Complete for verified data | Intro, particulars, destinations (portfolio/GitHub), platforms, enquiry. No invented campaigns or follower counts. |
| Links-page-specific data model | Complete (local) | `apps/links/app/content.ts` derives presentation from `@repo/config`. |
| Automatic content updates | Not started | Identify a reliable permitted source and desired update behavior before choosing an implementation. |
| Responsive/accessibility/metadata review | In progress | Review desktop and mobile in the browser after lint/build. |
| Build verification and merge review | In progress | Run existing lint/build scripts; present diff for review. Merge only when Ashish asks. |

### Feature checklist

- [x] Keep the page in the existing Next.js `apps/links` app.
- [x] Keep shared identity and social links sourced from `@repo/config`.
- [x] Apply an initial original visual refresh, separate from portfolio UI.
- [x] Keep the existing tagline until creator-focused copy is supplied.
- [x] Render destinations from verified Portfolio and GitHub URLs (blog still gated).
- [x] Show existing `site.metrics` until creator-facing stats and sources are approved.
- [ ] Decide which content, if any, should update automatically.
- [x] Implement and review responsive page sections and empty/failure states.
- [x] Run lint and build; present the branch for approval. Merge only when Ashish asks.

## Branch and integration plan

- Do all roadmap and links-page implementation on `links-page-enhancement` (or a clearly named follow-up task branch if the work is split).
- Keep changes reviewable and scoped to the links-page effort. Do not push, merge, or change deployment behavior without an explicit instruction to do so.
- Once the agreed work is implemented and verified, summarize the diff and checks for Ashish to review. Merge this branch into `main` only after Ashish confirms the result is successful and asks to merge. Never force-push, rebase, reset, or delete branches.

## Agreed direction

- Keep the existing `apps/links` Next.js app.
- Use the CreatorsMela talent page as inspiration for the profile's information hierarchy and presentation: profile introduction, selected work, platform links, and contact details. Do not copy its design, copy, or creator data.
- Use the `Amit-kharod/codeman` repository as a reference for separating content data from page rendering and for the possibility of automated updates.
- Plan first, then implement in reviewable stages. Do not add automation until the content sources and update behavior are decided.

## Verified repository facts

- `apps/links` is a Next.js App Router app. Its scripts include `dev`, `build`, `lint`, and `start`.
- The links page currently reads `profiles` and `site` from `@repo/config` and renders the profile intro, portfolio/blog links, and social/contact links.
- Shared identity and social profile data live in `packages/config`. Repository guidance says shared data belongs there, portfolio content remains in `apps/portfolio/src/content/*.ts`, and the apps must not share UI.
- `apps/main` is frozen and must not be edited.
- Live origins in the supplied repository guidance are `https://ashishbytes.vercel.app` (portfolio) and `https://ashishlinks.vercel.app` (links). Do not change origins, redirects, DNS, `vercel.json`, or `netlify.toml` without explicit approval.
- The Wappalyzer CSV supplied in this conversation reports Next.js, React, Tailwind CSS, and Vercel for CreatorsMela. A technology detection export does not establish its source code, design implementation, or publishing workflow.

## Reference observations (verified)

- CreatorsMela's talent page includes a profile intro, platform/creator details, stats, selected campaigns, and links. Its facts belong to that creator and must never be copied into Ashish's page.
- `Amit-kharod/codeman` has an `index.html` and a `data.json`. The page fetches `data.json` and uses it to render dated episodes, shorts, and associated links. This demonstrates data-driven rendering.
- The inspected files do **not** establish that GitHub Actions updates `data.json`. Do not describe this example as automated until a workflow or other update mechanism is verified directly.

## Roadmap

### Stage 1 — Agree on content and sources

Create a content inventory before adding sections. For every item, record its label, URL, source, whether it is verified, and who or what updates it.

Potential sections to consider (not yet approved content):

- Profile introduction and bio.
- Social and contact links.
- Selected work, projects, or creator posts.
- Optional public metrics, only if a reliable source and update cadence are agreed.

**Do not invent** biography, audience metrics, campaign history, platform handles, project outcomes, or update schedules. Ask Ashish for missing personal facts, or omit them until verified.

### Stage 2 — Define a typed content model

After the content inventory is approved, decide whether creator-specific content belongs in `apps/links` or whether any fields truly need to be shared in `packages/config`. Keep shared config plain TypeScript and dependency-free, as required by repository guidance. Keep links-page UI local to `apps/links`.

For each field, define required/optional status and validate external URLs and dates where appropriate. Do not introduce a database or CMS unless an actual editing or scale need calls for one.

### Stage 3 — Build the links page

Implement the approved sections across `apps/links` using its existing Next.js stack. Use the CreatorsMela reference for broad hierarchy only; develop an original responsive design consistent with Ashish's identity. Keep accessible headings, link names, keyboard focus, and reduced-motion behavior.

### Stage 4 — Add updates only where practical

For each desired automatic section, verify that its source provides a reliable API, feed, or repository data file and that its usage is allowed. Decide between:

1. Manual content updates in the repo.
2. Build-time data fetch from a reliable public source.
3. A scheduled GitHub Actions workflow that fetches, validates, and commits or publishes data.

Before automation, document credentials/secrets (if any), rate limits, failure behavior, data validation, update frequency, and how a human can correct bad data. Never scrape a platform or assert it supports automation without checking the source and current platform rules. If automation cannot be verified reliably, leave that section manual.

### Stage 5 — Verify and document

Run the app's existing lint/build scripts when implementation reaches this stage. Review desktop and mobile layouts, metadata, outbound URLs, accessibility, and failure/empty states. Update this roadmap with completed stages and evidence; do not mark a stage complete just because code exists. Then present the branch diff and verification results for review; merge to `main` only after Ashish approves the completed result.

## Decisions still open

- Which sections should the first version contain?
- Which projects, posts, videos, or other work should be featured, and what are their canonical URLs?
- Which sections, if any, should update automatically?
- What authoritative source should each automatic section read from?
- Should editing remain repo-based, or is a separate content editor actually needed?

Until these decisions are answered, keep content and automation proposals explicitly provisional. A blank or omitted optional section is better than fabricated content.

## Prompt for resuming work

> Continue the overall links-page project using `docs/links-page-roadmap.md` and the repository's `AGENTS.md`. First inspect the current branch and working tree. Work on `links-page-enhancement` (or a clearly named follow-up task branch). Treat verified facts as constraints and open questions as unresolved; do not invent user biography, metrics, work, URLs, or automation details. Do not edit `apps/main`, share UI with `apps/portfolio`, or change deployment/origin/DNS configuration. Work only on the next agreed stage, verify commands against package scripts, and report changes, evidence, and remaining decisions. Ask Ashish for missing factual content rather than guessing. After the agreed work is complete, present the diff and checks for review; merge to `main` only when Ashish explicitly confirms the result is successful and asks to merge.
