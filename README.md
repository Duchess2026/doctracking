# DocTRACKING (Next.js)

Document Transmittal, Routing, Assignment, Control, Inventory, Notation and Governance.

## Run

```bash
cp .env.example .env        # set DATABASE_URL (Postgres)
npm install
npx prisma db push          # creates the tables
npm run dev                 # http://localhost:3000
```

## How it is built

- `app/` is the Next.js App Router shell (layout, page, global styles).
- `public/legacy/app.js` is the full prototype interface (all five roles, routing, signatures, templates, imports, reports).
- `public/legacy/bridge.js` adds file downloads and loads/saves data through `/api/snapshot`.
- `app/api/snapshot/route.ts` stores the data set in Postgres through Prisma (`AppSnapshot`).
- `prisma/schema.prisma` also holds the normalized target schema (offices, divisions, users, documents, routing steps, history, attachments, templates). It is not wired in yet.

## Known limits

- Sign-in is the prototype user picker. There is no real authentication.
- All users share one saved data set, and attachments are stored inside it.
- This project was written without being installed or run.

## Suggested next steps

1. Add real authentication (Auth.js) and map it to the `User` table.
2. Replace the snapshot with the normalized tables and per-record API routes.
3. Move attachments to object storage and keep only the keys in the database.
4. Port the screens in `public/legacy/app.js` to React components one view at a time.
