from fastapi import APIRouter, status
from app.db.file_store import store
from app.schemas.service import ServiceCreate, ServiceResponse

router = APIRouter(prefix="/api/services", tags=["Services"])


@router.get("", response_model=list[ServiceResponse])
def list_services():
    """Return all Sofa Store services."""
    return store.get_collection("services")


@router.post("", response_model=ServiceResponse, status_code=status.HTTP_201_CREATED)
def create_service(payload: ServiceCreate):
    """Add a new service and save it to store.json."""
    data = store.read_all()
    services = data["services"]
    new_service = {"id": store.next_id(services), **payload.model_dump()}
    services.append(new_service)
    store.write_all(data)
    return new_service

