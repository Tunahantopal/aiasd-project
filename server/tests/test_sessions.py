import uuid

from fastapi.testclient import TestClient

from server.course_login import auth_header_for_tests
from server.main import app

client = TestClient(app)


def someone(name: str) -> dict[str, str]:
    email = f"{name}-{uuid.uuid4().hex[:8]}@example.com"
    return auth_header_for_tests(client, email)


def test_TC_002_01_create_skill_session_with_audio():
    headers = someone("deniz")

    response = client.post(
        "/sessions",
        data={
            "name": "Soya Soslu Tavuk",
        },
        files={
            "media": (
                "example.mp3",
                b"fake audio content",
                "audio/mpeg",
            )
        },
        headers=headers,
    )

    assert response.status_code == 201

    data = response.json()

    assert "session_id" in data
    assert data["name"] == "Soya Soslu Tavuk"
    assert data["media_filename"] == "example.mp3"
    assert data["media_type"] == "audio/mpeg"


def test_TC_002_02_empty_skill_name_cannot_save():
    headers = someone("deniz")

    response = client.post(
        "/sessions",
        data={
            "name": "   ",
        },
        files={
            "media": (
                "example.mp3",
                b"fake audio content",
                "audio/mpeg",
            )
        },
        headers=headers,
    )

    assert response.status_code == 422
