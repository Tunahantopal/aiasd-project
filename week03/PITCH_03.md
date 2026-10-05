---
marp: true
paginate: true
---

# SkillMirror

<!-- The student's exact §2 sentence was not provided; insert it here. -->

Hilmi Tunahan Topal · Software Engineering · Week 3

---

## 1. The last time it happened — to me, or in front of me

- **When:** last week
- **Who / where / doing what:** My sister told me I needed to add tomato paste when making soy sauce chicken, but I forgot that step later on.
- **What they did instead:** I ask my sister again
- **What it cost:** improvise

---

## 2. Five people who will test it in Week 9

| # | Name | How you know them | Why they have the same problem |
|---|------|-------------------|--------------------------------|
| 1 | Efe Utku Dandin | classmate | all people can forget something. |
| 2 | Arda Uzan | classmate | all people can forget something. |
| 3 | Polat Alper Baş | classmate | all people can forget something. |
| 4 | Erdem Akın | classmate | all people can forget something. |
| 5 | Kiya Mohtari | classmate | all people can forget something. |

---

## 3. What it does — and what it does not

1. REQ-002 — Sistem, kullanıcının yeni bir beceri oturumu oluşturmasını ve bu oturuma ses veya video kaydı eklemesini sağlamalıdır.
2. REQ-003 — Sistem, yüklenen kayıttaki konuşmayı metne dönüştürmelidir.
3. REQ-004 — Sistem, oluşturulan metinden yapılan işlemin sıralı adımlarını çıkarmalı ve tekrar kullanılabilir bir checklist oluşturmalıdır.

**It does not:** İlk sürüm gerçek zamanlı hareket analizi, otomatik uzmanlık puanı veya profesyonel yeterlilik sertifikası üretmez.

---

## 4. The main screen

```text
+-----------------------------+
|        SkillMirror          |
|                             |
|  What do you want to save?  |
|                             |
|      🎙 Start Recording      |
|                             |
|      📁 Upload Recording     |
|                             |
|-----------------------------|
| Recent Skills               |
|                             |
| Soya Soslu Tavuk            |
| 5 steps · Yesterday         |
|                             |
| 3D Printer Cleaning         |
| 6 steps · 3 days ago        |
+-----------------------------+

+-----------------------------+
|      Soya Soslu Tavuk       |
|                             |
| Transcript ready ✓          |
|                             |
| Generated Checklist         |
|                             |
| □ Tavuğu hazırla            |
| □ Soya sosunu ekle          |
| □ Bir miktar salça ekle     |
| □ Pişirmeye devam et        |
|                             |
|       Save Skill        |
+-----------------------------+
```

---

## 5. What I am not sure about

How can I cut costs on Speech-to-Text and LLM APIs, and how should I price my free vs. paid tiers?

---

## 6. Reviewers — answer these three, in writing

<!-- Leave this slide as it is. Each listener writes one sentence per question;
     you copy their sentences into week03/contributors_03.json after the round.
     Bu slaydı olduğu gibi bırakın. Her dinleyici soru başına bir cümle yazar;
     turdan sonra cümlelerini week03/contributors_03.json'a siz geçirirsiniz. -->

1. **Real?** Did they convince you this problem happens to them, and to the five people on slide 2?
2. **Usable here?** Could those five people actually use this in Week 9 — what would stop them?
3. **Too much or too little?** Which part will not be finished by Week 11 — or has the product shrunk to one screen?
