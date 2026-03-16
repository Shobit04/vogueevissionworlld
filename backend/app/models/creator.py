from pydantic import BaseModel, EmailStr, Field


class CreatorApplicationIn(BaseModel):
    name: str = Field(min_length=2, max_length=100)
    email: EmailStr
    platform: str = Field(min_length=2, max_length=60)
    handle: str = Field(min_length=2, max_length=60)
    niche: str = Field(min_length=2, max_length=80)
    message: str = Field(min_length=10, max_length=5000)


class CreatorApplicationOut(BaseModel):
    ok: bool = True
    id: str
