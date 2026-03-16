from pydantic import BaseModel, EmailStr, Field


class ContactMessageIn(BaseModel):
    name: str = Field(min_length=2, max_length=100)
    email: EmailStr
    brand_name: str = Field(min_length=2, max_length=120)
    message: str = Field(min_length=10, max_length=5000)


class ContactMessageOut(BaseModel):
    ok: bool = True
    id: str
