from fastapi import FastAPI

from server import checklists, course_login

app = FastAPI(title="SkillMirror")

app.include_router(course_login.router)
app.include_router(checklists.router)


@app.get("/health")
def health() -> dict:
    return {"status": "ok"}