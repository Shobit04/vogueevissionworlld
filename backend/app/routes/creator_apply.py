from fastapi import APIRouter

from app.models.creator import CreatorApplicationIn, CreatorApplicationOut
from app.services.storage import storage_from_env

router = APIRouter(tags=["creators"])


@router.post("/creator-apply", response_model=CreatorApplicationOut)
def create_creator_application(body: CreatorApplicationIn):
    storage = storage_from_env()
    record_id = storage.append(
        "creator_applications",
        {
            "name": body.name,
            "email": str(body.email),
            "platform": body.platform,
            "handle": body.handle,
            "niche": body.niche,
            "message": body.message,
        },
    )
    return CreatorApplicationOut(id=record_id)
