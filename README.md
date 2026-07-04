# Preorder Jersey — Amethyst 01

Mobile-first jersey preorder form (Bahasa Indonesia, IDR pricing). Backend + frontend implementation of the `Preorder Jersey.dc.html` design.

## Structure

- `backend/` — Express + TypeScript API, JSON file storage under `backend/data/`.
- `frontend/` — Vite + React + TypeScript, ported 1:1 from the design (Krakend design tokens, live front/back jersey preview).

## Run locally

```
npm install
cp backend/.env.example backend/.env   # set ADMIN_USER / ADMIN_PASS
npm run dev
```

Frontend dev server runs on `http://localhost:5173` and proxies `/api/*` to the backend on `:4000`.

## Build & run for production

```
npm run build
npm start
```

Serves the built frontend and the API from a single Express process on `PORT` (default `4000`).

## Environment variables (`backend/.env`)

- `PORT` — server port (default `4000`)
- `UNIT_PRICE` — price per jersey in IDR (default `100000`)
- `ADMIN_USER` / `ADMIN_PASS` — Basic Auth credentials for `GET /api/admin/report`. The report endpoint refuses all requests until both are set.
