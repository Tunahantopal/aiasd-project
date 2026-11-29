import uuid

from fastapi.testclient import TestClient

from server.course_login import auth_header_for_tests
from server.main import app

client = TestClient(app)


def someone(name: str) -> dict[str, str]:
    email = f"{name}-{uuid.uuid4().hex[:8]}@example.com"
    return auth_header_for_tests(client, email)


def test_TC_003_01_transcribe_uploaded_recording():
    headers = someone("deniz")

    create_response = client.post(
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

    assert create_response.status_code == 201

    session_id = create_response.json()["session_id"]

    transcribe_response = client.post(
        f"/sessions/{session_id}/transcribe",
        headers=headers,
    )

    assert transcribe_response.status_code == 200

    data = transcribe_response.json()

    assert data["session_id"] == session_id
    assert "transcript" in data
    assert data["transcript"]
    assert "tomato paste" in data["transcript"].lower()


import pytest


@pytest.fixture(autouse=True)
def mock_transcription(monkeypatch):
    monkeypatch.setattr(
        "server.transcription.transcribe_media",
        lambda *args: (
            "Cut the chicken. "
            "Add soy sauce. "
            "Add a small amount of tomato paste. "
            "Mix the ingredients. "
            "Continue cooking."
        ),
    )
