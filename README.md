# VogueVissionWorlld — Modern AI-era Media Agency Website

Brand motto: **"Where brands and creators build culture."**

This repo contains:

- `frontend/` — Next.js 14 (App Router) + TypeScript + Tailwind + Framer Motion + dark/light theme
- `backend/` — FastAPI (Python) REST API with CORS + validation + local JSONL storage

## 1) Folder structure

```
project-root/
  frontend/
  backend/
  README.md
```

---

## 2) Frontend (Next.js)

### Prerequisites

- Node.js 18+ (recommended: 20+)

### Setup

```powershell
cd frontend
copy .env.example .env.local
npm install
npm run dev
```

Open `http://localhost:3000`.

### Environment variables

- `NEXT_PUBLIC_API_BASE_URL` — your FastAPI base URL
  - Local: `http://localhost:8000`
  - Production (Render/Railway): `https://<your-backend>.onrender.com`

---

## 3) Backend (FastAPI)

### Prerequisites

- Python 3.10+ recommended

### Create virtual environment

```powershell
cd backend
python -m venv env
env\Scripts\activate
```

Mac/Linux:

```bash
cd backend
python -m venv env
source env/bin/activate
```

### Install dependencies

```powershell
pip install -r requirements.txt
```

(If you want to regenerate `requirements.txt` later)

```powershell
pip freeze > requirements.txt
```

### Run the server

```powershell
uvicorn app.main:app --reload
```

Backend runs on `http://localhost:8000`.

### API endpoints

- `GET /health`
- `POST /contact`
- `POST /creator-apply`

### Backend environment variables (`backend/.env`)

- `CORS_ORIGINS` — comma-separated origins (set to your Vercel domain in prod)
- `STORAGE_DIR` — where JSONL files are written (default `./data`)

Storage files:

- `backend/data/contact_messages.jsonl`
- `backend/data/creator_applications.jsonl`

---

## 4) Deployment

### Frontend → Vercel

1. Push this repo to GitHub
2. Import in Vercel
3. Set **Root Directory** to `frontend`
4. Build command: `npm run build`
5. Add env var:
   - `NEXT_PUBLIC_API_BASE_URL` = your deployed backend URL

### Backend → Render or Railway (free tier)

- Start command:

```bash
uvicorn app.main:app --host 0.0.0.0 --port 8000
```

- Add env vars in the platform dashboard:
  - `CORS_ORIGINS` = `https://<your-vercel-app>.vercel.app`
  - `STORAGE_DIR` = `./data`

---

## 5) GitHub

Your repo (as provided):

- `https://github.com/Shobit04/vogueevissionworlld.git`

Quick push (from project root):

```powershell
git init
git add .
git commit -m "Initial VogueVissionWorlld website"
git remote add origin https://github.com/Shobit04/vogueevissionworlld.git
git branch -M main
git push -u origin main
```
