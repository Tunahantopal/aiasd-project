# Week 5 — AI log

> **THE AI LOG IS WRITTEN BY A HUMAN. NO EXCEPTIONS.**
> **AI LOG KESİNLİKLE İNSAN TARAFINDAN YAZILIR. İSTİSNA YOK.**
>
> **Write this file yourself, in your own words. Outside the Evidence block and the bold
> quotes described below, no assistant is used: not to write it, not to "improve" it, not
> even for the language. A log written by an assistant earns 0.** Your English or Turkish
> is not graded.
>
> **Bu dosyayı kendiniz, kendi cümlelerinizle yazın. Evidence bloğunun ve aşağıda anlatılan
> kalın alıntıların dışında asistan kullanılmaz: ne yazmak için, ne "düzeltmek" için, dil
> için bile. Asistana yazdırılmış bir günlük 0 puan alır.** İngilizceniz ya da Türkçeniz
> notlanmaz.
>
> Two kinds of words, as in Week 4. Yours are plain text: every word, the grammar too. The
> assistant's are **bold**, and only where they must come from it: a phrase, one sentence or
> one line of its code that you point at. Each bold phrase also stands, letter for letter,
> in the Evidence block, under `AI:`. Bold is for nothing else.
>
> İki tür söz var, 4. haftadaki gibi. Sizin sözleriniz düz yazıdır: her kelime, dil bilgisi de.
> Asistanın sözleri **kalındır** ve yalnızca asistandan gelmesi gereken yerde: işaret ettiğiniz
> bir ifade, tek bir cümle ya da kodundan tek bir satır. Her kalın ifade Evidence bloğunda,
> `AI:` altında, harfi harfine de bulunur. Kalın yazı başka hiçbir şey için kullanılmaz.
>
> **Worth 2 points, and a person reads it.** It is not graded on how much you used AI, but
> on whether you ran what the assistant gave you and looked at what really happened. Delete
> these quoted instructions before you commit.

<!--
THIS WEEK'S TASK — verify by running (AI_Doc5 §2). Short answers, one per heading.
1. Choose one route of server/ or one test of server/tests/ that the assistant wrote for you.
2. BEFORE you run it, write what you expect, with the test case id: "TC-001-02 must fail
   with 501 today, because the login is built in Week 6."
3. Run it yourself: python -m pytest, or the server and /docs, or curl. Copy the command and
   its output, untouched, into the Evidence block under TERMINAL:.
4. Say what you saw, and one line of the assistant's code that you changed or refused, and why.

WEAK:   "I asked ChatGPT for the login routes. They work."
STRONG: "Before running: TC-001-01 must fail with 501 until Week 6. pytest said
         1 failed, 1 passed, but the failure was assert 404 == 200, not 501: the
         assistant had written the path as **"/auth/send-code"**, while my api.md says
         /auth/code. I changed the path by hand; now the failure is assert 501 == 200,
         the right reason. It had also added **hashed_password: str** to the model, which
         REQ-001 forbids; I deleted the line."

Delete this comment when you are done.
-->

## The assistant, and the code I asked it for

I used ChatGPT to help me write the TC-001-03 expired verification code test for the POST /auth/login route.

## What I expected, written before I ran it

For TC-001-03, I expect the test to fail because the login feature is not implemented yet. The /auth/login endpoint currently returns 501, but the expired-code test expects 401. I want the test to fail for this reason, not because of a wrong path or a missing route.

## The command I ran, and what I saw

ME:
I need a third login test for REQ-001. I already have TC-001-01 for correct code and TC-001-02 for wrong code.

AI:
Add TC-001-03 for an expired verification code and create a test named test_TC_001_03_expired_code_is_refused(). The test should call POST /auth/login and expect status code 401.

## The line I changed or refused, and why

I kept the expected status code as 401 for TC-001-03. I did not change the test to expect 501 just to make it pass. The 501 response only shows that the login feature is not built yet. In Week 6, we should update the server so that an expired code returns 401.

## Evidence — the exchange and the terminal output

```text
ME:
week04\test_cases.json:2:  "project": "SkillMirror — Yapay Zekâ Destekli Beceri Analiz Asistanı",
week04\test_cases.json:3:  "test_cases": [
week04\test_cases.json:4:    {
week04\test_cases.json:5:      "id": "TC-001-01",
week04\test_cases.json:6:      "req": "REQ-001",
week04\test_cases.json:7:      "title": "Log in with the correct e-mail code",
week04\test_cases.json:17:      "id": "TC-001-02",
week04\test_cases.json:18:      "req": "REQ-001",
week04\test_cases.json:19:      "title": "A wrong verification code is refused"

AI:
Tamam kanka, formatı gördük. TC-001-03'ü TC-001-02 ile TC-002-01 arasına ekle.

{
  "id": "TC-001-03",
  "req": "REQ-001",
  "title": "An expired verification code is refused",
  "precondition": "The verification code screen is open and the code has expired",
  "steps": [
    "Enter the expired verification code",
    "Tap Continue"
  ],
  "expected": "The user is not logged in and the expired code is rejected."
}

Then add this third test to server/tests/test_login.py:

def test_TC_001_03_expired_code_is_refused():
    response = client.post(
        "/auth/login",
        json={
            "email": "deniz@example.com",
            "code": "1234"
        },
    )

    assert response.status_code == 401


TERMINAL:
python -m pytest

=================================================================== test session starts ===================================================================
platform win32 -- Python 3.12.10, pytest-9.1.1, pluggy-1.7.0
rootdir: C:\Users\tunah\aiasd-project
plugins: anyio-4.15.1
collected 4 items

server\tests\test_health.py .                                                                                                                        [ 25%]
server\tests\test_login.py FFF                                                                                                                       [100%]

======================================================================== FAILURES =========================================================================
___________________________________________________________ test_TC_001_01_correct_code_logs_in ___________________________________________________________

    def test_TC_001_01_correct_code_logs_in():
        response = client.post(
            "/auth/login",
            json={
                "email": "user@example.com",
                "code": "1234"
            },
        )

>       assert response.status_code == 200
E       assert 501 == 200
E        +  where 501 = <Response [501 Not Implemented]>.status_code

server\tests\test_login.py:18: AssertionError
__________________________________________________________ test_TC_001_02_wrong_code_is_refused ___________________________________________________________

    def test_TC_001_02_wrong_code_is_refused():
        response = client.post(
            "/auth/login",
            json={
                "email": "user@example.com",
                "code": "0000"
            },
        )

>       assert response.status_code == 401
E       assert 501 == 401
E        +  where 501 = <Response [501 Not Implemented]>.status_code

server\tests\test_login.py:31: AssertionError
_________________________________________________________ test_TC_001_03_expired_code_is_refused __________________________________________________________

    def test_TC_001_03_expired_code_is_refused():
        response = client.post(
            "/auth/login",
            json={
                "email": "deniz@example.com",
                "code": "1234"
            },
        )

>       assert response.status_code == 401
E       assert 501 == 401
E        +  where 501 = <Response [501 Not Implemented]>.status_code

server\tests\test_login.py:42: AssertionError
================================================================= short test summary info =================================================================
FAILED server/tests/test_login.py::test_TC_001_01_correct_code_logs_in - assert 501 == 200
FAILED server/tests/test_login.py::test_TC_001_02_wrong_code_is_refused - assert 501 == 401
FAILED server/tests/test_login.py::test_TC_001_03_expired_code_is_refused - assert 501 == 401
=============================================================== 3 failed, 1 passed in 0.68s ===============================================================
```
