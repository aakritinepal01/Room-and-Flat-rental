# Nivas

A broker-free room rental platform for Nepal. Renters find verified rooms, landlords list spaces directly, and every booking follows a clear digital process.

---

## Tech Stack

- **Framework** — Next.js 15 (App Router)
- **Language** — TypeScript
- **Styling** — Tailwind CSS
- **Database** — PostgreSQL via [Neon](https://neon.tech)
- **ORM** — Prisma
- **Auth** — JWT (jose) stored in HTTP-only cookies
- **Validation** — Zod + React Hook Form

---

## Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/your-username/nivas.git
cd nivas
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

```bash
cp .env.example .env
```

Open `.env` and fill in:

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | Neon PostgreSQL pooled connection URL |
| `DIRECT_URL` | Neon PostgreSQL direct connection URL |
| `JWT_SECRET` | Random string, minimum 32 characters |

### 4. Push database schema

```bash
npm run db:push
```

### 5. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Project Structure

```
src/
├── app/
│   ├── (auth)/          # Login & Register pages (no navbar/footer)
│   │   ├── login/
│   │   └── register/
│   ├── api/             # API routes
│   │   ├── auth/        # login, logout, me, register
│   │   └── listings/    # featured listings
│   ├── layout.tsx       # Root layout (Navbar + Footer)
│   └── page.tsx         # Landing page
├── components/
│   ├── forms/           # Auth forms, listing search
│   ├── layout/          # Navbar, Footer
│   ├── listings/        # Room cards, featured rooms
│   └── ui/              # Reusable UI components
└── lib/
    ├── auth.ts          # JWT session helpers
    ├── db.ts            # Prisma client
    ├── site-config.ts   # Site name, tagline, contact
    ├── utils.ts         # formatNpr helper
    └── validators/      # Zod schemas for forms
```

---

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run db:push` | Push Prisma schema to database |
| `npm run db:studio` | Open Prisma Studio (database GUI) |

---

## Environment Variables

Never commit `.env` — it is listed in `.gitignore`. Use `.env.example` as a template and share it with teammates so they know which variables to set.
