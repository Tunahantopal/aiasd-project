# SkillMirror Deployment Diagram

```mermaid
flowchart LR
    phone["Phone: SkillMirror<br/>Expo React Native"]
    server["Server: FastAPI<br/>Render"]
    db[("Database: PostgreSQL<br/>Supabase")]
    llm["LLM API: Google Gemini"]
    mail["Email Service: Brevo"]
    store["Google Play Store"]

    phone -->|HTTPS - REST API| server
    server -->|PostgreSQL over TLS| db
    server -->|HTTPS - REST API| llm
    server -->|HTTPS - REST API| mail
    store -.->|App installation| phone
```

## Deployment Nodes

| Node | What runs there |
|---|---|
| Phone | The SkillMirror mobile app runs on the user's phone. |
| Render | The FastAPI server handles login, recordings, checklists and chatbot requests. |
| Supabase | The PostgreSQL database stores sessions, recordings, transcripts, checklists and chatbot data. |
| Google Gemini | The Gemini API generates transcripts and chatbot answers. |
| Brevo | Brevo sends verification codes to users by email. |
| Google Play Store | Google Play delivers the Android app to users. |

## API Key Security

The LLM API key is stored in the Render server environment as LLM_API_KEY and is never included in the mobile app.