import os
import time

import requests
from fastapi import HTTPException


BASE_URL = "https://generativelanguage.googleapis.com"


def transcribe_media(content, mime_type):
    api_key = os.getenv("LLM_API_KEY")
    model = os.getenv("LLM_MODEL", "gemini-3.5-flash-lite")

    if not api_key:
        raise HTTPException(503, "AI service is unavailable.")

    if mime_type == "audio/x-wav":
        mime_type = "audio/wav"

    headers = {"x-goog-api-key": api_key}
    file_name = None

    try:
        response = requests.post(
            f"{BASE_URL}/upload/v1beta/files",
            headers={
                **headers,
                "X-Goog-Upload-Protocol": "resumable",
                "X-Goog-Upload-Command": "start",
                "X-Goog-Upload-Header-Content-Length": str(len(content)),
                "X-Goog-Upload-Header-Content-Type": mime_type,
            },
            json={"file": {"display_name": "SkillMirror recording"}},
            timeout=30,
        )
        response.raise_for_status()

        upload_url = response.headers["X-Goog-Upload-URL"]

        response = requests.post(
            upload_url,
            headers={
                "X-Goog-Upload-Offset": "0",
                "X-Goog-Upload-Command": "upload, finalize",
                "Content-Type": mime_type,
            },
            data=content,
            timeout=90,
        )
        response.raise_for_status()

        media = response.json()["file"]
        file_name = media["name"]

        for _ in range(30):
            state = media.get("state")

            if state == "ACTIVE":
                break

            if state == "FAILED":
                raise ValueError("Media processing failed")

            time.sleep(2)

            response = requests.get(
                f"{BASE_URL}/v1beta/{file_name}",
                headers=headers,
                timeout=15,
            )
            response.raise_for_status()
            media = response.json()
        else:
            raise ValueError("Media processing timeout")

        response = requests.post(
            f"{BASE_URL}/v1beta/models/{model}:generateContent",
            headers=headers,
            json={
                "contents": [{
                    "parts": [
                        {
                            "file_data": {
                                "mime_type": mime_type,
                                "file_uri": media["uri"],
                            }
                        },
                        {
                            "text": (
                                "Transcribe only the spoken words. "
                                "Keep the original language. "
                                "Do not summarize or invent words. "
                                "If speech is unclear, mark it as unclear. "
                                "Ignore visual content."
                            )
                        },
                    ]
                }]
            },
            timeout=120,
        )
        response.raise_for_status()

        parts = response.json()["candidates"][0]["content"]["parts"]

        transcript = "\n".join(
            part["text"]
            for part in parts
            if "text" in part and not part.get("thought")
        ).strip()

        if not transcript:
            raise ValueError("Empty transcript")

        return transcript

    except (requests.RequestException, KeyError, ValueError, IndexError) as exc:
        raise HTTPException(
            503, "Could not transcribe recording."
        ) from exc

    finally:
        if file_name:
            try:
                requests.delete(
                    f"{BASE_URL}/v1beta/{file_name}",
                    headers=headers,
                    timeout=15,
                )
            except requests.RequestException:
                pass