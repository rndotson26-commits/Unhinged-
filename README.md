# Unhinged Astrology

A satirical astrology web app delivering brutally honest, sarcastic horoscopes and compatibility readings tied to real planetary calculations. No pastel vibes.

## Quick Start

```bash
# Install dependencies
pnpm install

# Set up environment
echo "DATABASE_URL=postgresql://..." > .env.local

# Run dev servers
pnpm run dev
```

## Development

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080)
- `pnpm --filter @workspace/unhinged-astrology run dev` — run the frontend (auto-assigned port)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5
- Frontend: React + Vite + Tailwind v4
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod
- API codegen: Orval
- Ephemeris: Jean Meeus astronomical algorithms
- Horoscope copy: Template-based sarcastic generator
