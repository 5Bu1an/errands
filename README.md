# Errands

Rides and errands, shared between students. Students post a ride with empty seats or a task they need help with, others ask to join, and the two sides chat, track the trip and rate each other afterwards.

- `client/`: React app (Vite), deployed on Vercel
- `server/`: Express API with Prisma and Supabase, deployed on Vercel
- `docs/`: API docs ([docs/api.md](docs/api.md)), diagrams, meeting notes

## Features

| Area | What it does | User stories |
| --- | --- | --- |
| Accounts | Sign up, log in, log out, edit your profile | US-01, US-02, US-12 |
| Listings | Post a ride or a task, browse and filter listings, view details, cancel your own | US-03, US-04, US-05, US-09, US-13, US-14 |
| Weekly rides | Repeat a ride every week, up to 12 weeks | US-23 |
| Requests | Ask for a seat; the poster accepts or declines | US-06, US-07 |
| Status rules | Listings and requests only move forward through valid statuses; completed and cancelled are final | US-08 |
| Chat | Message the other person on a request | US-10 |
| Trip tracking | "Leaving now", "5 minutes away", "I'm here", "Completed" updates | US-11 |
| Trip map | Pickup and destination pins on a map of Thunder Bay | US-21 |
| Ratings | Rate the other people after a completed ride or task | US-15 |
| Notifications | In-app notifications, plus email when SMTP is set up | US-16, US-17, US-22 |
| Dashboard | Everything you posted and requested, split by rides and tasks | US-18 |
| Admin and reports | Report a user or listing; admins review reports and remove content | US-19, US-20 |

## Getting started

You need Node.js 20 and access to the team's Supabase project.

```bash
cp .env.example .env
```

Fill in `.env` (see below), then run the API and the app in two terminals:

```bash
cd server && npm install && npm run dev
```

```bash
cd client && npm install && npm run dev
```

The app opens at http://localhost:5173 and talks to the API at http://localhost:4000. Logged-out visitors see the landing page; log in to reach the listings.

### Environment variables

All settings live in the one `.env` file at the repo root. Never commit it.

| Variable | Needed for |
| --- | --- |
| `DATABASE_URL`, `DIRECT_URL` | The Postgres database (Prisma) |
| `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_PUBLISHABLE_KEY` | Sign-up, login and user lookups (Supabase Auth) |
| `JWT_SECRET` | Checking login tokens |
| `VITE_API_URL` | Where the deployed app finds the API. Locally it defaults to http://localhost:4000 |
| `CLIENT_ORIGIN` | Extra app addresses the API accepts (comma-separated), e.g. the Vercel URL. http://localhost:5173 is always allowed |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `EMAIL_FROM` | Email notifications. Optional: without `SMTP_USER` and `SMTP_PASS`, the app works but sends no emails. For Gmail, use an app password |

### Database

```bash
cd server
npm run db:migrate   # apply schema changes
npm run db:studio    # browse the data
```

To make someone an admin, set `is_admin` to true on their row in the `users` table.

## Tests

```bash
cd server && npm test
```

Server tests use Jest. CI runs lint and tests for both `client/` and `server/` on every pull request.

## Project layout

Each feature lives in its own folder under `client/src/features/` and `server/src/features/`. Shared files (`App.jsx`, `app.js`, `schema.prisma`) only get one line per feature.

Shared client pieces:

- `client/src/components/Logo.jsx`: the Errands wordmark
- `client/src/components/Skeleton.jsx`: blurred placeholders shown while pages load
- `client/src/styles.css`: all styles. Brand colours are blue (`--primary`) with yellow accents (`--yellow`); the font is Geist

## Contributing

Work on a branch named after the user story (for example `feat/US21-map-pins`) and open a pull request using the template in `.github/`.
