# API contract — SkillMirror

| Method | Path | Request | Response | Errors | REQ |
|---|---|---|---|---|---|
| POST | /auth/code | {"email": "user@example.com"} | 200 {"sent": true} | 422 invalid e-mail · 429 code requested too soon | REQ-001 |
| POST | /auth/login | {"email": "user@example.com", "code": "1234"} | 200 {"token": "example-token"} | 401 wrong or expired code · 422 invalid request | REQ-001 |
| GET | /health | none | 200 {"status": "ok"} | 503 service unavailable | REQ-001 |
| GET | /auth/me | Authorization: Bearer <token> | 200 {"email": "user@example.com"} | 401 missing or invalid token | REQ-001 |
| POST | /checklists | {"transcript": "Cut the chicken. Add soy sauce. Cook until done."} | 201 {"checklist_id": 1, "items": [{"number": 1, "text": "Cut the chicken", "completed": false}]} | 401 not logged in · 422 transcript is empty | REQ-004 |
| PATCH | /checklists/{checklist_id}/items/{item_number} | {"completed": true} | 200 {"number": 1, "text": "Cut the chicken", "completed": true} | 401 not logged in · 403 not checklist owner · 404 checklist or item not found · 422 invalid request | REQ-004 |