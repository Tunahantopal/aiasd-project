# Week 3 — AI log

> **Worth 2 points, and a person reads it.** Not graded on how much you used AI — on
> whether you could tell a good objection from a bad one. The Evidence block is not
> optional. Delete these quoted instructions before you commit.

<!--
THIS WEEK'S TASK — the assistant is the investor who wants to say no.
1. Give one assistant your PROPOSAL.md Part B (§8–§12) as it stands, and ask:
     "You are an investor deciding whether to fund this. Give me the three strongest
      reasons to say no. Be specific to this proposal, not generic."
2. Pick the objection that is RIGHT: answer it in the proposal (change §8–§12, log it
   in the Change log) and say below what you changed.
3. Pick the objection that is WRONG and show why — with a number, a source, a thing
   you checked. "I disagree" is not evidence.

WEAK:   "The AI said my market might be small. I think it is big enough."
STRONG: "Objection 2 said 'university libraries already have booking systems'. I checked:
         Atlas has none (front desk, 1 Oct), and of five Istanbul foundation universities
         whose library pages I read, two use LibCal, three have nothing. §9 now names
         LibCal; §10 says what it costs. Objection 1 (no-shows will ignore the app) was
         right — §12 risk 3 added, with the check-in code as the answer."
Delete this comment when you are done.
-->

**Assistant used and what I gave it**

I used ChatGPT. I gave it the completed Part B of my SkillMirror proposal (§8–§12), including the target users, competitors, comparison, commercial model and technical risks. Then I asked it to act as an investor looking for reasons not to fund the project.

**The three objections**

1. The market evidence is too weak to prove that this is a real problem people will pay to solve.
2. The differentiation may be too easy for existing tools to copy.
3. The business model and AI unit economics are not validated yet.

**The three objections**

1.  The market evidence is too weak to prove that this is a real problem people will pay to solve.
2. The differentiation may be too easy for existing tools to copy.
3. The business model and AI unit economics are not validated yet.

**The one that was right — what I changed in the proposal**

Objection 1 was right. Five reachable testers show that I can test the product, but they do not prove wider demand.

I changed §8 to make this limitation clear and added a validation step: before the Week 9 beta, I will ask at least 20 university students whether they forget steps from spoken explanations, whether they currently record or replay these explanations, and whether they would use an automatically generated checklist.

Change log line:

2026-10-10 — §8: Market validation was strengthened after investor feedback. The current evidence was clarified as five reachable testers, and a 20-student validation step was added before the Week 9 beta.


**The one that was wrong — and how I know**

I considered objection 2 too broad. Existing products have some of the same technical building blocks, but I checked their official product documentation and their main advertised workflows are different from SkillMirror.

Otter's official Help Center describes its Conversation page around transcripts, meeting summaries, outlines and AI-generated action items. Notion's official AI Meeting Notes documentation says that it transcribes meetings and identifies key points and action items.

Neither official product description presents the same focused workflow as SkillMirror: record a practical process, extract its ordered steps and save the result as a reusable checklist.

This does not prove that these companies could never copy the feature. It shows that SkillMirror is not currently identical to the main workflow they advertise.

Sources checked:
- Otter Help Center — “Conversation Page Overview”
- Notion Help Center — “Take AI meeting notes in Notion”

**Evidence — the actual exchange**

```text
You are an investor deciding whether to fund this. Give me the three strongest reasons to say no. Be specific to this proposal, not generic.

As an investor, my three strongest reasons to say **no** would be:

1. **The market evidence is too weak to prove that this is a real problem people will pay to solve.** Your current validation is basically five classmates plus the fact that Atlas University has 9,820 students. That proves access to testers, not demand. You have not yet shown how often students actually record practical processes, how often they forget steps, whether this causes enough pain to change behavior, or whether they would pay 99 TL/month. I would want evidence like: “I interviewed 20–30 target users; X already record processes, Y replay recordings because they forget steps, Z said they would use an automatic checklist.”
2. **The differentiation may be too easy for existing tools to copy.** Your main advantage is “speech/video → ordered reusable checklist.” But Otter, Notion AI, ChatGPT-style tools, and general transcription products already have the core building blocks: transcription, summarization, action-item extraction, and structured output. From an investor perspective, I would ask: *Why does this need to be a separate product instead of one prompt inside an existing AI tool?* Right now the answer is mostly “SkillMirror is focused on practical processes.” That is product positioning, but not yet a strong moat. You need something harder to replace—such as persistent skill histories, repeated versions of the same process, comparison between attempts, domain-specific workflow templates, or another behavior that makes users return.
3. **The business model and AI unit economics are not validated yet.** You propose a 99 TL/month student plan, while your main costs scale with usage: media storage, speech-to-text minutes, and LLM calls. But there is no estimate yet for “one active user costs us X TL/month.” If a user uploads a lot of video, they could cost more than they pay. Your proposal already recognizes this by limiting recording minutes, which is good, but as an investor I would still say no until you can show a simple unit-economics calculation: average minutes/user/month → STT cost → LLM cost → storage/hosting → gross margin. Without that, the price is just a guess.

If I had to rank them by seriousness: **#1 demand validation is the biggest problem, #2 differentiation is next, #3 economics comes after that.**

The good news is that none of these require changing the MVP. In fact, I would **not add more technical features yet**. The highest-value next step is validating whether users genuinely want the existing core flow: record → transcript → checklist → reuse later.

```
