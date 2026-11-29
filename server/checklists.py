import re

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel

from server.course_login import current_user
from server import db

router = APIRouter()

checklists: dict[int, dict] = {}


class ChecklistRequest(BaseModel):
    transcript: str


class ChecklistItemUpdate(BaseModel):
    completed: bool


def extract_steps(transcript: str) -> list[str]:
    parts = re.split(r"[.!?\n]+", transcript)

    return [part.strip(" -\t") for part in parts if part.strip(" -\t")]


@router.post("/checklists", status_code=201)
def create_checklist(
    body: ChecklistRequest,
    user: str = Depends(current_user),
) -> dict:
    """REQ-004: create an ordered reusable checklist from a transcript."""

    transcript = body.transcript.strip()

    if not transcript:
        raise HTTPException(
            status_code=422,
            detail="Transcript cannot be empty.",
        )

    steps = extract_steps(transcript)

    checklist_id = len(checklists) + 1

    items = [
        {
            "number": number,
            "text": step,
            "completed": False,
        }
        for number, step in enumerate(steps, start=1)
    ]

    if db.enabled():
        checklist_id = db.create_checklist(
            str(user), transcript, items
        )
        return {
            "checklist_id": checklist_id,
            "items": items,
        }

    checklists[checklist_id] = {
        "owner": user,
        "items": items,
    }

    return {
        "checklist_id": checklist_id,
        "items": items,
    }


@router.patch("/checklists/{checklist_id}/items/{item_number}")
def update_checklist_item(
    checklist_id: int,
    item_number: int,
    body: ChecklistItemUpdate,
    user: str = Depends(current_user),
) -> dict:
    """REQ-004: mark a checklist item as completed or not completed."""

    if db.enabled():
        return db.update_item(
            checklist_id, item_number,
            str(user), body.completed,
        )

    checklist = checklists.get(checklist_id)

    if checklist is None:
        raise HTTPException(
            status_code=404,
            detail="Checklist not found.",
        )

    if checklist["owner"] != user:
        raise HTTPException(
            status_code=403,
            detail="You cannot change another user's checklist.",
        )

    item = next(
        (item for item in checklist["items"] if item["number"] == item_number),
        None,
    )

    if item is None:
        raise HTTPException(
            status_code=404,
            detail="Checklist item not found.",
        )

    item["completed"] = body.completed

    return item
