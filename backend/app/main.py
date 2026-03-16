import os

from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes.health import router as health_router
from app.routes.contact import router as contact_router
from app.routes.creator_apply import router as creator_apply_router

load_dotenv()

app = FastAPI(
    title="VogueVissionWorlld API",
    version="0.1.0",
)

cors_origins_raw = os.getenv("CORS_ORIGINS", "")
origins = [o.strip() for o in cors_origins_raw.split(",") if o.strip()]

# Dev-friendly default: allow all origins if none configured.
allow_origins = origins if origins else ["*"]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allow_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health_router)
app.include_router(contact_router)
app.include_router(creator_apply_router)
