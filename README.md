# LearnOS — Next-Gen Student Dashboard

A futuristic, highly animated student dashboard built for the Frontend Intern Challenge.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Database**: Supabase (PostgreSQL)
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Icons**: Lucide React

## Architecture

### Server / Client split

| Component | Type | Reason |
|---|---|---|
| `page.tsx` | Server | Orchestrates layout, passes Suspense boundaries |
| `CoursesGrid.tsx` | Server (async) | Fetches Supabase data securely on the server |
| `Sidebar.tsx` | Client | Needs `useState` for collapse/active state |
| `MobileNav.tsx` | Client | Needs `useState` for active state |
| `HeroTile.tsx` | Client | Framer Motion entrance animations |
| `CourseCard.tsx` | Client | `useInView` for progress bar animation |
| `ActivityTile.tsx` | Client | Framer Motion stagger animations |
| `BentoGrid.tsx` | Client | Framer Motion stagger container/children |
| `DynamicIcon.tsx` | Client | Dynamic icon map lookup |

### Key decisions

- **Dark-only theme**: Enforced via `class="dark"` on `<html>` — no light mode flicker.
- **Bento grid**: CSS Grid with `auto-rows-auto` so tiles can span different heights naturally.
- **Zero layout shifts**: All animations use `transform` (scale, translateY) and `opacity` only — never width/height/margin changes that trigger layout.
- **Progress bar animation**: Uses `useInView` so the bar only animates when it enters the viewport, not on initial paint.
- **Sidebar collapse**: Animated with `motion.nav` width transition using spring physics.
- **layoutId**: Sidebar and mobile nav use Framer Motion `layoutId="nav-pill"` for the active-state background snap animation.
- **Dynamic icons**: `icon_name` field from Supabase is resolved client-side via a lookup map — no `eval()`, fully type-safe.

## Supabase Setup

1. Create a free project at [supabase.com](https://supabase.com)
2. Run this SQL in the Supabase SQL editor:

```sql
create table courses (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  progress integer not null default 0,
  icon_name text not null default 'BookOpen',
  created_at timestamptz default now()
);

insert into courses (title, progress, icon_name) values
  ('Advanced React Patterns', 75, 'Code2'),
  ('UI Design Systems', 42, 'Palette'),
  ('PostgreSQL & Supabase', 90, 'Database'),
  ('Next.js App Router', 58, 'Rocket');
```

3. Copy your project URL and anon key from **Settings → API**
4. Create `.env.local` from `.env.example` and fill in the values

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Deployment

Deploy to Vercel and add the two environment variables in the Vercel project settings.

> **Note**: Do not commit `.env.local` — it is in `.gitignore`.
