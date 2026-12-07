# Nest Dehradun — Rental listings

A responsive rental directory for Dehradun built with Next.js App Router, TypeScript, Tailwind CSS, MongoDB, and Route Handlers. The seeker view and demo owner dashboard use the same MongoDB `properties` collection.

## Setup

1. Install Node.js 20.19+ and MongoDB Atlas (or a local MongoDB instance).
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and set `MONGODB_URI` and optionally `MONGODB_DB`.
4. In Atlas, allow your development/deployment network in Network Access and create a database user with read/write access to this database.
5. Seed fictional sample listings: `npm run seed`.
6. Start locally: `npm run dev` and open `http://localhost:3000`.

## Deployment (Vercel)

Push this repository to GitHub, import it in Vercel, and add `MONGODB_URI` and `MONGODB_DB` to Project Settings → Environment Variables. Redeploy after adding variables. Run the seed script once from a trusted local environment using the same database URI (do not expose it in frontend code). Verify both `/` and `/owner` on the deployed domain.

## Pages

- `/` — explore, search by title/locality, combine type and max-rent filters, reset filters, responsive listing cards.
- `/properties/[id]` — property details and unavailable/deleted listing state.
- `/owner` — demo-only owner management; add/edit/delete, with browser confirmation before deletion.

## API overview

- `GET /api/properties` — list properties.
- `POST /api/properties` — create; validates required text, type, positive rent, amenities and optional HTTP(S) image URL.
- `GET /api/properties/:id` — get one listing; returns 404 if absent.
- `PUT /api/properties/:id` — update; validates input and returns 404 if absent.
- `DELETE /api/properties/:id` — delete; returns 404 if absent.

All database access is server-side. IDs are MongoDB ObjectIds. API errors use appropriate 400, 404, or 500 responses.

## Data model

`title`, `locality`, `type` (`PG` | `Hostel` | `Flat`), `rent` (positive INR number), `amenities` (string array), `availability`, optional `imageUrl`, `description`, `createdAt`.

## AI usage

AI assistance was used for planning, boilerplate, code drafting, and documentation. The implementation should be reviewed and tested by the candidate; be prepared to explain the data flow, validation, and MongoDB operations.

## Known limitations

- Owner dashboard is intentionally demo-only and has no authentication.
- Image URLs only; no upload pipeline. Listings without images use a stylized placeholder.
- No bookings, payments, chat, maps, or real customer data.
- This source package is not deployed automatically; configure MongoDB and deploy to Vercel (or equivalent) before submitting a live demo link.
