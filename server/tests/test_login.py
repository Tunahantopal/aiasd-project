from datetime import timedelta

import freezegun
from fastapi.testclient import TestClient

from server.course_login import reset_for_tests
from server.main import app

freezegun.configure(
    default_ignore_list=[
        m
        for m in freezegun.config.DEFAULT_IGNORE_LIST
        if m not in ("threading", "queue")
    ]
)

client = TestClient(app)


def test_TC_001_01_correct_code_logs_in(monkeypatch, tmp_path):
    reset_for_tests()

    code_file = tmp_path / "code.txt"
    monkeypatch.setenv("AIASD_CODE_FILE", str(code_file))

    email = "user1@example.com"

    send_response = client.post(
        "/auth/code",
        json={"email": email},
    )

    assert send_response.status_code == 200

    code = code_file.read_text().strip()

    login_response = client.post(
        "/auth/login",
        json={
            "email": email,
            "code": code,
        },
    )

    assert login_response.status_code == 200
    assert "token" in login_response.json()


def test_TC_001_02_wrong_code_is_refused(monkeypatch, tmp_path):
    reset_for_tests()

    code_file = tmp_path / "code.txt"
    monkeypatch.setenv("AIASD_CODE_FILE", str(code_file))

    email = "user2@example.com"

    send_response = client.post(
        "/auth/code",
        json={"email": email},
    )

    assert send_response.status_code == 200

    response = client.post(
        "/auth/login",
        json={
            "email": email,
            "code": "0000",
        },
    )

    assert response.status_code == 401


def test_TC_001_03_expired_code_is_refused(monkeypatch, tmp_path):
    reset_for_tests()

    code_file = tmp_path / "code.txt"
    monkeypatch.setenv("AIASD_CODE_FILE", str(code_file))

    email = "user3@example.com"

    with freezegun.freeze_time("2026-10-27 10:00:00") as frozen_time:
        send_response = client.post(
            "/auth/code",
            json={"email": email},
        )

        assert send_response.status_code == 200

        code = code_file.read_text().strip()

        frozen_time.tick(delta=timedelta(minutes=11))

        response = client.post(
            "/auth/login",
            json={
                "email": email,
                "code": code,
            },
        )

        assert response.status_code == 401