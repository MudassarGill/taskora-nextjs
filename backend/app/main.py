from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.routers import auth, inquiries, products, services

app = FastAPI(
    title=settings.APP_NAME,
    description="File-backed FastAPI backend for Sofa Store (ready to swap to PostgreSQL later).",
    version="0.1.0",
)

allowed_origins = {
    settings.FRONTEND_URL,
    "http://localhost:3000",
    "http://127.0.0.1:3000",
}

app.add_middleware(
    CORSMiddleware,
    allow_origins=list(allowed_origins),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(products.router)
app.include_router(services.router)
app.include_router(inquiries.router)
app.include_router(auth.router)


@app.get("/health", tags=["Health"])
def health_check():
    """Quick health check to verify the backend is running."""
    return {"status": "ok", "storage": "json-file"}

