from typing import Annotated

from fastapi import APIRouter, Depends, File, Form, HTTPException, UploadFile

from server.course_login import current_user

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

    content = await media.read()

    if not content:
        raise HTTPException(
            status_code=422,
            detail="Uploaded media cannot be empty.",
        )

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
