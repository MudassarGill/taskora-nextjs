import base64
import hashlib
import hmac
import json
import secrets
import time
from app.core.config import settings


def hash_password(password: str) -> str:
    """Hash a password with a random salt using PBKDF2-HMAC-SHA256."""
    salt = secrets.token_hex(16)
    digest = hashlib.pbkdf2_hmac(
        "sha256", password.encode("utf-8"), salt.encode("utf-8"), 100_000
    ).hex()
    return f"{salt}${digest}"


def verify_password(password: str, stored_hash: str) -> bool:
    """Verify a plain password against a stored salt$hash value."""
    try:
        salt, expected_digest = stored_hash.split("$", 1)
    except ValueError:
        return False

    actual_digest = hashlib.pbkdf2_hmac(
        "sha256", password.encode("utf-8"), salt.encode("utf-8"), 100_000
    ).hex()
    return hmac.compare_digest(actual_digest, expected_digest)


def _b64url_encode(data: bytes) -> str:
    return base64.urlsafe_b64encode(data).rstrip(b"=").decode("ascii")


def _b64url_decode(text: str) -> bytes:
    padding = "=" * (-len(text) % 4)
    return base64.urlsafe_b64decode(text + padding)


def create_access_token(payload: dict, expires_seconds: int = 86_400) -> str:
    """Create a signed token (JWT-style header.payload.signature)."""
    header = _b64url_encode(
        json.dumps({"alg": "HS256", "typ": "JWT"}, separators=(",", ":")).encode()
    )
    token_payload = {**payload, "exp": int(time.time()) + expires_seconds}
    body = _b64url_encode(
        json.dumps(token_payload, separators=(",", ":")).encode()
    )
    signing_input = f"{header}.{body}".encode("utf-8")
    signature = hmac.new(
        settings.SECRET_KEY.encode("utf-8"), signing_input, hashlib.sha256
    ).digest()
    return f"{header}.{body}.{_b64url_encode(signature)}"


def decode_access_token(token: str) -> dict | None:
    """Verify signature and expiration; return payload dict or None."""
    parts = token.split(".")
    if len(parts) != 3:
        return None

    header, body, sig = parts
    signing_input = f"{header}.{body}".encode("utf-8")
    expected_sig = _b64url_encode(
        hmac.new(
            settings.SECRET_KEY.encode("utf-8"), signing_input, hashlib.sha256
        ).digest()
    )
    if not hmac.compare_digest(sig, expected_sig):
        return None

    try:
        payload = json.loads(_b64url_decode(body).decode("utf-8"))
    except (ValueError, UnicodeDecodeError):
        return None

    if payload.get("exp", 0) < int(time.time()):
        return None
    return payload

