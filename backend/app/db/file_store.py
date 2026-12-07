import json
from pathlib import Path
from threading import Lock
from app.core.config import settings

_file_lock = Lock()

DEFAULT_STORE = {
    "products": [],
    "services": [],
    "inquiries": [],
    "users": [],
}


class JsonFileStore:
    """Simple JSON file storage layer (easy to swap for PostgreSQL later)."""

    def __init__(self, file_path: Path | None = None):
        self.file_path = file_path or settings.DATA_FILE_PATH
        self._ensure_file_exists()

    def _ensure_file_exists(self) -> None:
        self.file_path.parent.mkdir(parents=True, exist_ok=True)
        if not self.file_path.exists():
            self.file_path.write_text(
                json.dumps(DEFAULT_STORE, indent=2), encoding="utf-8"
            )

    def read_all(self) -> dict:
        with _file_lock:
            self._ensure_file_exists()
            raw = self.file_path.read_text(encoding="utf-8")
            data = json.loads(raw) if raw.strip() else {}
            for key, default_val in DEFAULT_STORE.items():
                data.setdefault(key, list(default_val))
            return data

    def write_all(self, data: dict) -> None:
        with _file_lock:
            self._ensure_file_exists()
            self.file_path.write_text(
                json.dumps(data, indent=2), encoding="utf-8"
            )

    def get_collection(self, key: str) -> list[dict]:
        return self.read_all().get(key, [])

    def next_id(self, items: list[dict]) -> int:
        return max((item.get("id", 0) for item in items), default=0) + 1


store = JsonFileStore()

