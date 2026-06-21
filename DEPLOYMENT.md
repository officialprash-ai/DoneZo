# 🚀 DoneZo — Deployment Runbook

Push to GitHub, deploy the backend on **Railway**, the frontend on **Vercel**.
Everything below runs on **your machine** (Git can't run from the assistant's sandbox).

---

## 0. One-time cleanup

A broken `.git` folder was left in the project (a sandbox tried to init Git and
couldn't finish). Delete it first, in PowerShell:

```powershell
cd "C:\Users\Prasad\Desktop\Project AI Alpha\Project AI Alpha"
Remove-Item -Recurse -Force .git
```

Also delete the stale frontend dependencies so the first install is clean:

```powershell
Remove-Item -Recurse -Force frontend\node_modules -ErrorAction SilentlyContinue
```

---

## 1. Push to GitHub

### Option A — GitHub website + Git
1. Go to **github.com/new**, create a repo named **`donezo`**. Leave it empty
   (no README, no .gitignore — you already have both).
2. Back in PowerShell, in the project root:

```powershell
cd "C:\Users\Prasad\Desktop\Project AI Alpha\Project AI Alpha"
git init
git add .
git commit -m "DoneZo: full-stack task manager"
git branch -M main
git remote add origin https://github.com/<your-username>/donezo.git
git push -u origin main
```

### Option B — GitHub CLI (one command)
If you have the `gh` CLI installed and logged in:

```powershell
cd "C:\Users\Prasad\Desktop\Project AI Alpha\Project AI Alpha"
git init && git add . && git commit -m "DoneZo: full-stack task manager"
gh repo create donezo --public --source=. --remote=origin --push
```

> `node_modules`, `.next`, and `.env*.local` are already git-ignored, so they
> won't be uploaded.

---

## 2. Deploy the backend → Railway

1. Go to **railway.app** → **New Project** → **Deploy from GitHub repo** →
   pick **`donezo`**.
2. Open the service → **Settings**:
   - **Root Directory** → set to **`backend`**  ← important (it's a monorepo).
   - Build/Start are handled by `backend/railway.json` (Nixpacks → `npm start`).
     Railway injects `PORT` automatically; the server already reads it.
3. **Settings → Networking → Generate Domain**. Copy the URL, e.g.
   `https://donezo-api.up.railway.app`.
4. Verify it's live — open in a browser:
   - `https://<your-railway-url>/`        → `{"name":"DoneZo API","status":"ok",...}`
   - `https://<your-railway-url>/tasks`    → a JSON array of tasks

> **Note:** the free tier stores tasks in a JSON file on an ephemeral disk, so
> data resets on each redeploy. Perfect for a demo. For permanent storage, swap
> `backend/store.js` for a database later.

---

## 3. Deploy the frontend → Vercel

1. Go to **vercel.com** → **Add New… → Project** → import the **`donezo`** repo.
2. Configure:
   - **Root Directory** → **`frontend`**
   - **Framework Preset** → Next.js (auto-detected)
3. **Environment Variables** — add one:

   | Name | Value |
   |------|-------|
   | `NEXT_PUBLIC_API_URL` | your Railway URL from step 2.3 (no trailing slash) |

4. Click **Deploy**. When it finishes, open the Vercel URL.

> If you forget the env var, the app falls back to `http://localhost:5000` and
> the live site won't load tasks. You can add/edit it anytime under
> **Settings → Environment Variables**, then **Redeploy**.

---

## 4. Verify end-to-end

On your live Vercel URL:
1. Add a task → it should appear instantly.
2. Refresh the page → the task is still there (it's coming from Railway).
3. Toggle complete, edit, delete → all should work.
4. Visit `/stats`, `/about`, `/settings` and the mobile menu.

The backend already sends open CORS headers, so the Vercel domain can call it
out of the box.

---

## 5. Future updates

Both platforms auto-redeploy on every push to `main`:

```powershell
git add .
git commit -m "your change"
git push
```

Railway rebuilds the API, Vercel rebuilds the site. Done.
