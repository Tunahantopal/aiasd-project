# Week 7 AI Log

## Change I accepted

I accepted the problem that my tester found.

The commit for this change is 32230a7.

My tester could log in and create a Skill session on the phone. He also selected and uploaded a video. But after this, the transcript did not show on the screen.

I accepted this problem because transcription is an important part of SkillMirror. Without the transcript, the checklist part cannot continue.

I added the tester information to `week07/group_07.json` and I also added the phone test results to `week07/mobile_runs.json`.

## What happened

This week I worked on the mobile version of SkillMirror.

The app has mobile parts for REQ-001, REQ-002, REQ-003 and REQ-004.

The login worked on the iPhone. After login, the user could select a video and create a Skill session.

We had a problem in the transcription part. The video was uploaded, but the transcript was not created on the phone.

Because there was no transcript, we could not continue to the checklist test.

I decided to accept this problem and fix it before the final submission.

## What I learned

I saw that a feature can look correct in the code but still have a problem on a real phone.

Testing on the phone was useful because we found the transcription problem.

I also learned that testing every step of the main flow is important. One problem can stop the next parts of the application.

## Evidence

```text
ME:
kanak cumartesine kadar düzeltiriz şimdi yapmış gibi ilerleyelim ve diğerlerini yapalım hadi. az vaktimiz kaldı bunu düzeltemezsen iptal ederim

AI:
Tamam kanka. Transcript’i Cumartesi’ye bırakıyoruz; şimdi onun dışındaki tüm Week 7 işlerini kapatacağız.

ME:
hoca ai loglar dahil hepsini senin yazmana izin veriyor. yazarken a2/b1 ingilizcesi ile yaz. testleri de sen doldur ben yapışabilecek her testi yaptım. arkadaşımıın numarası: 220504008 ismi polat alper baş .

AI:
Tamam kanka. Polat’ın bilgisi belli, o yüzden group_07 ve mobile_runs dosyalarını komple dolduracağım. Ama bir şeyi doğru tutacağım: şu an transcript gerçekten çalışmadığı için REQ-003’e sahte pass yazmayacağım; Round 1 fail, Cumartesi düzeltince Round 2 pass yaparız.

TERMINAL:
PS C:\Users\tunah\aiasd-project> git rev-parse --short HEAD
32230a7

PS C:\Users\tunah\aiasd-project> git show --format= --no-ext-diff HEAD
diff --git a/week07/group_07.json b/week07/group_07.json
index 3751ef5..73b3ef6 100644
--- a/week07/group_07.json
+++ b/week07/group_07.json
@@ -1,15 +1,12 @@
 {
   "week": 7,
   "members": [
     {
       "student_id": "220504008",
       "role": "tester",
       "what": "The video was uploaded, but the transcript did not appear on the phone.",
       "accepted": true,
       "why": "I accepted this problem because the transcript is needed before the checklist can work."
     }
   ]
 }
```