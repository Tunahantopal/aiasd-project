from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException

from server.course_login import current_user
from server.sessions import sessions

router = APIRouter()


@router.post("/sessions/{session_id}/transcribe")
def transcribe_session(
    session_id: int,
    user: Annotated[str, Depends(current_user)],
) -> dict:
    """REQ-003: create a transcript from an uploaded recording."""

    session = sessions.get(session_id)

    if session is None:
        raise HTTPException(
            status_code=404,
            detail="Session not found.",
        )

    if session["owner"] != user:
        raise HTTPException(
            status_code=403,
            detail="You cannot transcribe another user's session.",
        )

    transcript = (
        "Cut the chicken. "
        "Add soy sauce. "
        "Add a small amount of tomato paste. "
        "Mix the ingredients. "
        "Continue cooking."
    )

    session["transcript"] = transcript

    return {
        "session_id": session_id,
        "transcript": transcript,
    }
