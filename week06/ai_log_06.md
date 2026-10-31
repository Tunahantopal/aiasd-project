1. Seçenek (Tam A2/B1 — Kısa, Net ve Sade Cümleler)
Week 06 AI Log — Hostile Review
Feature Reviewed
I reviewed the main SkillMirror Week 6 flow:

REQ-002: Create a Skill session and attach audio/video.

REQ-003: Create a transcript for an uploaded recording.

REQ-004: Create and update an ordered checklist from the transcript.

The related routes are:

POST /sessions

POST /sessions/{session_id}/transcribe

POST /checklists

PATCH /checklists/{checklist_id}/items/{item_number}

Three Strongest Attacks
Attack 1
A Skill name with only whitespace might be accepted and create an invalid session.

I tested this with the test case for REQ-002.

The server rejected a whitespace-only Skill name with HTTP 422. Therefore, this attack failed against the current implementation.

The relevant test is test_TC_002_02_empty_skill_name_cannot_save.

Attack 2
A second logged-in user might guess a checklist ID and change another user's checklist item.

This is important because checklist IDs are simple numbers, so security should not rely only on guessing the ID.

The server checks the owner of the checklist before updating an item. When another logged-in user tries to change the checklist, the route returns HTTP 403.

The relevant test is test_TC_004_attacker_cannot_change_another_users_checklist.

This attack failed against the current implementation because the server checks ownership.

Attack 3
The transcription code may exist, but the endpoint might still return 404 if the router is not registered in the FastAPI app.

This was a real issue during development. The transcription endpoint returned 404 at first, even though server/transcription.py existed.

The reason was that the transcription router was not included in server/main.py.

I fixed it by importing the transcription module and adding:

app.include_router(transcription.router)

After this fix, TC-003-01 passed, and the transcription endpoint worked correctly.

Decision
The only issue I needed to fix was Attack 3.

The code was already written, but the FastAPI app did not show the route. Adding transcription.router to server/main.py solved the problem.

Attack 2 was not an issue in the current version. The server already checks ownership, blocks other logged-in users, and returns HTTP 403.

Attack 1 was also already protected by validation. A whitespace-only Skill name returns HTTP 422.

Comparison with the Group Attacker
Both the group attacker and the AI reviewer focused on security around checklist updates.

The group attacker tried to edit another user's checklist. The AI reviewer found the same risk: asking if another user could guess an ID and edit items.

Both got the same result: the server checks ownership, blocks the request, and returns HTTP 403.

However, the AI reviewer checked two extra things:

Validation for an empty Skill name.

Whether the transcription router was mounted in the FastAPI app.

The missing router issue was the most useful finding because it caused a real 404 error and required a code fix.

Evidence
ME:
Act as a hostile reviewer for my SkillMirror Week 6 backend.

These are the routes I implemented:

POST /sessions -> REQ-002: create a Skill session and attach audio/video.
POST /sessions/{session_id}/transcribe -> REQ-003: create a transcript from the uploaded recording.
POST /checklists -> REQ-004: create an ordered checklist from a transcript.
PATCH /checklists/{checklist_id}/items/{item_number} -> REQ-004: mark a checklist item as completed.

Authentication is required for these routes.

Give me the 3 strongest attacks or failure cases you would try against these routes. Focus on real authorization, validation, routing, or requirement failures, not cosmetic issues. Number them 1-3.
TERMINAL:

python -m pytest server\tests\test_sessions.py server\tests\test_transcription.py server\tests\test_checklist.py -vv
=========================== test session starts ===========================
platform win32 -- Python 3.12.10, pytest-9.1.1, pluggy-1.7.0 -- C:\Users\tunah\aiasd-project\.venv\Scripts\python.exe
cachedir: .pytest_cache
rootdir: C:\Users\tunah\aiasd-project
plugins: anyio-4.15.1
collected 5 items

server/tests/test_sessions.py::test_TC_002_01_create_skill_session_with_audio PASSED [ 20%]
server/tests/test_sessions.py::test_TC_002_02_empty_skill_name_cannot_save PASSED [ 40%]
server/tests/test_transcription.py::test_TC_003_01_transcribe_uploaded_recording PASSED [ 60%]
server/tests/test_checklist.py::test_TC_004_02_generate_ordered_checklist_from_transcript PASSED [ 80%]
server/tests/test_checklist.py::test_TC_004_attacker_cannot_change_another_users_checklist PASSED [100%]