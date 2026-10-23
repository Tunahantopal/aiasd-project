from fastapi.testclient import TestClient

from server.main import app


client = TestClient(app)


def test_TC_001_01_correct_code_logs_in():
    response = client.post(
        "/auth/login",
        json={
            "email": "user@example.com",
            "code": "1234"
        },
    )

    assert response.status_code == 200
    assert response.json() == {"token": "skillmirror-token"}


def test_TC_001_02_wrong_code_is_refused():
    response = client.post(
        "/auth/login",
        json={
            "email": "user@example.com",
            "code": "0000"
        },
    )

    assert response.status_code == 401

def test_TC_001_03_expired_code_is_refused():
    response = client.post(
        "/auth/login",
        json={
            "email": "deniz@example.com",
            "code": "1234"
        },
    )

    assert response.status_code == 401