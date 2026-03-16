# VogueVissionWorlld Backend (FastAPI)

## Local setup

```powershell
cd backend
python -m venv env
env\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

## Endpoints

- `GET /health`
- `POST /contact`
- `POST /creator-apply`

## Storage

Requests are appended as JSONL under `backend/data/`.
