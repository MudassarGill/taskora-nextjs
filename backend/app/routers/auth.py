from datetime import datetime, timezone
from fastapi import APIRouter, Depends, Header, HTTPException, status
from app.core.security import (
    create_access_token,
    decode_access_token,
    hash_password,
    verify_password,
)
from app.db.file_store import store
from app.schemas.user import (
    AuthTokenResponse,
    UserLogin,
    UserRegister,
    UserResponse,
)

router = APIRouter(prefix="/api/auth", tags=["Auth"])


def _to_user_response(user: dict) -> UserResponse:
    return UserResponse(
        id=user["id"],
        name=user["name"],
        email=user["email"],
        created_at=user["created_at"],
    )


def get_current_user(authorization: str | None = Header(default=None)) -> UserResponse:
    """Extract and verify Bearer token from Authorization header."""
    if not authorization or not authorization.lower().startswith("bearer "):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Missing or invalid Authorization header.",
        )

    token = authorization.split(" ", 1)[1].strip()
    payload = decode_access_token(token)
    if not payload or "sub" not in payload:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired access token.",
        )

    users = store.get_collection("users")
    for user in users:
        if user.get("email", "").lower() == str(payload["sub"]).lower():
            return _to_user_response(user)

    raise HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="User account not found.",
    )


@router.post(
    "/register",
    response_model=AuthTokenResponse,
    status_code=status.HTTP_201_CREATED,
)
def register(payload: UserRegister):
    """Create a new customer account in store.json and return an access token."""
    data = store.read_all()
    users = data["users"]
    normalized_email = payload.email.strip().lower()

    if any(u.get("email", "").lower() == normalized_email for u in users):
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="An account with this email already exists.",
        )

    new_user = {
        "id": store.next_id(users),
        "name": payload.name.strip(),
        "email": normalized_email,
        "hashed_password": hash_password(payload.password),
        "created_at": datetime.now(timezone.utc).isoformat(),
    }
    users.append(new_user)
    store.write_all(data)

    token = create_access_token({"sub": new_user["email"], "uid": new_user["id"]})
    return AuthTokenResponse(
        access_token=token,
        user=_to_user_response(new_user),
    )


@router.post("/login", response_model=AuthTokenResponse)
def login(payload: UserLogin):
    """Verify email and password and return an access token."""
    users = store.get_collection("users")
    normalized_email = payload.email.strip().lower()

    matched_user = next(
        (u for u in users if u.get("email", "").lower() == normalized_email),
        None,
    )
    if not matched_user or not verify_password(
        payload.password, matched_user.get("hashed_password", "")
    ):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password.",
        )

    token = create_access_token(
        {"sub": matched_user["email"], "uid": matched_user["id"]}
    )
    return AuthTokenResponse(
        access_token=token,
        user=_to_user_response(matched_user),
    )


@router.get("/me", response_model=UserResponse)
def read_me(current_user: UserResponse = Depends(get_current_user)):
    """Return the currently authenticated user."""
    return current_user

