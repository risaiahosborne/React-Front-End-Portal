# Project Context: Design Firm Portal

Last updated: December 22, 2026
Purpose: Help a developer or AI assistant continue project work without starting from scratch.

## Project Facts

- **Repository:** `risaiahosborne/design-firm-portal`
- **Developer:** Risaiah Osborne
- **Framework:** Next.js 16.3.5 (App Router) with React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **CMS:** Sanity
- **Sanity project:** `design-firm-cms` (`a5msnll6`), dataset `production`
- **Domain:** Existing GoDaddy domain; connect at public launch
- **Business model:** Design consultation, not direct e-commerce. Calls to action should encourage consultation requests, not shopping-cart purchases.

## Goal and Deadline

Demonstrate an interactive, design-focused website to stakeholders by **January 15, 2027**.

The January demo is a polished public-facing experience, not a fully operational designer portal. The site should communicate the firm's design capabilities, reach clients beyond its local area, and encourage consultations.

## Current Status

### Routes

| Route | Status |
| --- | --- |
| `/` | Working |
| `/products` | Working; shows published Sanity products |
| `/product/[slug]` | Working; product detail pages |
| `/designer` | Exists; not a January priority |
| `/designer/login` | Exists; not a January priority |
| `/studio` | Sanity Studio |
| `/explore` | Interactive room experience; uses published Sanity room content when available and demo fallback otherwise |
| `/contact` | Design consultation page with a request form |

### Verified functionality

- Published Sanity products appear in the catalog and open their detail pages.
- `/explore` shows the demo kitchen with clickable hotspots when no published room is available; selecting a hotspot updates the side panel, and clicking it again deselects it.
- `/explore` fetches the `kitchen` room from Sanity and maps its hotspots to product links when published room data is available. This live-content branch still needs verification with a published Room document.
- The Sanity project and `production` dataset have been confirmed.
- No Room documents are currently published in the Sanity dataset.
- `/contact` presents the consultation process and accepts name, email, optional phone and message, and project type. The server action validates submissions, includes a honeypot, rate-limits to 3 attempts per IP per 15 minutes using Upstash Redis, and sends valid submissions through Resend.
- The contact action does not log customer values or API credentials. Delivery failures return a generic error; success is returned only after Resend accepts the request.
- Configure `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` in `.env.local` and the deployment environment. Rate limiting fails closed if Redis is unavailable, those settings are missing, or a client IP header is unavailable; live rate-limit behavior still needs verification after configuration.
- The consultation form and route were verified by the developer with `npm run dev` and `npm run build`.

### Interactive room files

```text
src/app/explore/page.tsx                    Public /explore route, page copy, and metadata
src/components/explore/InteractiveRoom.tsx  Client component; props-based image, fixtures, selected state, hotspots, and panel
src/components/explore/demoRoom.ts          Temporary fallback room image and fixture data
src/components/explore/RoomHotspot.tsx      Clickable +/- marker positioned by percentage x/y
src/components/explore/FixturePanel.tsx     Side panel; exports the Fixture type
public/images/kitchen-demo.jpg              Demo image; use only images you own or have permission to use
src/sanity/queries.ts                       Product queries and getRoom(slug), including resolved hotspot product/category data
src/sanity/schemaTypes/room.ts              Sanity Room document schema
```

`Fixture` fields: `id`, `name`, `category`, `description`, `x`, `y`, `href`. The `x` and `y` values are percentages from 0 to 100.

### Known issues

- Some hotspot coordinates do not line up with the demo photo. To adjust, record click positions as percentages on the image wrapper and update the `fixtures` array. The image uses `object-cover`, so check alignment at several screen widths.
- The `demoRoom` fixture data is hardcoded temporary fallback content; published Room content is intended to power `/explore`.
- Do not use client photography publicly until the firm approves it.

## Roadmap

| Milestone | Deliverable | Status |
| --- | --- | --- |
| 1 | Interactive kitchen prototype | Done (prototype) |
| 2 | Redesigned homepage and navigation | Not started |
| 3 | Connect room hotspots to Sanity products | Wired in code; awaiting a published Room document for live-data verification |
| 4 | Consultation page and inspiration gallery | Consultation page implemented; inspiration gallery not started |
| 5 | Mobile testing, accessibility review, and stakeholder demo | Not started |

Next content step: publish a `Room` with slug `kitchen` and verify the live Sanity branch. Milestone 2 (homepage redesign) follows.

### Scope by phase

| Feature | January demo | Public launch | Future |
| --- | --- | --- | --- |
| Homepage redesign | Yes | Yes | |
| Product catalog and detail pages | Yes | Yes | |
| Shared navigation and footer | Yes | Yes | |
| Interactive room walkthrough | Prototype | Yes | |
| Design consultation page | Prototype | Yes | |
| Inspiration gallery | Prototype | Yes | |
| Mobile responsiveness | Yes | Yes | |
| SEO improvements | Basic | Yes | |
| GoDaddy domain connection | | Yes | |
| Lead capture and follow-up | | Yes | |
| Designer authentication | | | Yes |
| Client project boards | | | Yes |
| RFMS integration | | | Yes |
| Accounting integration | | | Yes |
| Retention analytics | | | Yes |
| AI design recommendations | | | Yes |

Deliberately excluded from the January demo: RFMS integration, accounting sync, and the full designer portal. These have operational dependencies that could block delivery.

## Stakeholder Requirements

The following are from meeting notes and are **not yet owner-approved**:

- Make the website less localized to reach a broader audience.
- Show the whole design story, not just products.
- Emphasize consultation over purchasing; this is not a simple store.
- Provide an interactive room walkthrough so customers can explore design options.
- Address gaps in follow-through and non-retention (interpretation unvalidated).
- Existing business systems include RFMS POS, accounting, and client data.
- A warehouse is opening in January (year and purpose unconfirmed).
- Keep the existing GoDaddy domain.

## Open Questions

- What do “cynoly” and “lep ap” in the meeting notes mean? Do not assign technical requirements until clarified.
- Which RFMS products and modules does the firm use, what data is needed, and what integration methods exist?
- Does RFMS or another system already provide CRM features? Avoid building a duplicate CRM.
- Was customer follow-up and retention an explicit request or an operational issue mentioned in passing?
- Where are customers being lost: before consultations, after consultations, during projects, or after completion?
- Which rooms should be featured first: kitchens, bathrooms, living rooms, or whole homes?
- What is the warehouse's role (fulfillment, showroom, or both), and what year will it open?
- What is the current website URL? Which branding and imagery are approved, and who approves content and design decisions?
- What should happen when someone requests a consultation, and who owns the response?

## Technical Direction

- Start with a 2D photo and clickable hotspots; no 3D or VR for the current experience.
- Room photos, hotspot positions, linked products, and descriptions are queried from Sanity for published Room documents; `demoRoom` is the temporary fallback.
- Product detail pages should reuse the existing Next.js product routes.
- Consultation requests should use Next.js forms with secure backend form processing.
- Consultation submissions are emailed through Resend and are not stored by the application. Confirm the recipient, approved sender domain, and retention/privacy notice before public launch.
- Use Framer Motion only if animation is needed.
- Accessibility: hotspots are buttons with `aria-label` and `aria-pressed`; the panel uses `aria-live="polite"`.

## Deferred Work

- Add Vitest and React Testing Library coverage for `InteractiveRoom`: initial prompt, selecting a hotspot, and deselecting it.
- Use TDD for Sanity-to-`Fixture` mapping and hotspot coordinate validation (0-100).
- Add a Playwright smoke test for `/explore` before the January 15, 2027 demo.
- Confirm production Resend delivery and Upstash configuration before launch; decide whether consultation requests should also be stored in a CRM, Sanity, or RFMS.
- Improve hotspot contrast on bright photos (for example `ring-2 ring-black/20` or a subtle pulse).
- Review responsive hotspot placement, keyboard interaction, and contrast during accessibility testing.

## Working Notes for AI Assistants

- Confirm each file's actual contents before suggesting or making fixes. Earlier errors came from component code being pasted into the wrong file.
- `FixturePanel` requires a `fixture` prop and should only be rendered inside `InteractiveRoom`, not directly in `page.tsx`.
- Development command: `npm run dev`. Verify changes with `npm run build`; check for successful compilation and the expected `/explore` route.
- This is a Windows/PowerShell environment in VS Code.
- Check `git status` before editing or committing; room exploration files may be untracked working changes.
- Keep secrets, API tokens, and credentials out of this project context file.
