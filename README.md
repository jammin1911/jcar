# jCar

An open-source web clone of **aCar** (Fuelly's Android vehicle tracker) —
fuel-ups, services, expenses, purchases and sales, with browse, statistics,
reporting and predictions, recreated as a vertical phone-style web app.

Planned additions over aCar: per-user accounts and **vehicle sharing**, so
family members can share a vehicle and all add records to it.

## Stack

SvelteKit + TypeScript, SQLite (via Drizzle ORM), single Docker container
served by adapter-node. No published ports — designed to sit behind a
Cloudflare Tunnel (or any reverse proxy) on a private IP.

## Run locally

```bash
npm install
npm run dev
```

## Deploy

See `AGENTS.md` for the full hosting/compose methodology used on the
production host (static Docker IP `192.168.50.76`, tunnel-only access).

```bash
docker compose build app && docker compose up -d app
```

## Status

Early prototype: UI recreation with sample data. Auth, database and record
CRUD are in progress.

## License

MIT
