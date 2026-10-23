# Design — the title from PROPOSAL.md §1

## Components

| Component | What it does | REQ |
|---|---|---|
| Server: login | Sends a 4-digit code to an e-mail address, verifies the code and gives the user an authentication token | REQ-001 |
| Server: sessions | Creates a skill session and accepts the user's audio or video recording | REQ-002 |
| Server: transcription | Converts the spoken audio of an uploaded recording into text | REQ-003 |
| Server: checklist | Extracts ordered steps from a transcript and creates a reusable checklist | REQ-004 |
| Database | Stores users, skill sessions, transcripts and saved checklists | REQ-002, REQ-004, REQ-005 |
| Web client | Shows saved SkillMirror analyses and checklists in the browser | REQ-005 |
| Mobile client | Provides the phone interface for creating sessions and using checklists | REQ-006 |

## Architecture

<!-- By Saturday: your components, and an arrow for every "talks to". GitHub draws it.
     The two lines that begin with %% are an example: delete them and write your own. -->

```mermaid
flowchart LR
    mobile[Mobile client] --> login[Server: login]
    web[Web client] --> login

    mobile --> sessions[Server: sessions]
    sessions --> transcription[Server: transcription]
    transcription --> checklist[Server: checklist]

    login --> db[Database]
    sessions --> db
    checklist --> db

    web --> db
```