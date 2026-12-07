from pydantic import BaseModel, Field


class ProductBase(BaseModel):
    slug: str = Field(min_length=2, max_length=120)
    name: str = Field(min_length=2, max_length=120)
    category: str = Field(min_length=2, max_length=80)
    price: str = Field(min_length=1, max_length=30)
    dimensions: str = Field(min_length=2, max_length=80)
    material: str = Field(min_length=2, max_length=120)
    short_description: str = Field(min_length=5, max_length=300)
    description: str = Field(min_length=10, max_length=1500)
    image_url: str = Field(min_length=1, max_length=300)
    alt: str = Field(min_length=2, max_length=200)


class ProductCreate(ProductBase):
    pass


class ProductUpdate(BaseModel):
    name: str | None = Field(default=None, min_length=2, max_length=120)
    category: str | None = Field(default=None, min_length=2, max_length=80)
    price: str | None = Field(default=None, min_length=1, max_length=30)
    dimensions: str | None = Field(default=None, min_length=2, max_length=80)
    material: str | None = Field(default=None, min_length=2, max_length=120)
    short_description: str | None = Field(default=None, min_length=5, max_length=300)
    description: str | None = Field(default=None, min_length=10, max_length=1500)
    image_url: str | None = Field(default=None, min_length=1, max_length=300)
    alt: str | None = Field(default=None, min_length=2, max_length=200)


class ProductResponse(ProductBase):
    id: int

