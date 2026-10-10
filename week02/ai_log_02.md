# Week 2 — AI log

**What I used AI for**

I used ChatGPT and Gemini to review the requirements for SkillMirror. I gave the assistants the same Problem and Solution sections and asked for exactly eight requirements: five functional and three non-functional, each with a priority and a testable acceptance criterion. I compared the suggestions with the actual scope of SkillMirror before deciding which requirements belonged in the project.

**What it got right**

Gemini correctly identified the main SkillMirror workflow. FR-01 covers recording or uploading media, FR-02 covers speech-to-text, FR-03 extracts ordered process steps, and FR-04 turns those steps into a reusable checklist. These suggestions match the core flow of the project.

It also proposed measurable acceptance criteria instead of vague statements. For example, NFR-01 specifies a processing-time limit and NFR-02 specifies screen widths that can be tested.

**What it got wrong, or what I had to correct**

I had to correct FR-05 because its acceptance criterion assumes that a checklist can be created and saved from the desktop/web client:

"A checklist saved from a desktop browser can be viewed, opened, and checked off on a mobile browser or mobile app..."

That expands the web client beyond the scope I selected for SkillMirror. The main recording, transcription and checklist-generation workflow belongs to the mobile application. The web client only needs to allow the user to open and view previously saved analyses.

Gemini also did not include the required e-mail OTP login requirement, so I kept REQ-001 from the project requirements instead of replacing my requirement set with the AI-generated list.

**Evidence — the actual exchange**

```text
Prompt:

I am working on a software project called SkillMirror.

Here are the Problem and Solution sections of my proposal:

§3 Problem

People often learn practical processes from spoken explanations, audio recordings, or videos, but later forget individual steps. Replaying a long recording to find one missing step is slow and inconvenient. The problem is especially common when someone explains a process verbally and the learner needs to repeat it later.

§4 Solution

SkillMirror allows the user to record or upload audio or video of a practical process. The system converts the spoken content into text, extracts the ordered steps, and creates a reusable checklist that can be saved and opened later on mobile and web.

The first version will not perform real-time motion analysis, professional competency scoring, or automatic right/wrong technique assessment. For video inputs, the first version will process the spoken audio rather than analyze video frames or physical movement.

Based only on the Problem and Solution sections above, propose exactly 8 software requirements for SkillMirror:

- 5 functional requirements
- 3 non-functional requirements
- Give each requirement a priority: must, should, or could
- Give each requirement a concrete, testable acceptance criterion
- Keep the scope realistic for an MVP that must be completed by Week 11

Format each requirement as:

ID:
Description:
Functional: true/false
Priority:
Acceptance criterion:

Gemini:

ID: FR-01 Description: The system shall allow users to upload or directly record audio and video files containing spoken process explanations. Functional: true Priority: must Acceptance criterion: A user can upload standard audio/video files (e.g., MP3, WAV, MP4) or capture audio/video directly in the client, resulting in a successful upload confirmation message.

ID: FR-02 Description: The system shall transcribe the spoken audio from uploaded or recorded media into text. Functional: true Priority: must Acceptance criterion: Given a 3-minute clear English audio recording of a procedural explanation, the system generates a complete text transcript with a Word Error Rate (WER) of less than 15%.

ID: FR-03 Description: The system shall parse the transcribed text to identify and extract an ordered sequence of discrete procedural steps. Functional: true Priority: must Acceptance criterion: When provided with a transcript describing a 5-step process in chronological order, the system outputs an ordered list containing all 5 distinct steps in the correct sequence.

ID: FR-04 Description: The system shall format the extracted steps into an interactive checklist that users can save to their profile. Functional: true Priority: must Acceptance criterion: The user can view the extracted steps as checklist items with checkboxes, toggle each step's completion state, and persist the checklist to their account with a success status.

ID: FR-05 Description: The system shall allow users to retrieve and open previously saved checklists across both mobile and web clients. Functional: true Priority: should Acceptance criterion: A checklist saved from a desktop browser can be viewed, opened, and checked off on a mobile browser or mobile app using the same account credentials.

ID: NFR-01 Description: Media processing, transcription, and checklist generation shall complete within an acceptable turnaround time for short-to-medium clips. Functional: false Priority: must Acceptance criterion: For an uploaded audio or video recording under 5 minutes in duration, the system delivers the final checklist within 90 seconds under standard broadband network conditions.

ID: NFR-02 Description: The user interface shall be fully responsive across standard mobile and desktop viewports. Functional: false Priority: must Acceptance criterion: The web interface renders without horizontal scrolling or overlapping UI elements on screen widths ranging from 375px (mobile) to 1920px (desktop).

ID: NFR-03 Description: The system shall securely store user recordings, transcripts, and generated checklists, restricting access strictly to the owner. Functional: false Priority: should Acceptance criterion: Unauthenticated API requests or requests from an unauthorized user ID to fetch a checklist or recording return an HTTP 401 or 403 Forbidden response.
```

**How I noticed**

I compared Gemini's suggestions with the product scope and my existing requirements. The main AI-generated workflow matched the project, but FR-05 gave the web client more responsibility than I intended. I also noticed that the generated list did not contain the required e-mail OTP login. I therefore used the AI suggestions as review material rather than replacing my requirements automatically.

**What I learned this week**

AI can generate useful and measurable software requirements, but a technically reasonable requirement can still be wrong for the selected product scope. I need to check every generated requirement against the architecture, the MVP boundary and the course constraints before accepting it.