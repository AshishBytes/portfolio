# Links page content inventory

This is the Stage 1 inventory for `apps/links`. It records repository-backed content separately from content that still needs Ashish's approval or an authoritative source. No new page sections should be implemented from the unresolved rows.

## Existing repository-backed content

| Section | Label / value | URL or source | Verification status | Update owner / behavior |
|---|---|---|---|---|
| Profile | `Ashish Singh` | `packages/config/src/site.ts` (`site.name`) | Verified in repo | Update behavior not specified |
| Profile | `Ashish Bytes` | `packages/config/src/site.ts` (`site.brand`) | Verified in repo | Update behavior not specified |
| Profile | `Software engineer · systems & backend` | `packages/config/src/site.ts` (`site.tagline`) | Verified in repo | Update behavior not specified |
| Profile image | `/images/ashish-singh.jpeg` | `apps/links/public/images/ashish-singh.jpeg` and `site.photo` | Verified in repo | Manual asset/config change unless a different source is approved |
| Featured link | Portfolio | `site.origin` → `https://ashishbytes.vercel.app` | Verified in repo and repository guidance | Deployment/origin changes require explicit approval |
| Featured link | Blog | Derived from `site.blogLive` | Currently omitted because `blogLive` is `false` | Blog gate is controlled by portfolio article count |
| Social/contact | GitHub | `profiles` in `packages/config/src/profiles.ts` | Verified in repo | Manual config change; no automation established |
| Social/contact | LinkedIn | `profiles` in `packages/config/src/profiles.ts` | Verified in repo | Manual config change; no automation established |
| Social/contact | X | `profiles` in `packages/config/src/profiles.ts` | Verified in repo | Manual config change; no automation established |
| Social/contact | Instagram | `profiles` in `packages/config/src/profiles.ts` | Verified in repo | Manual config change; no automation established |
| Social/contact | YouTube | `profiles` in `packages/config/src/profiles.ts` | Verified in repo | Manual config change; no automation established |
| Social/contact | Email | `profiles` in `packages/config/src/profiles.ts` and `site.email` | Verified in repo | Manual config change; no automation established |
| Signals | Years building, users reached, servers, uptime | `site.metrics` in `packages/config/src/site.ts` | Verified in repo | Manual config change |
| Particulars | Practice, brand, email, last updated, Discord bots verified | Derived in `apps/links/app/content.ts` from `@repo/config` | Verified in repo | Manual config change |
| Destinations | Portfolio, GitHub, optional Blog when `site.blogLive` | `site.origin`, GitHub profile URL, blog gate | Verified in repo | Manual config change; blog omitted while `blogLive` is false |

## Pending decisions

These items are intentionally not treated as approved content:

- Selected work, projects, posts, or videos: exact labels, canonical URLs, and display order.
- Corrections to the currently configured social/contact URLs.
- Automatic updates: which section, if any, should update automatically and which permitted API, feed, or repository file it should use.
- Editing model: manual repo edits versus a separate editor or CMS.

## Temporary decisions for the current iteration

- Keep the existing tagline for now; creator-focused copy can replace it later.
- Keep the existing Portfolio destination and conditional Blog behavior. The links app remains a separate app in the monorepo; no portfolio-app files are changed here.
- Treat the currently configured social/contact links as correct for now; corrections can be supplied later.
- Show the existing `site.metrics` values in the links app for now. They remain repository-backed values and can be replaced later with approved creator-facing metrics and sources.
- Automatic updates are a future intent, not an implemented behavior. No source, API, feed, cadence, validation, or failure policy has been supplied yet.

## Current implementation boundary

The current `apps/links` page renders only repository-backed profile, metrics, destinations, and social/contact links. Campaign reels, audience demographics, and extra biography stay omitted until those pending decisions are answered.
