import json
from pathlib import Path
import pytest
from fastapi.testclient import TestClient

from app.db.file_store import JsonFileStore
from app.main import app
from app.routers import auth as auth_router
from app.routers import inquiries as inquiries_router
from app.routers import products as products_router
from app.routers import services as services_router


@pytest.fixture()
def client(tmp_path: Path, monkeypatch: pytest.MonkeyPatch):
    seed_path = Path(__file__).resolve().parent.parent / "app" / "data" / "store.json"
    temp_store_path = tmp_path / "store.json"
    temp_store_path.write_text(seed_path.read_text(encoding="utf-8"), encoding="utf-8")

    test_store = JsonFileStore(file_path=temp_store_path)
    monkeypatch.setattr(products_router, "store", test_store)
    monkeypatch.setattr(services_router, "store", test_store)
    monkeypatch.setattr(inquiries_router, "store", test_store)
    monkeypatch.setattr(auth_router, "store", test_store)

    return TestClient(app), temp_store_path


def test_health_check(client):
    test_client, _ = client
    res = test_client.get("/health")
    assert res.status_code == 200
    assert res.json() == {"status": "ok", "storage": "json-file"}


def test_products_crud_and_filter(client):
    test_client, store_path = client

    res = test_client.get("/api/products")
    assert res.status_code == 200
    assert len(res.json()) == 4

    filtered = test_client.get("/api/products", params={"category": "Coffee Tables"})
    assert filtered.status_code == 200
    assert len(filtered.json()) == 2

    detail = test_client.get("/api/products/oakwood-center-table")
    assert detail.status_code == 200
    assert detail.json()["name"] == "Oakwood Center Table"

    created = test_client.post(
        "/api/products",
        json={
            "slug": "velvet-sofa-bench",
            "name": "Velvet Sofa Bench",
            "category": "Sofas",
            "price": "$690",
            "dimensions": '60" W x 20" D x 18" H',
            "material": "Performance Velvet & Oak",
            "short_description": "Plush lounge bench built for living rooms.",
            "description": "Hand-upholstered velvet bench designed to pair with wooden tables.",
            "image_url": "/main image.jpg",
            "alt": "Velvet Sofa Bench",
        },
    )
    assert created.status_code == 201
    assert created.json()["id"] == 5

    saved = json.loads(store_path.read_text(encoding="utf-8"))
    assert len(saved["products"]) == 5

    updated = test_client.put(
        "/api/products/velvet-sofa-bench", json={"price": "$650"}
    )
    assert updated.status_code == 200
    assert updated.json()["price"] == "$650"

    deleted = test_client.delete("/api/products/velvet-sofa-bench")
    assert deleted.status_code == 204


def test_services_and_inquiries(client):
    test_client, store_path = client

    services_res = test_client.get("/api/services")
    assert services_res.status_code == 200
    assert len(services_res.json()) == 6

    inquiry_res = test_client.post(
        "/api/inquiries",
        json={
            "name": "Amina",
            "email": "amina@example.com",
            "topic": "Table Collection Inquiry",
            "message": "Do you deliver the Oakwood Center Table this week?",
        },
    )
    assert inquiry_res.status_code == 201
    body = inquiry_res.json()
    assert body["id"] == 1
    assert body["name"] == "Amina"

    saved = json.loads(store_path.read_text(encoding="utf-8"))
    assert len(saved["inquiries"]) == 1

    list_res = test_client.get("/api/inquiries")
    assert list_res.status_code == 200
    assert len(list_res.json()) == 1


def test_auth_register_login_and_me(client):
    test_client, _ = client

    reg_res = test_client.post(
        "/api/auth/register",
        json={
            "name": "Zain",
            "email": "zain@example.com",
            "password": "secret123",
        },
    )
    assert reg_res.status_code == 201
    token = reg_res.json()["access_token"]
    assert reg_res.json()["user"]["email"] == "zain@example.com"

    me_res = test_client.get(
        "/api/auth/me", headers={"Authorization": f"Bearer {token}"}
    )
    assert me_res.status_code == 200
    assert me_res.json()["name"] == "Zain"

    login_res = test_client.post(
        "/api/auth/login",
        json={"email": "zain@example.com", "password": "secret123"},
    )
    assert login_res.status_code == 200
    assert login_res.json()["user"]["name"] == "Zain"

    bad_login = test_client.post(
        "/api/auth/login",
        json={"email": "zain@example.com", "password": "wrong"},
    )
    assert bad_login.status_code == 401

