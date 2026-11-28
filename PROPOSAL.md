# Project Proposal

**AI-Assisted Software Development · Atlas University · Fall 2026–2027**

| | |
|---|---|
| **Student** | 220504029 · Hilmi Tunahan · TOPAL |
| **Section** | en |
| **Project** | SkillMirror |

<!--
WHAT A PROPOSAL IS FOR
A proposal convinces a busy reader — an instructor, an investor, a manager — in five
minutes that you know what you are building, for whom, and why it can be finished. It is
also a promise to yourself: every week from now on the checker reads it, and in December
you defend the product against it. Write it so that a classmate who has never heard of
your idea could explain it to someone else after one reading.

HOW TO WRITE IT
- Order: write §3 Problem first, then §4 Solution, then §5–§7. Write §2 Summary and
  §1 Title LAST — you can only summarise what you have already written.
- Plain and specific. Short sentences. Names, numbers, times, places. No marketing words:
  "innovative", "seamless", "revolutionary", "user-friendly" say nothing.
- One product. If you catch yourself writing "and also…", you have two projects; keep one.
- Small enough to finish. You have ten weeks, alone, for a mobile app, a web client and a
  server on a public store. A product with three features that ship beats one with ten that
  do not. You can always add in Week 10; you can never subtract in Week 11.
- AI may help you draft. Then read every sentence and ask: is this true about MY product?
  Assistants love to add features you never asked for; delete them.

HOW TO READ THE COMMENTS BELOW
Each section has WHY (what the section is for), WHAT (what to write), CHECK YOURSELF
(questions to ask before you move on), and a WEAK and a STRONG example. All examples
describe one invented project, "StudyRoom" (booking a study room in the university
library), so you can see how the sections connect. It is not your project and not text to
copy — write about yours. Comments are invisible on GitHub and the checker does not count
them, so you may leave them in place.

RULES
- Keep every heading exactly as written; the checker finds sections by heading.
- Each heading carries an approximate character limit in parentheses. It counts the text
  under the heading, spaces included, not the heading and not the comments. Under the limit
  is fine; 20% over is tolerated; more than that fails the check. For scale: this paragraph
  of RULES is about 450 characters.
- Whole document: at most 6,000 characters. Diagram code does not count.
- DIAGRAMS: every diagram in this course is written in Mermaid, inside a mermaid fenced
  block, in the markdown file itself. No images, no links to external tools. GitHub renders
  Mermaid on the page and the checker parses it; a diagram that does not parse is shown as
  raw text on GitHub and fails the check. The block must appear directly under the heading
  that asks for it.
-->

---

## Part A — What you will build (Week 2)

### 1. Title (about 80 characters)
<!--

-->

SkillMirror — Yapay Zekâ Destekli Beceri Analiz Asistanı

### 2. One-paragraph summary (about 400 characters)
<!--

-->

SkillMirror, kullanıcıların yaptıkları bir işi kısa video veya ses kaydıyla kaydedip süreci düzenli adımlara dönüştürmelerini sağlayan yapay zekâ destekli bir uygulamadır. Sistem konuşmayı metne çevirir, işlem adımlarını çıkarır ve tekrar kullanılabilecek bir checklist oluşturur. Kullanıcı analizlerini mobil uygulama ve web istemcisi üzerinden görüntüleyebilir.

### 3. Problem (about 600 characters)
<!--

-->

Bir kişi yeni bir beceri öğrenirken yaptığı işlemleri video veya ses kaydıyla saklayabilir; ancak daha sonra uzun kayıtları yeniden incelemek zaman alır ve önemli adımlar kolayca unutulabilir. Mevcut kayıtlar yapılan işi düzenli, tekrar kullanılabilir adımlara dönüştürmediği için kullanıcı aynı süreci tekrar ederken nerede kaldığını veya hangi adımları uyguladığını kolayca göremez.
### 4. Solution (about 600 characters)
<!--

-->
SkillMirror, kullanıcının yaptığı işi kısa video veya ses kaydıyla alır, konuşmayı metne çevirir ve yapay zekâ kullanarak işlemi sıralı adımlara ve checklist'e dönüştürür. Sonuçlar kullanıcının hesabına kaydedilir ve mobil uygulama ile web istemcisinden görüntülenebilir. İlk sürüm gerçek zamanlı hareket analizi, otomatik uzmanlık puanı veya profesyonel yeterlilik sertifikası üretmez.

### 5. How it works (about 600 characters + one diagram)

```mermaid
flowchart LR
  U[User] -->|records, uploads, views results| SYS

  subgraph SYS[SkillMirror]
    M[Mobile app] --> API[FastAPI server]
    W[Web client] --> API
  end

  M -->|e-mail OTP login| AUTH[Supabase Auth]
  W -->|e-mail OTP login| AUTH
  AUTH -->|login code| U

  API -->|users, sessions, media| DB[Supabase PostgreSQL + Storage]

  API -->|audio/video| STT[Speech-to-text service]
  STT -->|transcript| API

  API -->|transcript| LLM[LLM service]
  LLM -->|steps and checklist| API

  M -.->|installed from| STORE[Google Play]
```

Mobil uygulama (mobile app), kullanıcının e-posta OTP ile giriş yapmasını, beceri oturumu oluşturmasını ve ses/video yüklemesini sağlar. Web istemcisi geçmiş oturumları, transcriptleri ve checklistleri gösterir. FastAPI server oturum, medya ve AI akışını yönetir. Veriler Supabase PostgreSQL ve Storage'da tutulur. Supabase Auth OTP gönderir. Server, speech-to-text servisine ve LLM'e istek göndererek kaydı metne ve sıralı adımlara dönüştürür.

### 6. Technologies (about 300 characters)

Mobile: Flutter (Android first). Web: Next.js. Server: FastAPI (Python 3.12). Database/Auth/Storage: Supabase (PostgreSQL, e-mail OTP, Storage). Hosting: Render + Vercel. Store: Google Play. AI: speech-to-text service + hosted LLM API for transcript-to-steps.

### 7. Success criteria (about 400 characters)
<!--
WHY: in Week 12 someone will ask "did it work?". These are the answers you agree to now.
WHAT: three to five statements that could be checked with a stopwatch, a count or a yes/no.
Each one names a USER, an ACTION and a NUMBER. Cover the main feature, the web side, and
real use by other people.
CHECK YOURSELF: could a classmate test each one without asking you what you meant? Is
each one something your product could actually fail?
WEAK:   "The app will be fast, reliable and easy to use. Users will like it."
STRONG: "1. A new student installs the app from the store and books a room in under two
            minutes, without help.
         2. A booking made on the phone appears on the librarian's web page within five
            seconds.
         3. During the beta week five classmates each book and check in at least once; no
            booking is lost or doubled.
         4. An unclaimed booking is released within one minute of the fifteen-minute limit."
-->
1. A new user can log in with e-mail OTP and create a first skill session on mobile within 3 minutes.
2. An audio recording up to 2 minutes produces a transcript and checklist within 30 seconds after upload.
3. An analysis saved on mobile appears in the user's web history within 5 seconds.
4. Five beta users each create at least two sessions, and all 10 saved sessions can be opened again.
---

## Part B — Why it is worth building (Week 3)

<!--
Part B is next week's work, together with the design. Read it now so you know where you
are going; write it in Week 3. The same StudyRoom examples continue.
-->

### 8. Market and target users (about 500 characters)
<!--
WHY: a product needs people who will actually use it. Knowing how many, and who, shapes
every decision after this.
WHAT: who exactly would use it; how many of them there are and how many you can reach; how
you found out — a number you counted, a question you asked twenty classmates, a source you
can name. Numbers with sources beat adjectives.
WEAK:   "Millions of students worldwide need this app."
STRONG: "About 3,000 students use the Atlas library each term (front desk, Oct 2026). I asked
         25 classmates: 19 had walked to the study rooms and found none free at least once
         this term; 21 said they would book on their phone. First users: this faculty's
         second- and third-year students, reachable through the class groups."
-->

The first test users are Efe Utku Dandin, Arda Uzan, Polat Alper Baş, Erdem Akın and Kiya Mohtari, five classmates I can reach directly in Week 9. The initial target is university students and young adults who learn practical processes from spoken explanations and later forget steps. Istanbul Atlas University reports 9,820 current students, giving the project a reachable local environment beyond the first five testers.
Current validation is limited to five reachable testers, so the first goal is not to claim broad demand but to validate the core problem. Before Week 9, I will ask at least 20 university students whether they forget steps from spoken explanations, whether they currently record/replay such processes, and whether they would use an automatic checklist.

### 9. Competitors (about 500 characters)
<!--
WHY: every problem is already solved somehow — badly, by hand, or by someone else. Knowing
how tells you what your product must do better.
WHAT: three existing products or workarounds that solve the same problem today. A paper
list, a spreadsheet or a WhatsApp group count. One or two lines each: name, what it does,
what it costs, what is wrong with it for your users.
WEAK:   "There are no competitors because this idea is new."
STRONG: "1. The paper list at the front desk — free, but only visible inside the library and
            full of no-shows.
         2. LibCal (Springshare) — room booking used by many university libraries; paid,
            the library would have to buy and run it.
         3. A class WhatsApp group where students say which room they are in — free,
            informal, nobody can reserve anything."
-->

1. Otter.ai — transcribes recordings and provides AI meeting workflows. Its Basic plan is free; Pro is $16.99/month. It is strong for meetings, but not designed specifically to turn practical processes into reusable skill checklists.
2. Notion AI Meeting Notes — transcribes meetings and creates summaries inside Notion; Business costs $20/user/month.
3. Voice Recorder + Notes — free and familiar, but users must replay the recording and extract every step manually.

### 10. Comparison and your advantage (about 500 characters)
<!--
WHY: this is the argument for switching. Without it, the reader asks "why not just use X?"
WHAT: a short table or list — your product against the three competitors on the three or
four criteria that matter to the USER (not to you): cost, can I see it from home, can I
reserve, what happens with no-shows. Then one sentence: why someone would switch to yours.
WEAK:   "Our app is better than all competitors in every way."
STRONG: a table with rows Paper list / LibCal / WhatsApp / StudyRoom and columns
         "see from home", "reserve", "frees no-shows", "cost to the library" — then:
         "StudyRoom is the only option that frees unused rooms automatically, and it costs
         the library nothing to run."
--> 

| Option | Speech capture | Automatic process checklist | Reusable result |
|---|---|---|---|
| Otter.ai | Yes | Partial | Yes |
| Notion AI Meeting Notes | Yes | Partial | Yes |
| Voice Recorder + Notes | Yes | No, manual | Manual |
| SkillMirror | Yes | Yes | Yes |

SkillMirror focuses specifically on turning spoken practical processes into ordered, reusable checklists. Instead of mainly producing meeting transcripts or notes, it is designed around remembering and repeating the steps of a task.

### 11. Commercial potential (about 400 characters)
<!--
WHY: someone has to pay for the server — or decide it is worth running for free.
WHAT: how it would earn money or otherwise pay for itself: subscription, one-off price,
free with a paid tier, an internal tool that saves cost, sponsorship. A rough price and
why. A student project may be honest here: "no commercial intent; the value is X" is an
acceptable answer if you argue it.
WEAK:   "We will make money from ads."
STRONG: "Free for students. Offered to other university libraries at about 50 € a month
         per library, less than a paid booking system and with no set-up; hosting costs
         about 7 € a month. Honest limit: a library may prefer a product with support."
--> 

SkillMirror can use a freemium model. Free users could receive a limited number of recording minutes each month, while a paid plan could offer longer recordings and higher usage limits. A student-focused paid tier could start around 99 TL per month. The main variable costs would come from speech-to-text and LLM API usage, so recording limits would help keep costs predictable.


### 12. Technical risks and how you will manage them (about 600 characters)
<!--
WHY: projects rarely fail on the code you know; they fail on the thing you did not plan for.
WHAT: the three things most likely to stop the project from reaching the store by Week 11 —
store review time, a device you do not own, an API you have never used, free hosting
limits — and for each: what you will do in advance, and what the fallback is.
The store you choose (S0) and why belongs here: name it, its fee, and its review or
test-track time.
WEAK:   "There are no major risks. We will work hard to finish on time."
STRONG: "1. Store: Google Play, 25 $ once; new personal accounts need a closed test with 12
            testers for 14 days, so the test track starts in Week 8, not Week 10. Fallback:
            Huawei AppGallery (free, a few days' review).
         2. QR check-in needs the camera: tested on my phone in Week 5; fallback, a
            four-digit code on the door.
         3. Free hosting sleeps after 15 minutes idle: first request slow; accepted, noted
            in the success criteria."
-->


1. Store release: SkillMirror will target Google Play. The developer fee is about $25 once, and new personal accounts require a closed test with 12 testers for 14 days. I will start the test track early instead of waiting until Week 10. Fallback: continue testing through the closed track until production access is approved.

2. Long recordings may increase transcription time and API cost. The MVP will limit recording length and focus on short practical explanations. Fallback: reject recordings above the allowed limit with a clear message.

3. Upload or speech-to-text API failures could stop checklist generation. Files will be validated before processing and errors will be shown clearly. Fallback: allow the user to retry the upload or transcription.

---

## Change log (about 300 characters)
<!--
One dated line per change, newest first, from Week 3 on: what changed, in which section,
and why. The proposal is allowed to change — it is not allowed to change silently.
Example:  2026-10-11 — §4: dropped offline mode; §12 risk 2 made it unrealistic before Week 11.
-->
2026-11-28 — CR-03: Added four server tests for REQ-011 to check AI answers, authentication, daily limits and API errors.

2026-11-17 — CR-02: Added REQ-011 for a logged-in AI chatbot with a 20-message daily limit, TC-011-01 as a manual test, and POST /chat in the API contract. Affects week02/requirements.json, week04/test_cases.json, week05/api.md, server/chat.py and mobile/.

2026-10-27 — CR-01: TC-004-01 no longer requires exactly five recipe-specific steps or "Add the soy sauce"; it now checks the REQ-004 acceptance criterion: at least one ordered checklist item can be generated and marked complete. Added TC-004-02 for server-side checklist generation. Affects week04/test_cases.json, week05/api.md, server/checklists.py, server/tests/test_checklist.py, web/checklist.html.

2026-10-17 — TC-002-02 / TC-006-02: Added negative and mobile-width test cases to cover saving a Skill without a name and usability at 360 px, strengthening the Week 4 prototype validation.

2026-10-10 — §8: Market validation was strengthened after investor feedback. The current evidence was clarified as five reachable testers, and a 20-student validation step was added before the Week 9 beta.

2026-10-07 — §4/§5: To keep the Week 11 scope realistic, only the audio content of video inputs will be processed. The first version will not analyze video frames or physical movements; it will convert speech into text and generate a checklist.

2026-11-28 - CR-04: Added REQ-012, TC-012-01 and POST /chat/report so users can report AI answers.
