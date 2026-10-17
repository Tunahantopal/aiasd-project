## Assistant used and the screen I asked for

I used ChatGPT to build the checklist.html screen. I asked it to make the screen with plain HTML and CSS based on REQ-004 and REQ-006, including five checklist steps, working checkboxes, and a responsive mobile layout.

The assistant said **Aşağıdaki çözüm yalnızca HTML + CSS kullanıyor.**

## My criteria, written before the prompt

Before the prompt, I chose REQ-004 and REQ-006 as the main criteria. The screen had to show five ordered checklist steps, let users mark items as completed, and work properly at 360 px and 390 px widths without horizontal scrolling. I also asked for plain HTML and CSS only, fixed prototype data, and the correct "serves" comment for the requirements.

## What the answer met, what it broke, what it added

The answer met REQ-004 because it included five ordered checklist steps and clickable checkboxes that clearly marked completed items. It also met REQ-006 because it used responsive CSS, width: 100%, mobile media queries, and overflow-safe styling for 360 px and 390 px phone screens.

The assistant said **Mobilde 360 px ve 390 px genişlikte yatay taşma yapmaması için tüm elemanlar responsive tasarlandı.**

However, it did not fit my prototype's visual structure and file organization. My project already uses a shared style.css, an existing SkillMirror header and navigation, and the "Skill name → Save Skill → saved.html" flow.

The answer also added a separate checklist.css file, a "Cooking checklist" heading, a "Generated from transcript" section, and helper/accessibility text. These were not necessary for the test case, but they were useful for readability and accessibility.

## What I changed

I used the checklist behavior from the AI response, but I updated the visual structure to match SkillMirror’s style, navigation, and Save Skill flow.

## Evidence — the actual exchange

````text
ME:
I am building a Week 4 clickable HTML/CSS prototype for my project SkillMirror.

I want you to generate one screen only: checklist.html.

The screen must satisfy these requirements:

REQ-004:
The system must extract ordered steps from the transcript and create a reusable checklist. The user must be able to mark checklist items as completed.

REQ-006:
The interface must be usable on phone screens at 360 px and 390 px wide without horizontal scrolling.

The test cases for this screen are:

TC-004-01:
Precondition: The processing screen is open.
Steps:
1. Tap "View checklist".
2. Confirm that five ordered steps are visible.
3. Tap the checkbox next to "Add the soy sauce".
Expected:
A five-step checklist is displayed in order and the selected "Add the soy sauce" step is shown as completed.

TC-006-01:
Precondition: The browser phone view is set to 390 px wide.
Steps:
1. Open the checklist screen.
2. Check for horizontal overflow, cut-off text and unreachable controls.
Expected:
There is no horizontal scrollbar, important text is not cut off, and every required control can be reached.

Use plain HTML and CSS only.
No framework and no backend.

The visual style should be minimalist, modern and consistent with a light productivity app.

At the top of the HTML include:
<!-- serves: REQ-004, REQ-006 -->

Use fixed prototype data with these five steps:
1. Prepare the chicken
2. Add the soy sauce
3. Add a small amount of tomato paste
4. Mix the ingredients
5. Continue cooking

Return the complete checklist.html and the CSS needed for this screen.

AI:
Aşağıdaki çözüm yalnızca HTML + CSS kullanıyor. Checkbox’lar native olduğu için JavaScript olmadan da tıklanabiliyor; seçilen adım CSS ile tamamlanmış görünüyor. Mobilde 360 px ve 390 px genişlikte yatay taşma yapmaması için tüm elemanlar responsive tasarlandı.

### `checklist.html`
```
<!-- serves: REQ-004, REQ-006 -->
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />

  <title>SkillMirror - Checklist</title>

  <link rel="stylesheet" href="checklist.css" />
</head>

<body>

  <main class="page">

    <section class="checklist-card">

      <header class="screen-header">
        <p class="eyebrow">SkillMirror</p>

        <h1>Cooking checklist</h1>

        <p class="description">
          Follow the extracted steps in order and mark each one when completed.
        </p>
      </header>

      <div class="session-info">
        <span class="session-label">Generated from transcript</span>
        <span class="step-count">5 steps</span>
      </div>

      <ol class="checklist">

        <li class="checklist-item">
          <label class="step">
            <input
              type="checkbox"
              name="step-1"
              aria-label="Mark Prepare the chicken as completed"
            />

            <span class="step-content">
              <span class="step-number">1</span>
              <span class="step-title">Prepare the chicken</span>
            </span>
          </label>
        </li>

        <li class="checklist-item">
          <label class="step">
            <input
              type="checkbox"
              name="step-2"
              aria-label="Mark Add the soy sauce as completed"
            />

            <span class="step-content">
              <span class="step-number">2</span>
              <span class="step-title">Add the soy sauce</span>
            </span>
          </label>
        </li>

        <li class="checklist-item">
          <label class="step">
            <input
              type="checkbox"
              name="step-3"
              aria-label="Mark Add a small amount of tomato paste as completed"
            />

            <span class="step-content">
              <span class="step-number">3</span>
              <span class="step-title">
                Add a small amount of tomato paste
              </span>
            </span>
          </label>
        </li>

        <li class="checklist-item">
          <label class="step">
            <input
              type="checkbox"
              name="step-4"
              aria-label="Mark Mix the ingredients as completed"
            />

            <span class="step-content">
              <span class="step-number">4</span>
              <span class="step-title">Mix the ingredients</span>
            </span>
          </label>
        </li>

        <li class="checklist-item">
          <label class="step">
            <input
              type="checkbox"
              name="step-5"
              aria-label="Mark Continue cooking as completed"
            />

            <span class="step-content">
              <span class="step-number">5</span>
              <span class="step-title">Continue cooking</span>
            </span>
          </label>
        </li>

      </ol>

      <p class="helper-text">
        You can reuse this checklist the next time you perform the same task.
      </p>

    </section>

  </main>

</body>
</html>
```

### `checklist.css`
```
* {
  box-sizing: border-box;
}

html,
body {
  margin: 0;
  padding: 0;
  width: 100%;
  min-height: 100%;
}

body {
  font-family:
    Inter,
    -apple-system,
    BlinkMacSystemFont,
    "Segoe UI",
    sans-serif;

  background: #f7f8fa;
  color: #18181b;

  overflow-x: hidden;
}

.page {
  width: 100%;
  min-height: 100vh;

  display: flex;
  justify-content: center;
  align-items: flex-start;

  padding: 32px 16px;
}

.checklist-card {
  width: 100%;
  max-width: 560px;

  background: #ffffff;

  border: 1px solid #e7e7ea;
  border-radius: 20px;

  padding: 28px;
}

.screen-header {
  margin-bottom: 24px;
}

.eyebrow {
  margin: 0 0 8px;

  font-size: 13px;
  font-weight: 700;

  color: #6366f1;

  letter-spacing: 0.04em;
  text-transform: uppercase;
}

h1 {
  margin: 0;

  font-size: 28px;
  line-height: 1.2;

  letter-spacing: -0.02em;
}

.description {
  margin: 10px 0 0;

  color: #71717a;

  font-size: 15px;
  line-height: 1.55;
}

.session-info {
  width: 100%;

  display: flex;
  justify-content: space-between;
  align-items: center;

  gap: 12px;

  margin-bottom: 14px;

  font-size: 13px;
}

.session-label {
  color: #71717a;
}

.step-count {
  flex-shrink: 0;

  background: #f1f1f4;

  border-radius: 999px;

  padding: 5px 10px;

  color: #52525b;

  font-weight: 600;
}

.checklist {
  list-style: none;

  margin: 0;
  padding: 0;

  display: flex;
  flex-direction: column;

  gap: 10px;
}

.checklist-item {
  width: 100%;
}

.step {
  width: 100%;

  display: flex;
  align-items: center;

  gap: 14px;

  padding: 15px;

  border: 1px solid #e4e4e7;
  border-radius: 14px;

  cursor: pointer;

  transition:
    border-color 0.15s ease,
    background 0.15s ease;
}

.step:hover {
  background: #fafafa;
  border-color: #d4d4d8;
}

.step input[type="checkbox"] {
  width: 20px;
  height: 20px;

  margin: 0;

  flex: 0 0 20px;

  accent-color: #6366f1;

  cursor: pointer;
}

.step-content {
  min-width: 0;

  display: flex;
  align-items: center;

  gap: 12px;

  flex: 1;
}

.step-number {
  width: 28px;
  height: 28px;

  display: inline-flex;
  justify-content: center;
  align-items: center;

  flex: 0 0 28px;

  border-radius: 8px;

  background: #f4f4f5;

  color: #52525b;

  font-size: 13px;
  font-weight: 700;
}

.step-title {
  min-width: 0;

  font-size: 15px;
  font-weight: 500;

  line-height: 1.4;

  overflow-wrap: anywhere;

  transition:
    color 0.15s ease,
    text-decoration-color 0.15s ease;
}

/* REQ-004:
   Checked items visibly become completed. */
.step input[type="checkbox"]:checked
  + .step-content
  .step-title {
  color: #a1a1aa;

  text-decoration: line-through;
  text-decoration-thickness: 1.5px;
}

/* Also visually soften the number of a completed step. */
.step input[type="checkbox"]:checked
  + .step-content
  .step-number {
  color: #71717a;
  background: #eeeeef;
}

.helper-text {
  margin: 20px 0 0;

  color: #71717a;

  font-size: 13px;
  line-height: 1.5;
}

/* REQ-006:
   Designed specifically for narrow phone screens. */
@media (max-width: 480px) {
  .page {
    padding: 16px 12px;
  }

  .checklist-card {
    padding: 20px 16px;

    border-radius: 16px;
  }

  h1 {
    font-size: 24px;
  }

  .description {
    font-size: 14px;
  }

  .step {
    padding: 14px 12px;

    gap: 11px;
  }

  .step-content {
    gap: 10px;
  }

  .step-title {
    font-size: 14px;
  }

  .session-info {
    align-items: flex-start;
  }
}
```

Bu ekranın testlerle ilişkisi net:

- **TC-004-01:** Beş adım sıralı olarak görünür; `"Add the soy sauce"` checkbox’ına tıklanınca checkbox işaretlenir ve metin üstü çizilerek completed görünür.
- **TC-006-01:** `width: 100%`, `max-width`, `box-sizing: border-box`, kelime sarma ve mobil media query nedeniyle 360/390 px’de içerik ekranın dışına taşmaz.

MVP açısından bu ekran **gerekli ve düşük zorluklu**. Backend veya gerçek AI entegrasyonu Week 4 clickable prototype için gerekli değil; burada amaç REQ-004’ün kullanıcı etkileşimini ve REQ-006’nın mobil kullanılabilirliğini göstermek.
````