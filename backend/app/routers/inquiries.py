from datetime import datetime, timezone
from fastapi import APIRouter, status
from app.db.file_store import store
from app.schemas.inquiry import InquiryCreate, InquiryResponse

router = APIRouter(prefix="/api/inquiries", tags=["Inquiries"])


@router.get("", response_model=list[InquiryResponse])
def list_inquiries():
    """Return all saved contact inquiries (newest first)."""
    inquiries = store.get_collection("inquiries")
    return list(reversed(inquiries))


@router.post("", response_model=InquiryResponse, status_code=status.HTTP_201_CREATED)
def create_inquiry(payload: InquiryCreate):
    """Save a contact form submission to store.json."""
    data = store.read_all()
    inquiries = data["inquiries"]

    new_inquiry = {
        "id": store.next_id(inquiries),
        **payload.model_dump(),
        "created_at": datetime.now(timezone.utc).isoformat(),
    }
    inquiries.append(new_inquiry)
    store.write_all(data)
    return new_inquiry

