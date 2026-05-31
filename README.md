# Invitraa

**Beautiful digital invitations for every occasion.**

Invitraa is a full-stack web platform that lets hosts create animated, shareable invitation pages in minutes — no design skills needed. Guests open a link, experience a cinematic envelope reveal, RSVP, and the host tracks everything from a live dashboard.

---

## Features

**Invitation Builder**
- Drag-and-drop block editor — arrange and configure sections visually
- 7 content blocks: Hero (names & tagline), Date & Venue, Our Story, RSVP form, Dress Code, Photo Gallery, Live Countdown
- 6 curated themes: Ivory Garden, Midnight Luxe, Rose & Gold, Deep Wine, Blush Petal, Sage & Linen
- Animated envelope reveal with customisable colour and wax seal monogram
- Live preview pane updates as you type

**Guest Experience**
- Shareable link with a custom slug (`invitraa.com/invite/your-event`)
- Cinematic envelope opening animation before the invitation loads
- Mobile-responsive invitation pages
- RSVP with meal preference collection

**Host Dashboard**
- View all RSVPs and guest responses in real time
- Response analytics with charts
- Manage multiple events from one account

**Admin Panel**
- User management, invitation oversight, RSVP tables
- Analytics with date-range filtering

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Auth & Database | Supabase |
| Animations | Framer Motion |
| Drag & Drop | dnd-kit |
| State Management | Zustand |
| Charts | Recharts |
| Icons | Lucide React |

---

## Getting Started

### Prerequisites

- Node.js 18+
- A [Supabase](https://supabase.com) project

### Installation

```bash
git clone https://github.com/Synchamza/invitraa.git
cd invitraa
npm install
```

### Environment Variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
```

### Database Setup

Run the schema against your Supabase project:

```bash
# In the Supabase SQL editor, run:
# supabase-schema.sql              — core tables
# supabase-envelope-migration.sql  — envelope settings column
```

### Run Locally

```bash
npm run dev
```

App runs at `http://localhost:3000`.

---

## Project Structure

```
src/
├── app/
│   ├── (auth)/          # Login & Signup pages
│   ├── admin/           # Admin dashboard (users, invitations, RSVPs, analytics)
│   ├── api/             # API routes (invitations, RSVP)
│   ├── auth/            # Supabase auth callbacks
│   ├── builder/         # Invitation builder ([id] & new)
│   ├── dashboard/       # Host dashboard & response viewer
│   ├── demo/            # Envelope animation demo
│   ├── invite/[slug]/   # Public invitation page
│   └── page.tsx         # Landing page
├── components/
│   ├── admin/           # Admin UI components
│   ├── builder/         # Builder panels (Left, Properties, Preview, Header)
│   └── invite/          # Envelope & reveal components
└── lib/
    ├── builder-store.ts  # Zustand store for builder state
    ├── builder-types.ts  # Block types, themes, defaults
    └── supabase/         # Supabase client (browser, server, admin)
```

---

## Pricing

| Plan | Price | Highlights |
|---|---|---|
| Free | $0 / forever | 1 invitation, 5 themes, up to 50 guests |
| Standard | $12 / event | All 120+ themes, unlimited guests, analytics, email reminders |
| Premium | $29 / event | AI invitation writer, WhatsApp blast, seating chart, meal tracking |

No subscriptions. Pay once per event.

---

## Scripts

```bash
npm run dev      # Start dev server (Turbopack)
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

---

## License

Private — all rights reserved.
