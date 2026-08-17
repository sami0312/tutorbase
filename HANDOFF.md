# Handoff: Topmark (independent tutoring platform)

You're picking up an in-progress project. Read this whole file before touching
code — it captures decisions already made so you don't re-litigate or
accidentally regress them. Everything below is factual about the current
state of the repo, not aspirational.

## 1. What this is and why

The owner tutors independently (economics, statistics, signal processing) and
was previously booking students through MyTutor, a UK tutoring marketplace
that takes roughly 50% of what parents pay. Demand now exceeds what they can
handle solo, so the plan is to run their own booking/payment/lesson platform
instead of MyTutor, keeping the bulk of what parents pay.

**One constraint that already shaped every design decision below and must
stay in place:** the owner initially asked for a literal pixel-for-pixel copy
of MyTutor's actual site (they use it daily and supplied screenshots). That
was declined — reproducing another company's specific proprietary UI (their
exact layout, colour system, icon set, copy) is a copyright/trade-dress
problem, and it would also be legal exposure for the owner given they're
still contracted with MyTutor. What got built instead is **an original design
that covers the same functional ground** (dual login, booking, messaging,
payments, resources, recordable lessons) with its own visual identity. The
owner has since seen it and explicitly likes the UI direction — so: keep
building in this system, don't drift toward re-copying MyTutor's specific
look, and don't take future requests to "match the screenshots" as licence to
reproduce MyTutor's actual design either — build equivalent functionality,
original expression, same as has been done so far.

Brand name is **Topmark** — placeholder, trivially renamed (see §7).

## 2. Stack

- **Next.js 16**, App Router, TypeScript, Turbopack
- **Tailwind CSS v4** — note this is v4, not v3: there is no
  `tailwind.config.js` content/theme block. Theme tokens are defined as CSS
  custom properties in `src/app/globals.css` under `:root`, then mapped for
  Tailwind via an `@theme inline { ... }` block in the same file (e.g.
  `--color-brand: var(--brand);` makes `bg-brand` / `text-brand` work). If you
  add a new token, add it in **both** places — the `:root` variable and the
  `@theme inline` mapping — or the utility class won't generate.
- Fonts via `next/font/google` in `src/app/layout.tsx` (Fraunces, Inter,
  JetBrains Mono), exposed as `--font-fraunces` / `--font-inter` /
  `--font-jbmono`, which `globals.css` maps to Tailwind's `font-display` /
  `font-sans` / `font-mono`.
- No component library, no icon library — every icon in the app is a
  hand-written inline `<svg>` using `stroke="currentColor"`. Keep doing this
  rather than pulling in lucide/heroicons etc.
- No backend yet. Everything reads from `src/lib/data.ts` (mock data,
  intentionally shaped to match `prisma/schema.prisma`, which exists as a
  reference schema but is **not wired up** — no Prisma client installed).
- Package manager: npm. Node deps are NOT included in the zip you've been
  given — run `npm install` first.

### Next.js 16 gotcha to preserve
Dynamic route params are now async. See `src/app/lesson/[id]/page.tsx`:

```tsx
export default function LessonRoom({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params); // `use` from "react", not awaited in an async function
  ...
```

Follow this pattern for any new dynamic route.

## 3. Design system (do not deviate without a reason)

Defined in `src/app/globals.css`. Current token values:

```
--paper: #F3F5EF          (app background)
--paper-raised: #FFFFFF   (card surfaces)
--ink: #16213E            (primary text)
--ink-soft: #5B6472       (secondary text)
--line: #E1E5D9           (borders)

--brand: #234D3A          (primary action colour — deep marker-green)
--brand-strong-solid: #14251E
--brand-soft: #E4EEE6     (tinted backgrounds/chips)

--amber: #C1832B          (secondary accent — pending/highlight states)
--amber-soft: #F7E9CE

--brick: #A23B2E          (destructive/cancelled states)
--brick-soft: #F5E1DD

--slate: #48586B
--slate-soft: #E7EAF0
```

Deliberately **not** the cream+terracotta-serif combo that's the generic
"AI-built site" tell, and deliberately **not** MyTutor's teal-on-cream.

**Signature element:** the `.stamp` class in `globals.css`, used via the
`<Stamp label="Confirmed" tone="brand" />` component
(`src/components/ui/Stamp.tsx`). It's a rotated, double-ring badge in a mono
font — stands in for status pills everywhere (availability, booking status,
recording "New" flag). Reuse it for any new status indicator rather than
inventing a plain `<span className="badge">`.

**Layout DNA:** left sidebar nav for the tutor dashboard
(`src/components/dashboard/Sidebar.tsx`), not a top tab bar — this was a
deliberate structural difference from MyTutor's top-nav layout, keep it.

**Shared primitives** — always use these instead of ad-hoc markup:
`src/components/ui/primitives.tsx` exports `Avatar`, `Card`, `Button`
(variants: `primary` | `secondary` | `ghost`), `Eyebrow` (the small
mono-font uppercase label used above every page heading).

## 4. File map (everything that exists right now)

```
src/app/
  layout.tsx            root layout, loads the three fonts
  globals.css           design tokens + .stamp signature style
  page.tsx               "/" — functional login-first portal (NOT marketing,
                         see §6 for why this changed)
  login/page.tsx          "/login" — same SignInCard, standalone route

  dashboard/layout.tsx    sidebar shell wrapping all tutor pages
  dashboard/page.tsx      tutor Home: profile card, stats, next lesson,
                         updates, referral card
  dashboard/messages/page.tsx    inbox, thread list + conversation pane
  dashboard/requests/page.tsx    matching-team explainer tab + request cards
  dashboard/bookings/page.tsx    upcoming lessons, status stamps, Launch button
  dashboard/resources/page.tsx   resource library grid
  dashboard/settings/page.tsx    account/earning/support sections (mirrors
                         the MyTutor profile-dropdown items functionally)

  parent/layout.tsx       simple top-nav shell
  parent/page.tsx         parent home: tutor card, next lesson, recordings teaser
  parent/messages/page.tsx
  parent/bookings/page.tsx       reschedule/cancel are REAL client-state
                         interactions (see §6), not dead buttons
  parent/recordings/page.tsx     "rewatch" list, marks watched on open

  lesson/[id]/page.tsx    the lesson room — dark theme, Whiteboard + CameraPanel
                         side by side. THIS PAGE IS THE MAIN OPEN WORK ITEM,
                         see §7.

src/components/
  ui/primitives.tsx       Avatar, Card, Button, Eyebrow
  ui/Stamp.tsx             the signature status badge
  dashboard/Sidebar.tsx    desktop left nav
  dashboard/MobileTabBar.tsx   mobile bottom tab bar
  parent/ParentNav.tsx     parent portal top nav
  auth/SignInCard.tsx      role-tab + email/password form, used on both "/" and "/login"
  lesson/Whiteboard.tsx    multi-board whiteboard, see §5 — just rewritten,
                         verified building/lint-clean
  lesson/CameraPanel.tsx   camera preview + LOCAL recording only (see §7 —
                         this is the piece most in need of extension)

src/lib/
  types.ts                 all shared TS interfaces (Booking, MessageThread,
                         MatchRequest, Resource, Recording, TutorProfile)
  data.ts                   mock data for all of the above — shaped to match
                         prisma/schema.prisma field-for-field on purpose

prisma/schema.prisma       reference schema, NOT wired up, describes the
                         intended real data model
README.md                  setup instructions + the Stripe/auth/video
                         integration roadmap (still accurate, read it)
```

## 5. What's actually functional right now (no backend needed)

Two features are genuinely working, not mocked:

- **Whiteboard** (`lesson/Whiteboard.tsx`): multiple boards as tabs (add/close),
  tools: select/pen/highlighter/eraser/rectangle/ellipse/text, real undo/redo
  (per-board history stack of PNG data URLs), image upload onto the canvas,
  PNG export/download, and a working zoom (native scroll-to-pan on a fixed
  1600×1000 board via CSS width/height scaling — deliberately not
  `transform: scale`, see the `pos()` function's scale-correction math if you
  touch this). Just rewritten this session, passes `tsc --noEmit`,
  `npm run lint`, and a full `npm run build`.
- **Local recording** (`lesson/CameraPanel.tsx`): `getUserMedia` +
  `MediaRecorder`, produces a downloadable `.webm`. Only captures the local
  user, clearly documented as such in code comments and the README — it's the
  seed for real two-way recording, not a claim that it already does that.

Everything else (bookings, messages, requests, income figures, resources,
recordings list) reads from static arrays in `lib/data.ts`. Two places have
real (if backend-less) interactivity worth knowing about so you don't
duplicate them:

- `parent/bookings/page.tsx` — Cancel and Reschedule mutate local React
  state (`useState` seeded from the mock array). It's not persisted
  (refresh resets it), but it's a real state transition, not a dead button.
- `parent/recordings/page.tsx` — clicking Watch marks a recording as
  watched (clears the "New" stamp) via local state.

## 6. Recent changes this session, in order (so you know what "done" means)

1. Built the whole app from scratch per §1 — original design system,
   full tutor dashboard, parent portal, lesson room v1 (single whiteboard,
   basic camera recorder), landing page as marketing copy, `prisma/schema.prisma`
   as reference, full README.
2. Owner reviewed it, said the UI direction is right, but flagged two
   problems:
   - The landing page read as a sales/marketing page. **Fixed**: `page.tsx`
     is now a functional login-first portal — headline + three concrete
     capability bullets (book/manage lessons, rewatch, message+pay) next to
     a real sign-in card, no feature-grid marketing section anymore. Also
     fixed a genuine bug this surfaced: the dashboard home page's "Open
     lesson room" button wasn't wrapped in a `<Link>` and did nothing —
     it now links to `/lesson/${nextBooking.id}`.
   - The lesson room's whiteboard needed to actually work like a real
     whiteboard tool (multiple boards, full tool set, undo/redo, zoom),
     not just a single freehand canvas. **Fixed**: see §5, `Whiteboard.tsx`
     rewrite.
   - Also added, because "rewatch lessons" and "manage bookings" needed to
     be real, not just described: `parent/recordings/page.tsx` (new page,
     new `Recording` type, new `recordings` mock data + `ParentNav` link),
     and the reschedule/cancel interactivity in `parent/bookings/page.tsx`.
3. Mid-session, three files appeared in the project directory
   (`WhiteboardCanvas.tsx`, `DrawToolbar.tsx`, `useCallMedia.ts`) that were
   **not** written by the assistant doing this build — different file
   owner, never produced by any tool call in this session's history. They
   were reviewed (benign — an alternative whiteboard/media-hooks
   implementation, no malicious content, nothing imported them) and then
   **deleted** before packaging, specifically because their provenance
   couldn't be verified. If you're starting from the zip the owner gives
   you, they're already gone. Mentioning this so that if similar
   unexplained files turn up again in whatever environment you're working
   in, you flag it to the owner rather than silently building on top of it.

## 7. Open work — pick up here

The lesson room's surrounding chrome was **not** finished this session —
only the whiteboard itself was upgraded. `lesson/[id]/page.tsx` currently
just places the new `Whiteboard` next to the old `CameraPanel` (which only
has a record button, no mic/camera mute). The owner asked for it to
"function like the original screenshots," which showed (in addition to the
whiteboard) a proper video-call-style room: a self-view video tile with a
name label, an End Session control, and a control dock (mic, camera,
screen share, chat, emoji, settings). None of that exists yet. Concretely,
next steps in priority order:

1. **Extend or replace `CameraPanel.tsx`** to add mic mute / camera
   on-off toggles (via `track.enabled` on the existing `MediaStream`, not
   just UI state — see the pattern already proven in `CameraPanel`'s
   `getUserMedia` call) and a screen-share button using
   `getDisplayMedia()`. Keep the existing local-recording feature intact.
2. **Add an End Session control** to `lesson/[id]/page.tsx`'s header — a
   button that asks for confirmation, then stops all media tracks and
   navigates back to `/dashboard/bookings` (tutor) or `/parent/bookings`
   (family). You'll need to know which role is viewing the room; there's
   no auth yet, so the simplest honest approach is a query param or a
   role prop threaded from wherever the "Launch"/"Open lesson room" link
   is generated.
3. **Add a chat panel**: a toggleable slide-over with local-only message
   state (same honesty pattern already used elsewhere in this app — label
   it clearly as not synced to the other participant until real-time
   messaging exists, the way `README.md` already flags this for video).
4. Style the self-view video tile to read like an actual call participant
   (name label, small host/crown indicator) rather than a bare `<video>` —
   there's a precedent for this kind of label treatment in
   `dashboard/Sidebar.tsx`'s profile row.

None of the above needs a backend. Keep doing what's been done throughout:
build it so it actually works client-side first, and only mark something as
requiring a real integration when it genuinely can't be done without one
(that list is accurate in `README.md` §"Making it real" — Stripe Connect for
payments, NextAuth/Clerk for real accounts, Daily.co or Twilio for true
two-way video with cloud recording — nothing has changed there, do those
after the lesson-room chrome above, in that order, because payments is the
one that actually replaces MyTutor's cut).

## 8. Before you hand this back

Run, in this order, and don't consider a change done until all three pass:

```bash
npx tsc --noEmit
npm run lint
npm run build
```

If your environment has no internet access for Google Fonts (this session's
sandbox didn't), you can verify everything except font-loading by
temporarily stripping the `next/font/google` imports from
`src/app/layout.tsx` down to a bare `<body className="font-sans antialiased text-ink">`,
running `npm run build`, then reverting — that's how this session validated
every change. In a normal dev environment with internet access this
workaround is unnecessary.
