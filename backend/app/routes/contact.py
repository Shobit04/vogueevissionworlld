from fastapi import APIRouter

from app.models.contact import ContactMessageIn, ContactMessageOut
from app.services.storage import storage_from_env

router = APIRouter(tags=["contact"])


@router.post("/contact", response_model=ContactMessageOut)
def create_contact_message(body: ContactMessageIn):
    storage = storage_from_env()
    record_id = storage.append(
        "contact_messages",
        {
            "name": body.name,
            "email": str(body.email),
            "brand_name": body.brand_name,
            "message": body.message,
        },
    )
    return ContactMessageOut(id=record_id)
