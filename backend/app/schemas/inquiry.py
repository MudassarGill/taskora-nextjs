from pydantic import BaseModel, Field


class InquiryCreate(BaseModel):
    name: str = Field(min_length=2, max_length=100)
    email: str = Field(min_length=5, max_length=150, pattern=r"^[^@\s]+@[^@\s]+\.[^@\s]+$")
    topic: str = Field(min_length=2, max_length=120)
    message: str = Field(min_length=5, max_length=2000)


class InquiryResponse(InquiryCreate):
    id: int
    created_at: str

