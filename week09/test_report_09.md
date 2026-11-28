# Week 9 - Test report

## 1. The testers

| Tester | Classmate or outside | When |
|---|---|---|
| 220504045 | Classmate | lecture |
| 220504023 | Classmate | lecture |
| 220504008 | Classmate | lecture |
| 220504036 | Classmate | lecture |
| 230508501 | Classmate | lecture |

## 2. What was tested

Five classmates tested the app on Android phones.
They tested login, session creation and transcription.
The app was tested on Google Play Internal testing.

## 3. The numbers

| Runs | pass | fail | blocked | Bugs high / medium / low | Fixed |
|---|---|---|---|---|---|
| 15 | 14 | 1 | 0 | 0 / 0 / 1 | 0 |

## 4. The three most important findings

1. BUG-01: The Create button was too small. It is not fixed yet.
2. Testers liked the simple design.
3. Most tests passed without problems.

## 5. What surprised me

The Create button was too small on one phone.
I did not expect this problem.

## 6. The chatbot's tests

Server coverage: 89%.
All 24 Python tests passed.

- TC-011-02: AI answer.
- TC-011-03: No token.
- TC-011-04: Daily message limit.
- TC-011-05: LLM API error.
- TC-012-01: Report an AI answer.

All five chatbot and report tests passed.