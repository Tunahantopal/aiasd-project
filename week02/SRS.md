# Software Requirements Specification — SkillMirror

## 1. Purpose and scope

SkillMirror lets a user turn a short audio or video recording of a task into a transcript, ordered steps and a reusable checklist. The mobile app creates skill sessions and uploads recordings; the web client displays saved analyses. İlk sürüm gerçek zamanlı hareket analizi, otomatik uzmanlık puanı veya profesyonel yeterlilik sertifikası üretmez.

## 2. Actors

- User — logs in, creates a skill session, uploads a recording and reviews saved analyses.
- Supabase Auth — sends and verifies e-mail OTP login codes.
- Speech-to-text service — converts the speech in uploaded media into a transcript.
- Hosted LLM service — extracts ordered steps and checklist items from the transcript.
- Google Play — distributes the Android mobile app.

## 3. Use cases

```mermaid
flowchart LR
  U[User]
  AUTH[Supabase Auth]
  STT[Speech-to-text service]
  LLM[Hosted LLM service]
  STORE[Google Play]
  subgraph SYS[SkillMirror]
    UC0([Log in with e-mail OTP])
    UC1([Create session and upload recording])
    UC2([Generate transcript])
    UC3([Generate steps and checklist])
    UC4([View saved analysis on web])
    UC5([Install mobile app])
  end
  U --- UC0
  U --- UC1
  U --- UC2
  U --- UC3
  U --- UC4
  U --- UC5
  AUTH --- UC0
  STT --- UC2
  LLM --- UC3
  STORE --- UC5
```

### UC0 — Log in with e-mail OTP
Actor: User. Requirements: REQ-001, REQ-007.
Main flow: 1. The user enters an e-mail address. 2. Supabase Auth sends a code. 3. The user submits the valid code. 4. The client opens the authenticated session.
What can go wrong: an incorrect or expired code is rejected; the user can request another code if delivery fails.

### UC1 — Create a session and upload a recording
Actor: User. Requirements: REQ-002, REQ-008.
Main flow: 1. The authenticated user enters a skill name. 2. The user attaches an audio or video file. 3. The server validates the file size. 4. It stores the session and media under the user's account.
What can go wrong: an empty skill name or a file larger than 50 MB is rejected with a message; a failed upload can be retried.

### UC2 — Generate a transcript
Actor: User; supporting actor: Speech-to-text service. Requirement: REQ-003.
Main flow: 1. The user requests analysis for an uploaded session. 2. The server submits the recording to the speech-to-text service. 3. It stores and displays the resulting transcript.
What can go wrong: service failure or a recording without intelligible speech produces an error message instead of a fabricated transcript; the user can retry or replace the recording.

### UC3 — Generate steps and a checklist
Actor: User; supporting actor: Hosted LLM service. Requirement: REQ-004.
Main flow: 1. The server sends the transcript to the LLM service. 2. It saves the ordered steps and matching checklist. 3. The user reviews the result and marks checklist items completed.
What can go wrong: an empty transcript or invalid service response does not create a successful analysis; the client reports the problem and offers a retry.

### UC4 — View saved analysis on the web
Actor: User. Requirement: REQ-005.
Main flow: 1. The user logs into the web client. 2. The web client lists that account's saved sessions. 3. The user opens a session and reads its transcript, steps and checklist.
What can go wrong: an empty history shows an empty-state message; a missing or inaccessible session shows an error.

## 4. Functional requirements

- REQ-001 — Sistem, kullanıcının e-posta adresine gönderilen tek kullanımlık kod ile giriş yapmasını sağlamalıdır. — must — UC0
  Acceptance: Geçerli e-posta adresine gönderilen doğru kod girildiğinde kullanıcı sisteme giriş yapar; yanlış kod girildiğinde giriş reddedilir.

- REQ-002 — Sistem, kullanıcının yeni bir beceri oturumu oluşturmasını ve bu oturuma ses veya video kaydı eklemesini sağlamalıdır. — must — UC1
  Acceptance: Kullanıcı beceri adı girip bir kayıt eklediğinde yeni beceri oturumu oluşturulur.

- REQ-003 — Sistem, yüklenen kayıttaki konuşmayı metne dönüştürmelidir. — must — UC2
  Acceptance: Konuşma içeren bir kayıt gönderildiğinde sistem kayıt için bir metin çıktısı oluşturur.

- REQ-004 — Sistem, oluşturulan metinden yapılan işlemin sıralı adımlarını çıkarmalı ve tekrar kullanılabilir bir checklist oluşturmalıdır. — must — UC3
  Acceptance: Bir metin analiz edildiğinde sistem en az bir numaralı işlem adımı ve bu adımla eşleşen bir checklist maddesi oluşturur; kullanıcı maddeyi tamamlandı olarak işaretleyebilir.

- REQ-005 — Web istemcisi, kullanıcının kaydedilmiş beceri analizlerini görüntülemesini sağlamalıdır. — should — UC4
  Acceptance: Giriş yapan kullanıcı web istemcisinde daha önce kaydettiği en az bir beceri analizini açıp görüntüleyebilir.

## 5. Non-functional requirements

- REQ-006 — The mobile app and web client shall be usable on phone screens 360 px and 390 px wide without horizontal scrolling. — must
  Acceptance: 360 x 800 ve 390 x 844 piksel ekranlarda giriş, oturum oluşturma, analiz ve geçmiş ekranları yatay kaydırma olmadan kullanılabilir; tüm temel butonlar erişilebilirdir.

- REQ-007 — E-posta ile gönderilen giriş kodunun geçerlilik süresi en fazla 10 dakika olmalıdır. — should
  Acceptance: Kod 10 dakika dolmadan kullanıldığında kabul edilir; 10 dakika sonrasında aynı kod ile giriş yapılamaz.

- REQ-008 — Bir beceri oturumuna yüklenen medya dosyasının boyutu en fazla 50 MB olmalıdır. — could
  Acceptance: 50 MB veya daha küçük bir dosya kabul edilir; 50 MB'dan büyük dosya yüklenmeye çalışıldığında sistem yüklemeyi reddeder.

## 6. Constraints and assumptions

The first mobile release targets Android through Google Play. The planned stack is Flutter, Next.js, FastAPI with Python 3.12 and Supabase PostgreSQL/Auth/Storage; hosting is planned on Render and Vercel. Login and analysis require internet access and configured external services. The first version assumes recordings contain intelligible speech describing the task; it does not infer professional technique from visual movement alone. The configured OTP lifetime is at most 10 minutes, and uploads are limited to 50 MB. Proposal success targets are a first mobile session within 3 minutes, analysis of up to 2 minutes of audio within 30 seconds after upload, visibility on the web within 5 seconds, and reopening all 10 sessions created by five beta users. These are targets to validate, not claims of completed tests.
