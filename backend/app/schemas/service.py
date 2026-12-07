from pydantic import BaseModel, Field


class ServiceBase(BaseModel):
    title: str = Field(min_length=2, max_length=120)
    description: str = Field(min_length=5, max_length=500)
    tag: str = Field(min_length=2, max_length=40)


class ServiceCreate(ServiceBase):
    pass


class ServiceResponse(ServiceBase):
    id: int

