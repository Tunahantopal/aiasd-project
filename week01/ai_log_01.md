# Week 1 — AI log

# Week 1 — AI log

**What I used AI for**

I used ChatGPT to help me set up my Week 1 project, understand the course checker output, and complete the missing requirements in `hello.py`.

**What it got right**

ChatGPT correctly understood the checker requirements for `hello.py`. It helped me add `input()`, a list, a for-loop, and an f-string while keeping the original course structure. After I made the changes, all four requirements passed the checker.

**What it got wrong, or what I had to correct**

ChatGPT first told me to run the checker with the `python` command. On my Windows setup, this command did not work even though Python was installed. I had to use the Windows `py` launcher instead.

**Evidence — the actual exchange**

```text
ChatGPT:
"Now run:
python .github/check_deliverables.py"

Me:
PS C:\Users\tunah\aiasd-project> python .github/check_deliverables.py
Python bulunamad

Me:
PS C:\Users\tunah\aiasd-project> py --version
Python 3.14.7

ChatGPT:
"Great, Python is installed. On Windows, only the py command is working.
Now run:
py .github/check_deliverables.py"
```

**How I noticed**

I noticed the problem immediately because I ran the command in PowerShell and received `Python bulunamad`. Instead of assuming Python was missing, I tested `py --version` and confirmed that Python 3.14.7 was installed. After changing the command to `py .github/check_deliverables.py`, the checker worked correctly.

**What I learned this week**

I learned that AI suggestions should be tested in the real development environment. A command can be generally correct but still fail because of differences between operating systems or local configurations. I also learned that error messages and checker output are useful evidence when deciding whether an AI-generated solution actually works.