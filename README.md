# Inventory Pal

A restaurant inventory app scaffold built with Next.js, TypeScript, Tailwind CSS, and Prisma.

## Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Prisma (SQLite in development)

## Getting Started

```bash
npm install
cp .env.example .env
npx prisma generate
npx prisma db push
npm run seed
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Demo Routes

- `/login` — login scaffold
- `/admin` — basic admin dashboard scaffold
- `/staff` — basic staff dashboard scaffold

## Seeded Users

- `admin@inventorypal.app` (ADMIN)
- `staff@inventorypal.app` (STAFF)
