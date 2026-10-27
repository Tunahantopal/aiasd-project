import uuid

from fastapi.testclient import TestClient

from server.course_login import auth_header_for_tests
from server.main import app

client = TestClient(app)


def someone(name: str) -> dict[str, str]:
    email = f"{name}-{uuid.uuid4().hex[:8]}@example.com"
    return auth_header_for_tests(client, email)


def test_TC_004_02_generate_ordered_checklist_from_transcript():
    headers = someone("deniz")

    response = client.post(
        "/checklists",
        json={
            "transcript": "Cut the chicken. Add soy sauce. Cook until done."
        },
        headers=headers,
    )

    assert response.status_code == 201

    data = response.json()

    assert "checklist_id" in data
    assert "items" in data
    assert len(data["items"]) >= 1

    first_item = data["items"][0]

    assert first_item["number"] == 1
    assert first_item["text"]
    assert first_item["completed"] is False


def test_TC_004_attacker_cannot_change_another_users_checklist():
    owner_headers = someone("owner")
    attacker_headers = someone("attacker")

    create_response = client.post(
        "/checklists",
        json={
            "transcript": "Cut the chicken. Add soy sauce."
        },
        headers=owner_headers,
    )

    assert create_response.status_code == 201

    checklist_id = create_response.json()["checklist_id"]

    attack_response = client.patch(
        f"/checklists/{checklist_id}/items/1",
        json={
            "completed": True
        },
        headers=attacker_headers,
    )

    assert attack_response.status_code == 403