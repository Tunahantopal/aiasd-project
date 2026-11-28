import os
import logging

import requests

from fastapi import HTTPException
from dotenv import load_dotenv
from pathlib import Path

from server import course_login

load_dotenv(Path(__file__).with_name(".env"))

logger = logging.getLogger(__name__)

original_deliver = course_login._deliver


def deliver_email(email: str, code: str) -> None:

    # Keep the course tests working.
    if os.environ.get("AIASD_CODE_FILE"):
        return original_deliver(email, code)

    api_key = os.environ.get("BREVO_API_KEY")
    sender = os.environ.get("BREVO_SENDER_EMAIL")

    if not api_key or not sender:
        raise HTTPException(
            status_code=503,
            detail="Email service is not configured."
        )

    payload = {
        "sender": {
            "name": "SkillMirror",
            "email": sender
        },
        "to": [
            {"email": email}
        ],
        "subject": "SkillMirror Login Code",
        "textContent": (
            f"Your login code is {code}. "
            "It is valid for 10 minutes."
        )
    }

    try:
        response = requests.post(
            "https://api.brevo.com/v3/smtp/email",
            headers={
                "api-key": api_key,
                "Content-Type": "application/json"
            },
            json=payload,
            timeout=15
        )

        response.raise_for_status()

    except requests.RequestException:
        logger.warning("Brevo email request failed.")

        raise HTTPException(
            status_code=503,
            detail="Email could not be sent."
        )


def configure_mail():
    course_login._deliver = deliver_email