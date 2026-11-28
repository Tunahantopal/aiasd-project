from pathlib import Path

from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles

from server import chat, checklists, course_login
from server import sessions, transcription
from server.mail_service import configure_mail


configure_mail()

app = FastAPI(title="SkillMirror")

app.include_router(course_login.router)
app.include_router(checklists.router)
app.include_router(sessions.router)
app.include_router(transcription.router)
app.include_router(chat.router)


@app.get("/health")
def health() -> dict:
    return {"status": "ok"}


WEB = Path(__file__).resolve().parent.parent / "web"

if WEB.is_dir():
    app.mount(
        "/web",
        StaticFiles(directory=WEB, html=True),
        name="web",
    )