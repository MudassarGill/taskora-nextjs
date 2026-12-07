from fastapi import APIRouter, HTTPException, Query, status
from app.db.file_store import store
from app.schemas.product import ProductCreate, ProductResponse, ProductUpdate

router = APIRouter(prefix="/api/products", tags=["Products"])


@router.get("", response_model=list[ProductResponse])
def list_products(category: str | None = Query(default=None)):
    """Return all products or filter by category."""
    products = store.get_collection("products")
    if category and category.lower() != "all":
        return [
            item
            for item in products
            if item.get("category", "").lower() == category.lower()
        ]
    return products


@router.get("/{slug}", response_model=ProductResponse)
def get_product(slug: str):
    """Return a single product by slug."""
    products = store.get_collection("products")
    for item in products:
        if item.get("slug") == slug:
            return item
    raise HTTPException(
        status_code=status.HTTP_404_NOT_FOUND,
        detail=f"Product '{slug}' not found.",
    )


@router.post("", response_model=ProductResponse, status_code=status.HTTP_201_CREATED)
def create_product(payload: ProductCreate):
    """Add a new product and persist it to store.json."""
    data = store.read_all()
    products = data["products"]

    if any(item.get("slug") == payload.slug for item in products):
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=f"Product with slug '{payload.slug}' already exists.",
        )

    new_item = {"id": store.next_id(products), **payload.model_dump()}
    products.append(new_item)
    store.write_all(data)
    return new_item


@router.put("/{slug}", response_model=ProductResponse)
def update_product(slug: str, payload: ProductUpdate):
    """Update fields on an existing product."""
    data = store.read_all()
    products = data["products"]

    for index, item in enumerate(products):
        if item.get("slug") == slug:
            updates = payload.model_dump(exclude_unset=True)
            updated = {**item, **updates}
            products[index] = updated
            store.write_all(data)
            return updated

    raise HTTPException(
        status_code=status.HTTP_404_NOT_FOUND,
        detail=f"Product '{slug}' not found.",
    )


@router.delete("/{slug}", status_code=status.HTTP_204_NO_CONTENT)
def delete_product(slug: str):
    """Delete a product by slug."""
    data = store.read_all()
    products = data["products"]
    remaining = [item for item in products if item.get("slug") != slug]

    if len(remaining) == len(products):
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Product '{slug}' not found.",
        )

    data["products"] = remaining
    store.write_all(data)

