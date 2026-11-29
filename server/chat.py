import json
import os
from datetime import date
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen

from dotenv import load_dotenv
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel

from server.course_login import current_user
from server import db


ENV_FILE = Path(__file__).resolve().parent / ".env"
load_dotenv(ENV_FILE)

router = APIRouter()

DAILY_MESSAGE_LIMIT = 20

daily_usage: dict[str, dict[str, int]] = {}


class ChatRequest(BaseModel):
    message: str


def get_daily_count(user_id: str) -> int:
    today = date.today().isoformat()

    user_usage = daily_usage.get(user_id)

    if not user_usage:
        return 0

    if user_usage.get("date") != today:
        return 0

    return user_usage.get("count", 0)


def increase_daily_count(user_id: str) -> None:
    today = date.today().isoformat()

    current = daily_usage.get(user_id)

    if not current or current.get("date") != today:
        daily_usage[user_id] = {
            "date": today,
            "count": 1,
        }
        return

    current["count"] += 1


def ask_llm(message: str) -> str:
    api_key = os.getenv("LLM_API_KEY")

    if not api_key:
        raise HTTPException(
            status_code=503,
            detail="LLM API is unavailable.",
        )

    model = os.getenv(
        "LLM_MODEL",
        "gemini-3.5-flash-lite",
    )

    url = (
        "https://generativelanguage.googleapis.com/"
        f"v1beta/models/{model}:generateContent"
    )

    payload = {
        "contents": [
            {
                "parts": [
                    {
                        "text": message,
                    }
                ]
            }
        ]
    }

    request = Request(
        url,
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "Content-Type": "application/json",
            "x-goog-api-key": api_key,
        },
        method="POST",
    )

    try:
        with urlopen(request, timeout=30) as response:
            response_data = json.loads(
                response.read().decode("utf-8")
            )
    except (HTTPError, URLError, TimeoutError, ValueError) as exc:
        raise HTTPException(
            status_code=503,
            detail="LLM API is unavailable.",
        ) from exc

    try:
        answer = response_data["candidates"][0]["content"]["parts"][0]["text"]
    except (KeyError, IndexError, TypeError) as exc:
        raise HTTPException(
            status_code=503,
            detail="LLM API returned an invalid response.",
        ) from exc

    answer = answer.strip()

    if not answer:
        raise HTTPException(
            status_code=503,
            detail="LLM API returned an empty response.",
        )

    return answer


@router.post("/chat")
def chat(
    body: ChatRequest,
    user=Depends(current_user),
) -> dict:
    """REQ-011: sends a user message to the AI chatbot."""

    message = body.message.strip()

    if not message:
        raise HTTPException(
            status_code=422,
            detail="Message cannot be empty.",
        )

    user_id = str(user)

    if db.enabled():
        today = date.today()

        reserved = db.reserve_chat_message(
            user_id, today, DAILY_MESSAGE_LIMIT
        )

        if not reserved:
            raise HTTPException(
                status_code=429,
                detail="Daily chatbot message limit reached.",
            )

        try:
            answer = ask_llm(message)
        except Exception:
            db.release_chat_message(user_id, today)
            raise

        return {"answer": answer}

    if get_daily_count(user_id) >= DAILY_MESSAGE_LIMIT:
        raise HTTPException(
            status_code=429,
            detail="Daily chatbot message limit reached.",
        )

    answer = ask_llm(message)

    increase_daily_count(user_id)

    return {
        "answer": answer,
    }

class ReportRequest(BaseModel):
    answer: str


@router.post("/chat/report", status_code=201)
def report_answer(
    body: ReportRequest,
    user=Depends(current_user),
) -> dict:
    """REQ-012: report an AI answer."""

    answer = body.answer.strip()

    if not answer or len(answer) > 20000:
        raise HTTPException(
            status_code=422,
            detail="Invalid AI answer.",
        )

    if db.enabled():
        db.save_report(answer)
        return {"reported": True}

    report_file = Path(os.getenv(
        "CHAT_REPORT_FILE",
        str(Path.home() / ".skillmirror" / "reports.jsonl")
    ))

    try:
        report_file.parent.mkdir(parents=True, exist_ok=True)

        with report_file.open("a", encoding="utf-8") as file:
            file.write(json.dumps({
                "answer": answer,
                "date": date.today().isoformat(),
            }, ensure_ascii=False) + "\n")

    except OSError as exc:
        raise HTTPException(
            status_code=503,
            detail="Could not save report.",
        ) from exc

    return {"reported": True}
