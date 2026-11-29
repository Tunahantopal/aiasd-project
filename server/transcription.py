from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException

from server import db
from server.course_login import current_user
from server.sessions import sessions
from server.speech_service import transcribe_media

router = APIRouter()


@router.post("/sessions/{session_id}/transcribe")
def transcribe_session(
    session_id: int,
    user: Annotated[str, Depends(current_user)],
) -> dict:
    """REQ-003: create a transcript from an uploaded recording."""

    session = (
        db.get_session(session_id)
        if db.enabled()
        else sessions.get(session_id)
    )

    if session is None:
        raise HTTPException(404, "Session not found.")

    if session["owner"] != user:
        raise HTTPException(
            403,
            "You cannot transcribe another user's session.",
        )

    transcript = transcribe_media(
        session["media_bytes"],
        session["media_type"],
    )

    if db.enabled():
        db.save_transcript(session_id, str(user), transcript)
    else:
        session["transcript"] = transcript

    return {
        "session_id": session_id,
        "transcript": transcript,
    }