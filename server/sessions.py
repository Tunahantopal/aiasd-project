from typing import Annotated

from fastapi import APIRouter, Depends, File, Form, HTTPException, UploadFile

from server.course_login import current_user
from server import db

router = APIRouter()

sessions: dict[int, dict] = {}

ALLOWED_MEDIA_TYPES = {
    "audio/mpeg",
    "audio/wav",
    "audio/x-wav",
    "video/mp4",
    "video/webm",
}


@router.post("/sessions", status_code=201)
async def create_session(
    name: Annotated[str, Form()],
    media: Annotated[UploadFile, File()],
    user: Annotated[str, Depends(current_user)],
) -> dict:
    """REQ-002: create a skill session and attach audio or video."""

    clean_name = name.strip()

    if not clean_name:
        raise HTTPException(
            status_code=422,
            detail="Skill name cannot be empty.",
        )

    if media.content_type not in ALLOWED_MEDIA_TYPES:
        raise HTTPException(
            status_code=422,
            detail="Only supported audio or video files can be uploaded.",
        )

    content = await media.read(50 * 1024 * 1024 + 1)

    if len(content) > 50 * 1024 * 1024:
        raise HTTPException(413, "File is too large.")

    if not content:
        raise HTTPException(
            status_code=422,
            detail="Uploaded media cannot be empty.",
        )

    if db.enabled():
        session_id = db.create_session(
            str(user), clean_name, media.filename,
            media.content_type, content,
        )
        return {
            "session_id": session_id,
            "name": clean_name,
            "media_filename": media.filename,
            "media_type": media.content_type,
        }

    session_id = len(sessions) + 1

    sessions[session_id] = {
        "owner": user,
        "name": clean_name,
        "media_filename": media.filename,
        "media_type": media.content_type,
        "media_bytes": content,
    }

    return {
        "session_id": session_id,
        "name": clean_name,
        "media_filename": media.filename,
        "media_type": media.content_type,
    }
