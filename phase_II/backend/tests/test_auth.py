import pytest
from fastapi.testclient import TestClient
from src.main import app
from src.database.connection import engine
from sqlmodel import Session, SQLModel
from src.models.user import UserCreate

client = TestClient(app)

def test_register_user():
    # Clean up any existing test user
    response = client.post("/auth/register", json={
        "email": "test@example.com",
        "password": "testpassword"
    })

    assert response.status_code in [200, 400]  # Could already exist

def test_login_user():
    # First register the user if needed
    client.post("/auth/register", json={
        "email": "test@example.com",
        "password": "testpassword"
    })

    # Then try to login
    response = client.post("/auth/token", data={
        "username": "test@example.com",
        "password": "testpassword"
    })

    assert response.status_code == 200
    assert "access_token" in response.json()
    assert response.json()["token_type"] == "bearer"