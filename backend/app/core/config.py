import os
from pathlib import Path
from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parent.parent.parent
load_dotenv(BASE_DIR / ".env")


class Settings:
    """Application settings loaded from environment variables."""

    APP_NAME: str = os.getenv("APP_NAME", "Sofa Store API")
    FRONTEND_URL: str = os.getenv("FRONTEND_URL", "http://localhost:3000")
    SECRET_KEY: str = os.getenv(
        "SECRET_KEY", "sofa-store-dev-secret-change-in-production"
    )
    DATA_FILE_PATH: Path = BASE_DIR / os.getenv(
        "DATA_FILE_PATH", "app/data/store.json"
    )


settings = Settings()

