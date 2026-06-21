# ✅ DoneZo — *done & dusted*

A premium task management application. Add, view, edit, complete, and delete tasks
through a polished, fully responsive interface backed by a clean REST API.

Built to spec: **React/Next.js** frontend, **Node.js + Express** backend with a
**JSON file** store, styled with **Material UI** *and* **Bootstrap**, animated with
**framer-motion**, and ready to deploy on **Vercel** + **Railway**.

---

## ✨ Features

- **Full CRUD** — create, read, update, delete tasks via the Express API.
- **Designed UI** — editorial "Almanac" theme: ink on warm paper, one persimmon accent, characterful serif + grotesque + mono pairing. Not a stock template.
- **Modal add/edit** — Material UI dialog instead of a separate page.
- **Snackbar feedback** — confirmation on every create / update / delete.
- **Status indicators** — completed tasks are struck through and dimmed.
- **Priority badges** — low / medium / high, color-coded with accent bars.
- **Progress bar** — live completion percentage in the hero.
- **Filtering** — All / Active / Done, with priority-aware sorting.
- **Responsive** — Bootstrap grid; works on desktop, tablet, and mobile.
- **Motion** — framer-motion list, card, and dialog animations.

## 🗺️ Pages

| Route       | What it does |
|-------------|--------------|
| `/`         | Task dashboard — list, add, edit, complete, delete, filter |
| `/stats`    | Live analytics — totals, completion rate, priority breakdown |
| `/about`    | Product overview + design principles |
| `/settings` | Point the app at a different API URL, clear completed tasks |
| `*`         | Custom 404 |

## 🧱 Tech stack

| Layer    | Tools |
|----------|-------|
| Frontend | Next.js 14 (App Router), React 18, Material UI, Bootstrap 5, framer-motion, Axios |
| Backend  | Node.js, Express, JSON file persistence |
| Deploy   | Vercel (frontend), Railway (backend) |

## 📁 Structure

```
.
├── backend/                Express API
│   ├── server.js           App entry + middleware
│   ├── routes/tasks.js     CRUD endpoints + validation
│   ├── store.js            JSON file read/write
│   ├── data/tasks.json     Task storage (seeded)
│   └── railway.json        Railway deploy config
└── frontend/               Next.js app
    ├── app/                Layout, theme, MUI registry, page
    ├── components/         Navbar, Hero, TaskCard, TaskFormDialog
    ├── lib/api.js          HTTP service layer (Axios)
    └── vercel.json         Vercel deploy config
```

## 🗃️ Task model

```json
{
  "id": "uuid",
  "title": "string (required)",
  "description": "string",
  "completed": false,
  "priority": "low | medium | high",
  "createdAt": "ISO timestamp"
}
```

## 🔌 API

Base URL: `http://localhost:5000`

| Method | Endpoint      | Description        |
|--------|---------------|--------------------|
| GET    | `/tasks`      | List all tasks     |
| GET    | `/tasks/:id`  | Get one task       |
| POST   | `/tasks`      | Create a task      |
| PUT    | `/tasks/:id`  | Update a task      |
| DELETE | `/tasks/:id`  | Delete a task      |

Validation returns `400` for an empty title; unknown IDs return `404`.

## 🚀 Run locally

Two terminals.

**Backend**
```bash
cd backend
npm install
npm start        # http://localhost:5000
```

**Frontend**
```bash
cd frontend
npm install
npm run dev      # http://localhost:3000
```

The frontend reads the API URL from `frontend/.env.local`:
```
NEXT_PUBLIC_API_URL=http://localhost:5000
```

## ☁️ Deploy

**Backend → Railway**
1. New Project from this repo; set Root Directory to `backend` (config in `railway.json`).
2. Railway runs `npm start` and injects `PORT` automatically. Generate a domain.

**Frontend → Vercel**
1. Import the repo, set the root directory to `frontend/`.
2. Add env var `NEXT_PUBLIC_API_URL` = your Railway backend URL.
3. Deploy.

> Note: the JSON file store resets on Railway's free tier redeploys (ephemeral disk). See DEPLOYMENT.md for full steps.
> Swap `store.js` for a database for durable production use.

## 🧪 Tested

CRUD verified end-to-end (GET/POST/PUT/DELETE, validation `400`, missing `404`);
production `next build` passes; frontend renders against the live API.
