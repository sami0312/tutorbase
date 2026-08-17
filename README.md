# Topmark

An independent tutoring platform — booking, messaging, a lesson room with a
built-in whiteboard and recording, and a resource library — built from
scratch as your own front end (not a copy of any existing platform's design).

Rename it whenever you like: the brand name only lives in `src/app/layout.tsx`
(`<title>`) and `topmark.` in `Sidebar.tsx`, `ParentNav.tsx`, `page.tsx` and
`login/page.tsx`.

## Running it

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

- `/` — marketing landing page
- `/login` — role picker (tutor / parent / student)
- `/dashboard` — tutor home, messages, requests, bookings, resources, settings
- `/parent` — simplified parent/student portal
- `/lesson/[id]` — the lesson room (whiteboard + camera + local recording)

## What's real right now vs. what's a stand-in

This is a genuinely working front end — every page renders real interactive
UI, and two features work end-to-end with **no backend at all**:

- **Whiteboard** (`src/components/lesson/Whiteboard.tsx`) — plain HTML canvas
  drawing, no dependencies.
- **Local recording** (`src/components/lesson/CameraPanel.tsx`) — uses your
  browser's own `getUserMedia` + `MediaRecorder` to record your camera/mic
  and gives you a downloadable `.webm` file. This proves the recording
  mechanic but only captures your own feed, run locally — it's the seed for
  the real thing, not the real thing.

Everything else — bookings, messages, requests, income, resources — reads
from `src/lib/data.ts`, a mock data file shaped exactly like the Prisma
schema in `prisma/schema.prisma`. Swap the contents of `data.ts` for real
queries later and no component code needs to change.

There's no login that actually authenticates anyone yet, and no money moves.

## Making it real: the three integrations that matter

### 1. A database + real accounts

Add Prisma and Postgres, drop in `prisma/schema.prisma`, then wire up
authentication with **NextAuth.js** (free, self-hosted) or **Clerk** (hosted,
faster to set up, has a generous free tier). Either gives you email/password
or magic-link sign-in for tutors, parents and students out of the box.

```bash
npm install prisma @prisma/client
npx prisma migrate dev --name init
npm install next-auth
```

### 2. Payments — Stripe Connect

This is the piece that actually replaces MyTutor's cut. Stripe Connect lets
parents pay you directly, with Stripe handling card details, receipts and
your payout schedule; you only pay Stripe's processing fee (roughly 1.5–2.9%
+ a small fixed fee, not 50%).

```bash
npm install stripe @stripe/stripe-js
```

Rough flow: create a Stripe **Connect Express** account for yourself (and
later, any tutor you bring on), create a `PaymentIntent` when a booking is
confirmed, and confirm it on the booking page with Stripe's prebuilt
Elements UI. Stripe's Next.js quickstart docs cover this end-to-end —
budget half a day to get a test payment working.

### 3. Real two-way video with cloud recording

`CameraPanel.tsx` only records you, locally. For an actual tutor↔student
call with a recording both people can watch back later, use a video
platform's embeddable SDK rather than building WebRTC signalling yourself:

- **Daily.co** — easiest to embed, has built-in cloud recording, generous
  free tier.
- **Twilio Video** — more configurable, steeper setup.

```bash
npm install @daily-co/daily-js
```

You'd create a Daily "room" per booking (via their API when a lesson is
confirmed), swap `CameraPanel` for Daily's call frame embedded next to the
existing `Whiteboard`, and turn on cloud recording in the room's config —
Daily stores the file and gives you a URL to save onto the `Booking` record
for students to watch later.

## Design notes

Colour, type and the "ink-stamp" status badge are a small custom design
system — see the tokens at the top of `src/app/globals.css` and
`src/components/ui/Stamp.tsx`. Change `--brand`, `--amber`, `--brick` etc. in
`globals.css` to retheme the whole app from one place.
