| Method | Path | Request | Response | Errors | REQ |
|---|---|---|---|---|---|
| GET | /health | none | 200 {"status": "ok"} | none | - |
| POST | /auth/code | {"email": "user@example.com"} | 200 {"sent": true} | 422 invalid email ? 429 code requested too soon | REQ-001 |
| POST | /auth/login | {"email": "user@example.com", "code": "1234"} | 200 {"token": "..."} | 401 wrong, expired or locked code | REQ-001 |
| GET | /auth/me | Authorization: Bearer <token> | 200 {"email": "user@example.com"} | 401 missing or invalid token | REQ-001 |
| POST | /sessions | multipart/form-data: name + media | 201 {"session_id": 1, "name": "Soya Soslu Tavuk", "media_filename": "example.mp3", "media_type": "audio/mpeg"} | 401 not logged in ? 422 empty name, empty file or unsupported media | REQ-002 |
| POST | /sessions/{session_id}/transcribe | Authorization: Bearer <token> | 200 {"session_id": 1, "transcript": "Cut the chicken..."} | 401 not logged in ? 403 not session owner ? 404 session not found | REQ-003 |
| POST | /checklists | {"transcript": "Cut the chicken. Add soy sauce. Cook until done."} | 201 {"checklist_id": 1, "items": [{"number": 1, "text": "Cut the chicken", "completed": false}]} | 401 not logged in ? 422 transcript is empty | REQ-004 |
| PATCH | /checklists/{checklist_id}/items/{item_number} | {"completed": true} | 200 {"number": 1, "text": "Cut the chicken", "completed": true} | 401 not logged in ? 403 not checklist owner ? 404 checklist or item not found ? 422 invalid request | REQ-004 |
| POST | /chat | Authorization: Bearer <token> + {"message": "How can I improve this skill?"} | 200 {"answer": "AI response text"} | 401 missing or invalid token ? 429 daily message limit reached ? 503 LLM API unavailable | REQ-011 |
| POST | /chat/report | Authorization: Bearer token + {"answer": "AI answer"} | 201 {"reported": true} | 401 not logged in; 422 invalid answer; 503 storage error | REQ-012 |
