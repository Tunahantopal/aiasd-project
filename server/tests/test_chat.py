import io
import json
import uuid
from urllib.error import URLError

import pytest
from fastapi.testclient import TestClient

from server import chat
from server.main import app
from server.course_login import auth_header_for_tests

client = TestClient(app)


@pytest.fixture(autouse=True)
def reset_chat(monkeypatch):
    chat.daily_usage.clear()
    monkeypatch.setenv("LLM_API_KEY", "test-key")
    yield
    chat.daily_usage.clear()


def headers():
    email = f"chat-{uuid.uuid4().hex[:8]}@example.com"
    return auth_header_for_tests(client, email)


def fake_llm(*args, **kwargs):
    data = {
        "candidates": [
            {
                "content": {
                    "parts": [
                        {"text": "Test AI answer."}
                    ]
                }
            }
        ]
    }
    return io.BytesIO(json.dumps(data).encode("utf-8"))


def test_TC_011_02_answer(monkeypatch):
    monkeypatch.setattr(chat, "urlopen", fake_llm)

    response = client.post(
        "/chat",
        json={"message": "Hello"},
        headers=headers(),
    )

    assert response.status_code == 200
    assert response.json()["answer"].strip()


def test_TC_011_03_no_token():
    response = client.post(
        "/chat",
        json={"message": "Hello"},
    )

    assert response.status_code == 401


def test_TC_011_04_daily_limit(monkeypatch):
    monkeypatch.setattr(chat, "urlopen", fake_llm)
    auth = headers()

    for _ in range(20):
        response = client.post(
            "/chat",
            json={"message": "Hello"},
            headers=auth,
        )
        assert response.status_code == 200

    response = client.post(
        "/chat",
        json={"message": "Hello"},
        headers=auth,
    )

    assert response.status_code == 429


def test_TC_011_05_api_failure(monkeypatch):
    def fail(*args, **kwargs):
        raise URLError("API error")

    monkeypatch.setattr(chat, "urlopen", fail)

    response = client.post(
        "/chat",
        json={"message": "Hello"},
        headers=headers(),
    )

    assert response.status_code == 503

def test_TC_012_01_report_answer(monkeypatch, tmp_path):
    report_file = tmp_path / "reports.jsonl"
    monkeypatch.setenv("CHAT_REPORT_FILE", str(report_file))

    response = client.post(
        "/chat/report",
        json={"answer": "Test AI answer."},
        headers=headers(),
    )

    assert response.status_code == 201
    assert response.json()["reported"] is True

    report = json.loads(
        report_file.read_text(encoding="utf-8").strip()
    )

    assert report["answer"] == "Test AI answer."
