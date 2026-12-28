# Test Cases: Playwright Assertion Practice — Full Set

**Application Used:** Automation Practice Playground  
**URL:** https://www.sreenidhirajakrishnan.com/practice  
**Section/Topic:** Playwright Assertions — full set (assertion coverage matrix + all 30 sections)  
**Sections covered:** Page-level checks + Section 1 to Section 30  
**What the page says:** "30 sections, every element you actually need to practise UI automation: forms, dynamic content, waits, tables, alerts, modals, iframes, shadow DOM, drag & drop, flaky elements and more."

> **Note on the URL:** The requested URL `https://www.sreenidhirajakrishnan.com/create` returns **HTTP 404** (checked in a real browser on 25 December 2026 — "This page could not be found", no redirect). This document therefore targets the live playground page `/practice`.

**Verified on:** 25 December 2026 — Chromium at 1440×900 (default); key checks repeated in Firefox and WebKit where marked. Playwright 1.64.1.

**Focus:** Beginner-friendly, web-first assertions using the most common Playwright matchers. No advanced patterns (no API testing, no parallel workers, no custom fixtures). Every test case is about **assertions**: what to assert, which locator to use, and what the page really does.

**Precondition for every test case:**

- Fresh page load at `https://www.sreenidhirajakrishnan.com/practice` unless the test says otherwise.
- Viewport 1440×900, Chromium unless a case says otherwise.
- Default `expect` timeout is 5 seconds.
- No dialog, modal or popup is open at the start.
- Page starts at scroll position 0 (fresh `page.goto`, not `reload`).
- The optional promo strip / purchase toast may appear in some sessions. Do not assert them, and avoid the bottom-left area while a toast is visible.
- Each test case resets its own state (mostly with a fresh page load), because all section state lives in React memory only.

**How to read TC IDs:** `TC-S07-03` = Section 7, case 3. `TC-X-01` = cross-cutting case 1.

---

## 1. Verified Facts

### 1.1 Page-Level Facts

| Item | Verified value |
|---|---|
| URL | `https://www.sreenidhirajakrishnan.com/practice` |
| Title | `Free Automation Practice Playground: Selenium, Playwright, Cypress, Robot Framework \| Sreenidhi Rajakrishnan` |
| Hero `h1` | `Automation Practice Playground` (one `h1` on the page) |
| Hero text | `FREE · AUTOMATION PRACTICE`, description mentioning forms, dynamic content, waits, tables, alerts, modals, iframes, shadow DOM, drag & drop, flaky elements; stats `30 sections`, `120+ elements`, `5 frameworks`, `100% free` |
| Practice sections | **30** top-level sections: `section.practice-section[id="section-1"]` … `[id="section-30"]`, each with an `h2` (`Section N: Title`) and a one-line description |
| Nested section | Section 30 contains an inner `section#dom-grandparent[data-testid="dom-grandparent"]` — it is **not** a "Section N" and does not match `section[id^="section-"]` |
| Sidebar | `nav[aria-label="Practice sections"]` with 30 links `#section-1` … `#section-30` |
| Header | `header`, `position: sticky`, `top: 0`, height **65px**, `z-index: 40` |
| Anchor offset | Sections use `scroll-margin-top: 96px`; clicking a sidebar link puts the section top at ≈96px, 31px below the header |
| Section hover effect | `.practice-section { transition: transform .18s ease, box-shadow .18s ease }` and `.practice-section:hover { transform: translateY(-3px) }`. Under `@media (prefers-reduced-motion: reduce)` both are disabled |
| Test hooks | Controls have `data-testid`, `id`, `aria-label`, `name`, `placeholder`. Results sit in `data-testid="<name>-result"` (plus some non-`-result` testids such as `loaded-message`, `revealed-element`, `auth-dashboard`, `auth-error`, `appears-later`) |
| Accessible-name trap | Many buttons have an `aria-label` that **overrides** their visible text (for example `relabel-btn`: visible text `Original Label`, accessible name `Relabel button`) |
| Optional overlays | A promo strip above the header and a fixed purchase toast may appear depending on session; neither was present in our probe runs. Never assert their presence/absence or absolute `y` / `scrollY` values |
| Mobile note | Earlier Section 19 scroll notes recorded a 3px horizontal overflow at 390px width. Re-check if mobile is in scope |

### 1.2 Timing Facts (all relative to hydration, approximate)

| Where | What happens | Do not do |
|---|---|---|
| Section 2 | After clicking `start-delay-btn`, `delayed-enable-btn` becomes enabled and reads `Now Enabled` after **~3s**. The Start button stays disabled afterwards | Do not `waitForTimeout(3000)`; let `toBeEnabled()` auto-wait |
| Section 6 | `appears-later` is not in the DOM at load; it appears after **~2s** with text `I appeared after 2 seconds` | Do not assert it with a boolean at time 0 |
| Section 7 | `spinner` (`Loading spinner...`) becomes `loaded-message` (`Loaded`) after **~2s**; `delayed-text` changes from `Waiting...` to `Delayed text appeared` after **~1.5s** | Do not assert exact elapsed milliseconds |
| Section 7 | `progress-result` starts at `0%` and increases by **10% every 300ms** until `100%` (≈3s). The inner bar `div` has inline `style="width: N%"` | Do not hard-wait for the full 3s |
| Section 7 | AJAX: immediate `Loading...`, then `AJAX result received` after **~1.5s** | — |
| Section 24 | Immediate `loading...` (lowercase), then `Response received` after **~2s** | Do not assert `Loading...` with a capital L |
| Section 25 | Each click randomly returns `Success (passed this run)` or `Failure (flaked this run)` — `Math.random() > 0.5`. Roughly 50/50, independent each click | Never assert one fixed outcome for a single click |

### 1.3 Known Quirks / Defects Found While Verifying

| # | Section | Verified behaviour | Impact on assertions / tests |
|---|---|---|---|
| Q1 | 10 (Modals) | The modal overlay is rendered inside `#section-10`. Because `.practice-section:hover` applies `transform: translateY(-3px)`, a hovered section becomes the containing block for `position: fixed`. While the pointer is **inside** the section, the overlay is clamped to the section card (≈526×180 at 1440px) and the modal box moves; while the pointer is **outside** the section, the overlay is the full viewport (1440×900) and the box is centred (≈560,356) — causing hover flicker if you try to click the far overlay area | Centre `#section-10` before opening; close with the X, the Close button, or a click on the overlay margin inside the section card. `Escape` does **not** close the modal. Under `prefers-reduced-motion: reduce` the transform is gone and the overlay stays viewport-fixed |
| Q2 | 13 (Drag & Drop) | In Chromium, plain `locator.dragTo(target)` did **not** trigger the drop (even after scrolling the section into view); `dragTo(target, { force: true })` and manual `mouse.down` → `mouse.move(..., { steps: 10 })` → `mouse.up` worked. In Firefox and WebKit plain `dragTo` worked | Scroll Section 13 into view first, then use manual mouse drag (most reliable in Chromium) or note the browser difference |
| Q3 | 29 (Resizable) | Chromium and Firefox: dragging the bottom-right corner +80,+40 changes 200×100 → **280×140**. WebKit: the same synthetic mouse drag left the box at 200×100 | In WebKit, assert the CSS (`resize: both`, min sizes) only, or verify manually |
| Q4 | 8 (Table) | Search filters **Name only**, is case-insensitive, but is **not trimmed** (`" AN "` → no match). No match renders one `tbody tr` containing `No matching rows` (colspan 4) — so `tbody tr` count is 1 while `[data-testid^="row-"]` count is 0. Sorting keeps the current page; searching resets to page 1 | Assert row testids or `row-*` count for "no rows", not `tbody tr` count 0 |
| Q5 | 9, 11, 12 | Empty-result messages end with a trailing space in `textContent` (for example prompt accepted empty → `Prompt value: `, empty iframe submit → `Iframe button clicked: `, empty shadow submit → `Submitted: `). `innerText` trims it | `toHaveText` normalises/trims, so `toHaveText("Prompt value:")` passes; use `toContainText` or `textContent` regex if the trailing space matters |
| Q6 | 4 (Dropdowns) | Custom dropdown result starts as `Selected: Choose...` (not `none`), and its toggle text starts as `Choose...` | Initial expected strings differ from the other three selects |
| Q7 | 19 (Scroll) | Default `scrollIntoView()` aligns the target top with the viewport top, hidden under the 65px sticky header; `scrollIntoViewIfNeeded()` keeps it visible | Do not use default `scrollIntoView()` for a "visible to user" assertion |
| Q8 | 12 (Shadow DOM) | The shadow root is attached after hydration (`useEffect`); at the first instant after `domcontentloaded` the host has no shadow root yet | Always use an auto-waiting assertion (for example `await expect(page.locator("#shadow-btn")).toBeVisible()`) before interacting |
| Q9 | 12 (Shadow DOM) | Open shadow DOM **is** pierced by Playwright CSS/text locators (for example `page.locator("#shadow-input")` works once hydrated), but `document.querySelector("#shadow-input")` is `null` and `shadow-host-wrapper.innerText` is `""` | Assert shadow content via locators, not via the wrapper's text |
| Q10 | 23 (Dynamic List) | Empty/whitespace-only input is ignored on Add; added text is trimmed; duplicate texts are allowed; list item `data-testid`s are index-based and re-index after removal; `Enter` in the input does not add | Re-query `list-item-0` after each removal; do not expect stable testids per item |

---

## 2. Assertion Coverage Matrix

Use this table to pick the right section when practising a specific matcher. Every matcher listed exists in Playwright 1.64.1.

### 2.1 Page Assertions

| Assertion | What it proves | Practise on | TC IDs |
|---|---|---|---|
| `toHaveTitle()` | Page title matches exact string or regex | `/practice` page title | TC-X-01 |
| `toHaveURL()` | Current URL matches exact string, regex or hash | `/practice`, sidebar anchor `#section-10`, sidebar anchor `#section-19`, popup `about:blank` | TC-X-01, TC-X-02, TC-S19-03, TC-S20-03 |

### 2.2 Visibility, State and Structure Assertions

| Assertion | What it proves | Practise on (locator) | TC IDs |
|---|---|---|---|
| `toBeVisible()` | Element is attached and CSS-visible | `[data-testid="appears-later"]`, `[data-testid="loaded-message"]`, `[data-testid="modal-box"]`, `[data-testid="hover-submenu"]`, `[data-testid="tooltip-bubble"]`, `[data-testid="revealed-element"]` | TC-S06-02, TC-S07-02, TC-S10-02, TC-S14-02, TC-S15-02, TC-S18-03 |
| `toBeHidden()` | Element is hidden or detached (passes for both) | `[data-testid="appears-later"]` initially, `[data-testid="disappear-btn"]` after click, `[data-testid="modal-overlay"]` before open, `[data-testid="hover-submenu"]`, `[data-testid="tooltip-bubble"]`, `[data-testid="css-hidden-btn"]` | TC-S06-01, TC-S06-04, TC-S10-01, TC-S14-01, TC-S15-01, TC-S18-01 |
| `toBeAttached()` | Element is in the DOM even if not visible | `[data-testid="css-hidden-btn"]`, `[data-testid="hover-submenu"]`, `[data-testid="tooltip-bubble"]` | TC-S14-01, TC-S15-01, TC-S18-01 |
| `not.toBeAttached()` | Element is removed from the DOM | `[data-testid="appears-later"]` before 2s, `[data-testid="disappear-btn"]` after click, `[data-testid="revealed-element"]` before reveal | TC-S06-01, TC-S06-04, TC-S18-02 |
| `toBeEnabled()` | Control is enabled | `[data-testid="form-submit"]`, `[data-testid="next-page-btn"]`, `[data-testid="delayed-enable-btn"]` after timer | TC-S01-01, TC-S02-06, TC-S02-07, TC-S08-02 |
| `toBeDisabled()` | Control is disabled | `[data-testid="disabled-btn"]`, `[data-testid="start-delay-btn"]`, `[data-testid="delayed-enable-btn"]` (initial), `[data-testid="prev-page-btn"]`, `[data-testid="next-page-btn"]` | TC-S02-01, TC-S02-06, TC-S02-07, TC-S08-02, TC-S08-04, TC-S08-09 |
| `toBeEditable()` | Input/textarea is editable | `[data-testid="text-input"]`, `[data-testid="keyboard-input"]`, `[data-testid="date-input"]`, `[data-testid="list-input"]` | TC-S01-03, TC-S23-01, TC-S26-01, TC-S28-01 |
| `toBeChecked()` / `not.toBeChecked()` | Checkbox/radio checked state | `[data-testid="select-all"]`, `check-a/b/c`, `radio-1/2`, `reveal-checkbox` | TC-S03-01, TC-S03-02, TC-S03-03, TC-S03-05, TC-S03-06 |
| `toBeFocused()` | Element currently has keyboard focus | `[data-testid="keyboard-input"]`, `[data-testid="slider-input"]` after `Tab` | TC-S26-02, TC-S26-07 |
| `toBeEmpty()` | Input/textarea has empty value, or container has no text/children | `[data-testid="injected-list"]` before load, `iframe-result`, shadow `#shadow-result`, `[data-testid="dynamic-list"]` after removing all | TC-S06-01, TC-S11-02, TC-S12-01, TC-S23-07 |
| `toHaveCount()` | Locator resolves to exact number of elements | `[data-testid="injected-list"] li`, `[data-testid="dynamic-list"] li`, `[data-testid="table-body"] tr`, `[data-testid="appears-later"]` | TC-S06-01, TC-S06-07, TC-S08-01, TC-S18-02, TC-S23-06 |
| `toBeInViewport()` | Element intersects the viewport (CSS visibility is not enough) | `[data-testid="scroll-target"]` before/after scrolling, `[data-testid="tooltip-bubble"]` while shown | TC-S19-01, TC-S19-02, TC-S15-02 |

### 2.3 Content, Value, Attribute and ARIA Assertions

| Assertion | What it proves | Practise on (locator) | TC IDs |
|---|---|---|---|
| `toHaveText()` (string) | Exact normalised text of element | `single-click-result`, `radio-result`, `custom-dropdown-result`, `counter-result`, `page-indicator`, `alert-result`, `drop-result`, `auth-dashboard`, `network-result`, `date-result` | TC-S02-02, TC-S03-05, TC-S04-06, TC-S06-02, TC-S08-02, TC-S09-02, TC-S13-02, TC-S21-02, TC-S24-03, TC-S28-02 |
| `toHaveText()` (array) | Every matched element's text, in order | `row-anita td`, `injected-list li`, `hover-submenu li`, `dom-parent-2 li`, `thead th` | TC-S06-07, TC-S08-01, TC-S08-02, TC-S14-02, TC-S30-04 |
| `toContainText()` | Text contains substring (or matches regex) | `radio-result` (`Selected:`), `confirm` result (`Confirm result:`), `list-item-*` (`Third item`), `dom-child-1a`, `iframe-result` | TC-S03-05, TC-S09-04, TC-S23-02, TC-S30-02, TC-S11-03 |
| Regex with `toHaveText()` / `toContainText()` | Pattern match while ignoring volatile parts | `page-indicator` (`/Page \d of \d/`), `network-result` (`/^loading\.\.\.$/`), `flaky-result` (`/Success\|Failure/`), `arrow-counter` (`/-?\d+`) | TC-S08-09, TC-S24-02, TC-S25-02, TC-S26-05, TC-X-07 |
| `toHaveValue()` | Current value of input/textarea/select | `text-input`, `standard-select`, `table-search`, `auth-username`, `list-input`, `keyboard-input`, `slider-input`, `date-input` | TC-S01-03, TC-S04-02, TC-S08-08, TC-S21-02, TC-S23-02, TC-S26-02, TC-S27-02, TC-S28-02 |
| `toHaveValues()` | Selected values of a `<select multiple>` | `[data-testid="multi-select"]` | TC-S04-03, TC-S04-04 |
| `toHaveAttribute()` | Attribute exists with value (or matches regex) | inputs' `type`/`name`/`placeholder`, `multi-select[multiple]`, `drag-source[draggable]`, `file-upload[type]`, `css-hidden-btn[style]`, `progress-bar` inner `style`, `[data-css]` | TC-S01-02, TC-S03-07, TC-S05-02, TC-S07-04, TC-S13-01, TC-S16-01, TC-S18-01, TC-S30-01 |
| `toHaveClass()` / `toContainClass()` | Element class attribute matches regex / contains class | `[data-testid="practice-table"]` (`toContainClass("practice-table")`), `[data-testid="modal-box"]` (`toContainClass("w-80")`) | TC-S08-01, TC-S10-02 |
| `toHaveId()` | Element `id` attribute | `xpath-leaf`, `stale-target`, `dom-leaf-1b` | TC-S05-06, TC-S22-01, TC-S30-03 |
| `toHaveCSS()` | Computed CSS value | submenu `display none → block`, tooltip `display none → block` and `pointer-events: none`, hidden button `display: none`, resizable box `resize: both`, `overflow: auto`, `min-width: 120px` | TC-S14-01, TC-S14-02, TC-S15-01, TC-S15-05, TC-S18-01, TC-S29-01 |
| `toHaveAccessibleName()` | Accessible name (usually from `aria-label`) | `relabel-btn` (`Relabel button`), `modal-box` (`Practice modal`), `hover-menu-trigger` (`Hover menu trigger`), `download-btn` (`Download file`) | TC-S02-08, TC-S10-02, TC-S14-05, TC-S17-01 |
| `toHaveRole()` | Explicit/implicit ARIA role | `modal-box` (`dialog`), `tooltip-bubble` (`tooltip`) | TC-S10-02, TC-S15-01 |
| `toHaveJSProperty()` | JavaScript property on element | file input `multiple === false` | TC-S16-01 |
| `not` (negation) | Any matcher can be inverted; web-first `.not` keeps retrying | `not.toHaveText(...)`, `not.toBeVisible()`, `not.toBeInViewport()`, `not.toBeChecked()` | TC-S02-03, TC-S06-05, TC-S08-09, TC-S18-01, TC-S19-01, TC-S24-02 |

### 2.4 Advanced-But-Useful Assertion Techniques (Optional)

| Technique | What it proves | Practise on | TC IDs |
|---|---|---|---|
| `expect.soft()` | Keeps running after a failed assertion and reports all failures at the end | Section 2 initial state / any multi-fact page check | TC-X-05 |
| `expect.poll()` / `expect(fn).toPass()` | Retries a non-locator value or block until it passes | Section 7 `progress-result` → `100%` | TC-X-08 |
| Explicit `{ timeout }` | Shows auto-wait boundaries (expected failure demonstrations) | Section 2 delayed enable, Section 6 `appears-later`, Section 7 `loaded-message`, Section 24 network | TC-S02-07, TC-S06-03, TC-S07-06, TC-S24-04 |

---

---

## 3. Section-Wise Test Cases

Each section starts with the compact verified facts you need; every case uses a fresh page load unless stated otherwise. Assertions are Playwright `expect` matchers (web-first unless marked otherwise).

### Section 1: Basic Form Elements

**Verified facts:** `[data-testid="basic-form"]` (`#basic-form`, aria-label `Basic practice form`, no `required` fields). Fields: `text-input` (type text, name `username`, placeholder `Enter your name`, aria-label `Text input`), `password-input` (type password), `email-input` (type email), `phone-input` (type tel), `textarea-input` (placeholder `Tell us about yourself`, aria-label `Bio textarea`). Buttons: `form-submit` (aria-label `Submit form`), `form-reset` (aria-label `Reset form`). `form-result` starts `Not submitted`; submit → `Form submitted successfully` and values stay; reset → `Form was reset` and values clear. Empty submit also succeeds. Invalid email is blocked natively by the browser (result unchanged).

| TC | Type | Steps | Expected Result / Assertion |
|---|---|---|---|
| TC-S01-01 | Positive / Initial state | Open `/practice`. Locate `form-result` and all five fields. | `form-result` `toHaveText("Not submitted")`. Each field `toBeVisible()`, `toBeEnabled()`, `toBeEditable()`. |
| TC-S01-02 | Positive / Attributes | Assert attributes on the form and fields. | `basic-form` `toHaveAttribute("aria-label", "Basic practice form")`; `text-input` `toHaveAttribute("type", "text")`, `toHaveAttribute("name", "username")`, `toHaveAttribute("placeholder", "Enter your name")`; password type `password`; email type `email`; phone type `tel`; textarea `toHaveAttribute("placeholder", "Tell us about yourself")`. |
| TC-S01-03 | Positive / Fill + submit | Fill `text-input` `Ravi`, `password-input` `secret123`, `email-input` `ravi@example.com`, `phone-input` `9876543210`, `textarea-input` `Hello bio`. Click `form-submit`. | `form-result` `toHaveText("Form submitted successfully")`. Each field still holds its value: `text-input` `toHaveValue("Ravi")` (and still `toBeEditable()`), `email-input` `toHaveValue("ravi@example.com")`, `textarea-input` `toHaveValue("Hello bio")` (values are not cleared on submit). |
| TC-S01-04 | Edge / Empty submit | Click `form-submit` with all fields empty. | Submission is not blocked (no required fields): `form-result` `toHaveText("Form submitted successfully")`; fields remain empty. |
| TC-S01-05 | Positive / Reset | Fill all fields, click `form-submit`, then click `form-reset`. | `form-result` `toHaveText("Form was reset")`; every field cleared: `toHaveValue("")` and `toBeEmpty()` on `text-input` and `textarea-input`. Also verify reset on a fresh page (without submitting) shows `Form was reset`. |
| TC-S01-06 | Negative / Invalid email | Fill `email-input` with `not-an-email` (optionally others), click `form-submit`. | Native validation blocks submit: `form-result` stays `Not submitted` (`toHaveText("Not submitted")`). Optional non-retrying check: `expect(await T("email-input").evaluate(e => e.validity.valid)).toBe(false)` and `validationMessage` mentions `@` (message text is browser-specific). |
| TC-S01-07 | Positive / Accessible names | Locate buttons via role and fields via label. | `getByRole("button", { name: "Submit form" })` visible, `toHaveText("Submit")`; `getByRole("button", { name: "Reset form" })` visible, `toHaveText("Reset")`; `getByLabel("Text input")` count 1; `getByLabel("Bio textarea")` count 1. |
| TC-S01-08 | State / Reset | Fill fields, submit (result success), then `page.reload()`. | After reload: `form-result` `toHaveText("Not submitted")` and all fields `toHaveValue("")`. |

### Section 2: Button Interactions

**Verified facts:** `single-click-btn` → `single-click-result` `No click yet` → `Single clicked!`; `double-click-btn` double-click → `double-click-result` `Not double-clicked` → `Double clicked!` (single click does nothing); `right-click-btn` right click → `right-click-result` `Not right-clicked` → `Right click captured (context menu blocked)`; `disabled-btn` always disabled, text `Always Disabled`; `start-delay-btn` click disables it permanently and starts a 3s timer; `delayed-enable-btn` initially disabled, text `Enables in 3s`, becomes enabled after ~3s with text `Now Enabled`; `relabel-btn` toggles visible text `Original Label` ↔ `Clicked Label` while its aria-label stays `Relabel button`.

| TC | Type | Steps | Expected Result / Assertion |
|---|---|---|---|
| TC-S02-01 | Positive / Initial + disabled | Locate `disabled-btn` and the three result elements. | `disabled-btn` `toBeVisible()`, `toBeDisabled()`, `toHaveText("Always Disabled")`; results initial: `No click yet`, `Not double-clicked`, `Not right-clicked`. |
| TC-S02-02 | Positive / Single click | Click `single-click-btn`. | `single-click-result` `toHaveText("Single clicked!")`. Clicking a second time keeps the same text. |
| TC-S02-03 | Positive / Double click | Assert `double-click-result`, click `double-click-btn` once, then `dblclick()`. | Initially `double-click-result` `not.toHaveText("Double clicked!")` (`toHaveText("Not double-clicked")`); after a single click still `toHaveText("Not double-clicked")`; after `dblclick()` `toHaveText("Double clicked!")`. |
| TC-S02-04 | Positive / Right click | Click `right-click-btn` with `{ button: "right" }`. | `right-click-result` `toHaveText("Right click captured (context menu blocked)")`. No native context menu interrupts the test. |
| TC-S02-05 | Positive / Disabled button | Check state and text of `disabled-btn`; assert the delayed button's starting state. | `disabled-btn` `toBeDisabled()` and `toHaveText("Always Disabled")`; `delayed-enable-btn` initially `toBeDisabled()` and `toHaveText("Enables in 3s")`; `start-delay-btn` initially `toBeEnabled()`. |
| TC-S02-06 | Positive / Delayed enable | Click `start-delay-btn`. Assert both buttons disabled, then wait with web-first assertions. | Immediately: `start-delay-btn` `toBeDisabled()` and `delayed-enable-btn` `toBeDisabled()`. Without manual sleep, `await expect(T("delayed-enable-btn")).toBeEnabled()` passes after ~3s, then `toHaveText("Now Enabled")`; `start-delay-btn` still `toBeDisabled()`. |
| TC-S02-07 | Expected failure demo / Explicit timeout | Fresh page. Immediately assert `await expect(T("delayed-enable-btn")).toBeEnabled({ timeout: 1000 })`. | **Demonstration only — do not keep in a passing suite.** Fails with timeout because the button stays disabled until `start-delay-btn` is clicked and ~3s pass. Shows that `toBeEnabled()` auto-waits only up to the timeout. |
| TC-S02-08 | Positive / Relabel + accessible name | Read `relabel-btn` visible text and accessible name; click twice. | `relabel-btn` `toHaveAccessibleName("Relabel button")`, `toHaveText("Original Label")`; after click `toHaveText("Clicked Label")` and accessible name still `Relabel button`; after second click `toHaveText("Original Label")`. `getByRole("button", { name: "Relabel button" })` count 1; `getByRole("button", { name: "Original Label" })` count 0. |
| TC-S02-09 | State / Reset | Click `single-click-btn`, double-click `double-click-btn`, right-click `right-click-btn`, then reload. | Every result returns to its initial text: `No click yet`, `Not double-clicked`, `Not right-clicked`. |

### Section 3: Checkboxes & Radio Buttons

**Verified facts:** `select-all`, `check-a`, `check-b`, `check-c` checkboxes (all unchecked initially). Checking `select-all` checks all three; unchecking any one unchecks `select-all`; clicking `select-all` while partially selected checks all three; clicking it while all three are checked unchecks all. `radio-1` (value `one`, label Choice One) and `radio-2` (value `two`, label Choice Two) share name `practice-radio`; `radio-result` starts `Selected: none` and becomes `Selected: one` / `Selected: two` (lowercase values). Re-clicking the checked radio keeps it checked. `reveal-checkbox` toggles presence of `revealed-text` (`Hidden text is now visible!`) — the element exists in the DOM only while checked.

| TC | Type | Steps | Expected Result / Assertion |
|---|---|---|---|
| TC-S03-01 | Positive / Initial | Locate all checkboxes, radios and `revealed-text`. | `select-all`, `check-a`, `check-b`, `check-c`, `reveal-checkbox` all `not.toBeChecked()`; `radio-1`, `radio-2` `not.toBeChecked()`; `revealed-text` `toHaveCount(0)`. |
| TC-S03-02 | Positive / Select all | Check `select-all`. | `check-a`, `check-b`, `check-c` and `select-all` are all `toBeChecked()`. |
| TC-S03-03 | Positive / Partial selection | Check `select-all`, then uncheck `check-b`; then click `select-all` again. | After unchecking B: `check-a` and `check-c` `toBeChecked()`, `check-b` `not.toBeChecked()`, `select-all` `not.toBeChecked()`. After clicking `select-all` from the partial state: all three checked and `select-all` `toBeChecked()`. |
| TC-S03-04 | Positive / Uncheck all | With `select-all` checked and all three checked, click `select-all`. | All four checkboxes become unchecked (`not.toBeChecked()`). |
| TC-S03-05 | Positive / Radio selection | Check `radio-1`, then `radio-2`. | After `radio-1`: `radio-1` `toBeChecked()`, `radio-2` `not.toBeChecked()`, `radio-result` `toHaveText("Selected: one")` and `toContainText("Selected:")`. After `radio-2`: `radio-2` `toBeChecked()`, `radio-1` `not.toBeChecked()`, `radio-result` `toHaveText("Selected: two")`. |
| TC-S03-06 | Edge / Radio group + re-click | Check `radio-2`, click `radio-2` again. | `radio-2` stays `toBeChecked()`, `radio-1` `not.toBeChecked()`, `radio-result` stays `toHaveText("Selected: two")`. |
| TC-S03-07 | Positive / Attributes + reveal | Assert radio attributes; check `reveal-checkbox`, then uncheck it. | `radio-1` and `radio-2` both `toHaveAttribute("name", "practice-radio")`, `toHaveAttribute("type", "radio")`. When checked: `revealed-text` count 1, visible, `toHaveText("Hidden text is now visible!")`. After unchecking: `revealed-text` `toHaveCount(0)` / `not.toBeAttached()` (it is removed, not just hidden). |

### Section 4: Dropdowns

**Verified facts:** `standard-select` options (value → label): `""` → `Choose...`, `red` → `Red`, `green` → `Green`, `blue` → `Blue`; `standard-select-result` starts `Selected: none`, shows the lowercase value (`Selected: green`). `multi-select` has `multiple`, options `java` → Java, `python` → Python, `javascript` → JavaScript, `csharp` → C#; `multi-select-result` starts `Selected: none`, shows selected values joined by `, ` in DOM order. `dynamic-select` options `""` → `choose tool…`, `Selenium`, `Playwright`, `Cypress`, `Appium`; initial result `Selected: none`; result uses the selected value/label (`Selected: Playwright`). Custom dropdown: `custom-dropdown-toggle` starts `Choose...`, `custom-dropdown-result` starts `Selected: Choose...`, `custom-dropdown-menu` is absent until the toggle is clicked, options are `custom-option-alpha` / `beta` / `gamma` with labels Alpha / Beta / Gamma; selecting one updates the toggle text and result and removes the menu.

| TC | Type | Steps | Expected Result / Assertion |
|---|---|---|---|
| TC-S04-01 | Positive / Initial select | Inspect `standard-select` options and initial result. | `standard-select` `toHaveValue("")`; `locator("option")` count 4; `standard-select-result` `toHaveText("Selected: none")`. |
| TC-S04-02 | Positive / Single select | Select `green` by value; then select `Red` by label (`{ label: "Red" }`). | After `green`: `standard-select` `toHaveValue("green")`; `standard-select-result` `toHaveText("Selected: green")`. After label `Red`: `toHaveValue("red")`; result `toHaveText("Selected: red")`. |
| TC-S04-03 | Positive / Multi-select | Assert `multi-select` `toHaveAttribute("multiple", "")`; select `["java", "csharp"]`. | `multi-select` `toHaveValues(["java", "csharp"])`; `multi-select-result` `toHaveText("Selected: java, csharp")`. |
| TC-S04-04 | Positive / Multi-select replace | Select `python`, then select `["javascript", "csharp"]`. | After `python`: `toHaveValues(["python"])`, result `Selected: python`. After second selection: `toHaveValues(["javascript", "csharp"])`, result `Selected: javascript, csharp` (previous selection replaced). |
| TC-S04-05 | Positive / Dynamic select | Assert initial dynamic select; select `Playwright`. | Initially `dynamic-select` `toHaveValue("")`, `dynamic-select-result` `toHaveText("Selected: none")`. After selecting `Playwright`: `toHaveValue("Playwright")`, `dynamic-select-result` `toHaveText("Selected: Playwright")`. |
| TC-S04-06 | Positive / Custom dropdown | Assert initial custom dropdown state; click `custom-dropdown-toggle`; read options; click `custom-option-beta`. | Initially toggle `toHaveText("Choose...")`, `custom-dropdown-result` `toHaveText("Selected: Choose...")`, `custom-dropdown-menu` `toHaveCount(0)`. After click: menu visible, `custom-dropdown-menu li` `toHaveText(["Alpha", "Beta", "Gamma"])`, result still `Selected: Choose...`. After choosing Beta: toggle `toHaveText("Beta")`, result `toHaveText("Selected: Beta")`, menu `toHaveCount(0)` (removed from DOM). |
| TC-S04-07 | Edge / Custom dropdown re-open | Choose Beta, re-open menu, choose Alpha. | Menu visible again with 3 options; choosing Alpha updates toggle to `Alpha`, result to `Selected: Alpha`, and removes menu (`toHaveCount(0)`). |
| TC-S04-08 | State / Reset | Change all four selects, then reload. | All reset to initial: `standard-select` `toHaveValue("")` + `Selected: none`; `multi-select` `toHaveValues([])` + `Selected: none`; `dynamic-select` `toHaveValue("")` + `Selected: none`; custom toggle `Choose...`, result `Selected: Choose...`, menu count 0. |

### Section 5: Locator Practice

**Verified facts:** `#locator-by-id` text `Find me by id`; `.locator-by-class` text `Find me by class`; `input[name="locator-name"]` placeholder `find by name attribute`, aria-label `Locator by name`; `[data-testid="locator-by-testid"]` text `Find me by data-testid`; `[aria-label="locator-by-aria"]` text `Find me by aria-label`; an input with placeholder `locator-by-placeholder` and aria-label `Locator by placeholder`; standalone texts `ExactTextTarget` and `This contains PartialMatch inside it`; `[data-css="css-only-target"]` text `Reachable only via [data-css='css-only-target']`; XPath tree `#xpath-grandparent` > `#xpath-parent` > (`#xpath-child-1` text `child 1 (sibling)`, `#xpath-child-2` text `child 2` > `#xpath-leaf` text `leaf node`). `getByLabel("Locator by name")` matches count 1.

| TC | Type | Steps | Expected Result / Assertion |
|---|---|---|---|
| TC-S05-01 | Positive / ID & class | Locate by CSS id and class. | `page.locator("#locator-by-id")` visible, `toHaveId("locator-by-id")`, `toHaveText("Find me by id")`; `.locator-by-class` visible, `toHaveText("Find me by class")`. |
| TC-S05-02 | Positive / Attributes & testid | Locate by `data-testid`, `name`, `aria-label`. | `getByTestId("locator-by-testid")` `toHaveText("Find me by data-testid")`; `input[name="locator-name"]` visible, `toHaveAttribute("name", "locator-name")`, `toHaveAttribute("placeholder", "find by name attribute")`, `toHaveAttribute("aria-label", "Locator by name")`; `[aria-label="locator-by-aria"]` `toHaveText("Find me by aria-label")`; `[data-css="css-only-target"]` later in TC-S05-04. |
| TC-S05-03 | Positive / Text vs partial | Locate exact and partial texts. | `getByText("ExactTextTarget", { exact: true })` count 1, visible, `toHaveText("ExactTextTarget")`; `getByText("PartialMatch")` count 1 and `toHaveText("This contains PartialMatch inside it")`. |
| TC-S05-04 | Positive / CSS attribute hook | Locate via custom `data-css` attribute. | `page.locator('[data-css="css-only-target"]')` visible, `toHaveText("Reachable only via [data-css='css-only-target']")`. |
| TC-S05-05 | Positive / XPath | Use XPath selector `xpath=//*[@id="xpath-leaf"]`. | Locator count 1, visible, `toHaveText("leaf node")`; `#xpath-parent` visible; `#xpath-child-1` `toHaveText("child 1 (sibling)")`; `#xpath-child-2` `toContainText("child 2")`. |
| TC-S05-06 | Positive / IDs & hierarchy | Assert IDs across the tree with CSS locators. | `page.locator("#xpath-leaf")` `toHaveId("xpath-leaf")`, `toHaveText("leaf node")`; `#xpath-child-2 #xpath-leaf` count 1; `#xpath-grandparent` visible and `toContainText("child 1 (sibling)")`. |
| TC-S05-07 | Positive / Label & placeholder | Use `getByLabel` and `getByPlaceholder`; fill the name input. | `getByLabel("Locator by name")` count 1, `toHaveValue("")`; `getByPlaceholder("find by name attribute")` count 1; `getByLabel("Locator by placeholder")` count 1. Fill via `getByLabel("Locator by name")` with `practice` → `toHaveValue("practice")`, and `getByPlaceholder("find by name attribute")` `toHaveValue("practice")`. |

### Section 6: Dynamic Content

**Verified facts:** At load `appears-later` is **not in the DOM**; after ~2s it appears with text `I appeared after 2 seconds`. `disappear-btn` is visible with text `Click to make me disappear` (aria-label `Disappear button`); clicking removes it from the DOM. `changing-text` starts `Original text`; clicking `change-text-btn` makes it `Text has changed!`. `counter-result` starts `Counter: 0`; each click on `increment-btn` adds 1. `injected-list` is an attached empty `ul` initially; clicking `load-content-btn` fills it with 3 `li`: `Injected item 1`, `Injected item 2`, `Injected item 3`; clicking again keeps exactly 3.

| TC | Type | Steps | Expected Result / Assertion |
|---|---|---|---|
| TC-S06-01 | Positive / Initial absence | On load assert `appears-later` and `injected-list` state. | `appears-later` `not.toBeAttached()`, `toBeHidden()`, `toHaveCount(0)`; `injected-list` attached, `toBeEmpty()`, `locator("li")` `toHaveCount(0)`. |
| TC-S06-02 | Positive / Auto-wait appears | Do not sleep; directly assert `appears-later` visible, then its text. | `await expect(T("appears-later")).toBeVisible()` passes after ~2s (default timeout); `toHaveText("I appeared after 2 seconds")`; `toHaveCount(1)`. |
| TC-S06-03 | Expected failure demo / Explicit timeout | Fresh page. Immediately assert `await expect(T("appears-later")).toBeVisible({ timeout: 1000 })`. | **Demonstration only — do not keep in a passing suite.** Fails after 1s because the element appears only after ~2s. Shows the boundary of `toBeVisible` auto-waiting. |
| TC-S06-04 | Positive / Disappear | Assert `disappear-btn` visible, then click it. | Before: visible, `toHaveText("Click to make me disappear")`. After: `disappear-btn` `not.toBeAttached()`, `toBeHidden()`, `toHaveCount(0)`. |
| TC-S06-05 | Positive / Text change + negation | Assert `changing-text` initial text; click `change-text-btn`. | Before: `toHaveText("Original text")`. After: `not.toHaveText("Original text")` and `toHaveText("Text has changed!")`. |
| TC-S06-06 | Positive / Counter | Assert `counter-result`; click `increment-btn` three times. | Initially `toHaveText("Counter: 0")`; after 3 clicks `toHaveText("Counter: 3")`; `toHaveText(/^Counter: \d+$/)` holds throughout. |
| TC-S06-07 | Positive / Load content | Click `load-content-btn`; assert list; click again. | `injected-list li` `toHaveCount(3)` and `toHaveText(["Injected item 1", "Injected item 2", "Injected item 3"])`. After a second click: still `toHaveCount(3)` with the same texts (no duplicates). |

### Section 7: Waits & Timing

**Verified facts:** At load `spinner` is visible with text `Loading spinner...`; after ~2s the spinner is removed and `loaded-message` appears with text `Loaded`. `delayed-text` starts `Waiting...` and becomes `Delayed text appeared` after ~1.5s. `progress-result` starts at `0%` and rises by 10% every 300ms until `100%` (~3s); the inner `div` of `progress-bar` carries an inline `style="width: N%"`. `ajax-result` starts `No request sent`; clicking `ajax-btn` shows `Loading...` immediately and `AJAX result received` after ~1.5s; clicking again repeats the cycle.

| TC | Type | Steps | Expected Result / Assertion |
|---|---|---|---|
| TC-S07-01 | Positive / Initial state | On load inspect spinner, delayed text, progress and AJAX result. | `spinner` `toBeVisible()`, `toHaveText("Loading spinner...")`; `delayed-text` `toHaveText("Waiting...")`; `ajax-result` `toHaveText("No request sent")`; `progress-result` `toHaveText(/^\d+%$/)` (it advances quickly, so avoid asserting exact `0%`). |
| TC-S07-02 | Positive / Spinner → Loaded | Without sleeping, assert `loaded-message` visible with text, then spinner gone. | `await expect(T("loaded-message")).toBeVisible()` passes after ~2s; `toHaveText("Loaded")`; `spinner` `toBeHidden()` / `toHaveCount(0)` (removed from DOM). |
| TC-S07-03 | Positive / Delayed text | Without sleeping, assert `delayed-text` changes. | `await expect(T("delayed-text")).toHaveText("Delayed text appeared")` passes after ~1.5s; also `not.toHaveText("Waiting...")`. |
| TC-S07-04 | Positive / Progress bar | Assert inner bar style attribute; wait for completion. | `progress-bar div` `toHaveAttribute("style", /width:\s*\d+%/)`; `await expect(T("progress-result")).toHaveText("100%")` passes in ~3s (if CI is slow, give this assertion `{ timeout: 10000 }` as headroom); inner bar then `toHaveAttribute("style", /width:\s*100%/)`. |
| TC-S07-05 | Positive / AJAX flow | Assert initial AJAX result; click `ajax-btn`. | Before: `No request sent`. Right after click: `toHaveText("Loading...")`. Then, with auto-wait: `toHaveText("AJAX result received")`. |
| TC-S07-06 | Expected failure demo / Explicit timeout | Fresh page. Immediately assert `await expect(T("loaded-message")).toBeVisible({ timeout: 500 })`. | **Demonstration only — do not keep in a passing suite.** Fails because `loaded-message` appears only after ~2s. Shows how a too-short `{ timeout }` breaks an otherwise valid auto-waiting assertion. |
| TC-S07-07 | Positive / Negation + repeat AJAX | Click `ajax-btn`; after it finishes, click again. | First cycle: `not.toHaveText("Loading...")` retries until result arrives, then `toHaveText("AJAX result received")`. Second click: `Loading...` again, then `AJAX result received` again. |

### Section 8: Table Automation

**Verified facts:** `[data-testid="practice-table"]` (`#practice-table`, classes include `practice-table`). Headers: Name, Department, Role, Salary. 8 rows, 3 per page, testids `row-anita`, `row-bharath`, `row-chitra`, `row-deepak`, `row-esha`, `row-farhan`, `row-gita`, `row-harish`. Default order (ascending name): Anita/QA/SDET/`12,00,000`; Bharath/Engineering/Backend/`15,00,000`; Chitra/QA/Lead/`18,00,000`; Deepak/DevOps/SRE/`16,00,000`; Esha/Engineering/Frontend/`14,00,000`; Farhan/QA/Manual/`9,00,000`; Gita/Product/PM/`17,00,000`; Harish/DevOps/Platform/`15,50,000`. Pages: 1 = Anita/Bharath/Chitra, 2 = Deepak/Esha/Farhan, 3 = Gita/Harish (2 rows). `page-indicator` = `Page 1 of 3` … `Page 3 of 3`. `prev-page-btn` disabled on page 1, `next-page-btn` disabled on page 3. Sorting toggles `sort-name-btn` text `Sort Name (asc)` ↔ `Sort Name (desc)` and **keeps the current page**; desc order: Harish, Gita, Farhan, Esha, Deepak, Chitra, Bharath, Anita. `table-search` (placeholder `Filter by name`) filters Name only, case-insensitively, **without trimming**, resets to page 1, and when nothing matches renders one body row `No matching rows` (colspan 4) with zero `row-*` testids and both pager buttons disabled.

| TC | Type | Steps | Expected Result / Assertion |
|---|---|---|---|
| TC-S08-01 | Positive / Structure + page 1 | Assert table classes, headers, page 1 rows and indicator. | `practice-table` `toContainClass("practice-table")`; `thead th` `toHaveText(["Name", "Department", "Role", "Salary"])`; `row-anita td` `toHaveText(["Anita", "QA", "SDET", "12,00,000"])`; `tbody tr` `toHaveCount(3)`; `row-anita`, `row-bharath`, `row-chitra` visible; `page-indicator` `toHaveText("Page 1 of 3")`. |
| TC-S08-02 | Positive / Next page | Assert pager states; click `next-page-btn` twice. | Page 1: `prev-page-btn` `toBeDisabled()`, `next-page-btn` `toBeEnabled()`. Page 2: indicator `Page 2 of 3`, rows Deepak/Esha/Farhan (`row-deepak td` `toHaveText(["Deepak", "DevOps", "SRE", "16,00,000"])`), both pager buttons enabled. Page 3: indicator `Page 3 of 3`, rows Gita/Harish only (`tbody tr` count 2), `next-page-btn` `toBeDisabled()`. |
| TC-S08-03 | Positive / Previous page | From page 3 click `prev-page-btn` twice. | Page 2 indicator `Page 2 of 3` with Deepak/Esha/Farhan; page 1 indicator `Page 1 of 3` with Anita/Bharath/Chitra; `prev-page-btn` disabled again. |
| TC-S08-04 | Positive / Boundary buttons | Check pager boundaries on first and last page. | Page 1: `prev-page-btn` `toBeDisabled()`, `next-page-btn` `toBeEnabled()`. Page 3: `prev-page-btn` `toBeEnabled()`, `next-page-btn` `toBeDisabled()`. |
| TC-S08-05 | Positive / Sort descending | Click `sort-name-btn`; read page 1; click `next-page-btn` twice. | Button label `toHaveText("Sort Name (desc)")`; indicator still `Page 1 of 3`. Desc page 1 first cells `toHaveText(["Harish", "Gita", "Farhan"])`; desc page 2 `["Esha", "Deepak", "Chitra"]`; desc page 3 `["Bharath", "Anita"]` (`tbody tr` count 2). |
| TC-S08-06 | Positive / Sort keeps current page | Go to page 2; click `sort-name-btn`; click it again. | After first click: label `Sort Name (desc)`, indicator stays `Page 2 of 3`, first cells `["Esha", "Deepak", "Chitra"]`. After second click: label `Sort Name (asc)`, indicator stays `Page 2 of 3`, first cells `["Deepak", "Esha", "Farhan"]`. |
| TC-S08-07 | Positive / Search name match | Fill `table-search` with `an`. | `row-*` count 2; `row-anita` and `row-farhan` visible; `row-bharath` count 0; `page-indicator` `toHaveText("Page 1 of 1")`; both pager buttons disabled. |
| TC-S08-08 | Positive / Case-insensitive, not trimmed | Fill `table-search` with `AN`; then ` AN `. | `AN` matches case-insensitively: `row-anita` and `row-farhan` visible, `row-*` count 2. ` AN ` matches nothing because input is not trimmed: `table-search` `toHaveValue(" AN ")`, `row-*` count 0, `tbody` `toContainText("No matching rows")`, indicator `Page 1 of 1`. |
| TC-S08-09 | Negative / No match details | Fill `table-search` with `zzz`. | `row-*` `toHaveCount(0)`; `tbody tr` `toHaveCount(1)` and `toHaveText("No matching rows")`; `prev-page-btn` and `next-page-btn` `toBeDisabled()`; `page-indicator` `toHaveText(/^Page 1 of 1$/)` and `not.toHaveText("Page 1 of 3")`. |
| TC-S08-10 | Positive / Search resets to page 1 | Go to page 3, then fill `table-search` with `a`. | All 8 rows match the letter `a`: indicator resets to `Page 1 of 3`; page 1 first cells `["Anita", "Bharath", "Chitra"]`; `next-page-btn` enabled. |
| TC-S08-11 | Negative / Search is Name-only | Fill `qa`; then `SDET`; then `Anita`. | `qa` (Department) → `row-*` count 0, `No matching rows`, `Page 1 of 1`. `SDET` (Role) → same no-match state. `Anita` → `row-anita` visible, `row-*` count 1, `Page 1 of 1`. |
| TC-S08-12 | Positive / Clear search | Fill `an` (2 matches), then clear to `""`. | After clearing: `row-*` count 3 on page 1; `page-indicator` `Page 1 of 3`; page 1 first cells `["Anita", "Bharath", "Chitra"]`; `next-page-btn` enabled. |
| TC-S08-13 | State / Reset | Sort descending, search `an`, reload. | After reload: `sort-name-btn` `Sort Name (asc)`; `table-search` `toHaveValue("")`; `page-indicator` `Page 1 of 3`; page 1 first cells `["Anita", "Bharath", "Chitra"]`. |

### Section 9: Alerts, Confirm & Prompt

**Verified facts:** `alert-result` starts `No interaction yet` and is the single output for all three dialogs. `alert-btn` opens an `alert` with message `This is a practice alert`; after dismissal result is `Alert was shown and dismissed`. `confirm-btn` opens a `confirm` with `Do you confirm this action?`; accept → `Confirm result: OK`, dismiss → `Confirm result: Cancel`. `prompt-btn` opens a `prompt` `Enter a value:` with default `""`; accept `Ravi` → `Prompt value: Ravi`; accept empty → `innerText` `Prompt value:` (`textContent` is `Prompt value: ` with a trailing space); dismiss → `Prompt value: (cancelled)`. Unhandled dialogs are auto-dismissed by Playwright (alert still sets the alert result; confirm becomes `Cancel`). Dialog messages never appear in the page DOM.

> Register `page.once("dialog", async dialog => { … })` before clicking the trigger; in the handler assert `dialog.type()`, `dialog.message()` / `dialog.defaultValue()` and then `accept()` or `dismiss()`.

| TC | Type | Steps | Expected Result / Assertion |
|---|---|---|---|
| TC-S09-01 | Positive / Initial | Inspect `alert-result`. | `alert-result` `toHaveText("No interaction yet")`. |
| TC-S09-02 | Positive / Alert handled | Register a `dialog` handler that checks and accepts; click `alert-btn`. | Handler sees `dialog.type() === "alert"`, `dialog.message() === "This is a practice alert"`. `alert-result` `toHaveText("Alert was shown and dismissed")`. |
| TC-S09-03 | Positive / Unhandled alert | No dialog listener; click `alert-btn`. | Playwright auto-dismisses the alert; `alert-result` `toHaveText("Alert was shown and dismissed")`. No hang. |
| TC-S09-04 | Positive / Confirm accept | Handler checks type `confirm` and message, calls `accept()`; click `confirm-btn`. | `alert-result` `toHaveText("Confirm result: OK")` and `toContainText("Confirm")`. |
| TC-S09-05 | Positive / Confirm dismiss | Handler calls `dismiss()`; click `confirm-btn`. Also repeat with no listener. | With `dismiss()`: `alert-result` `toHaveText("Confirm result: Cancel")`. With no listener (auto-dismiss): same `Confirm result: Cancel`. |
| TC-S09-06 | Positive / Prompt with value | Handler checks type `prompt`, message `Enter a value:`, `defaultValue() === ""`; calls `accept("Ravi")`; click `prompt-btn`. | `alert-result` `toHaveText("Prompt value: Ravi")`. |
| TC-S09-07 | Edge / Prompt accepted empty | Handler calls `accept()` with no value; click `prompt-btn`. | `alert-result` `toHaveText("Prompt value:")` (innerText trims the trailing space); `toContainText("Prompt value:")`. Optional: `expect(await T("alert-result").textContent()).toMatch(/^Prompt value: ?$/)` — trailing space is browser/textContent detail. |
| TC-S09-08 | Positive / Prompt dismissed | Handler calls `dismiss()`; click `prompt-btn`. | `alert-result` `toHaveText("Prompt value: (cancelled)")`. |
| TC-S09-09 | State / Sequential dialogs | Auto-dismiss alert (click `alert-btn`), dismiss confirm (click `confirm-btn`), accept prompt with `QA` (click `prompt-btn`). | Same `alert-result` updates each time: `Alert was shown and dismissed` → `Confirm result: Cancel` → `Prompt value: QA`. |

### Section 10: Modals

**Verified facts:** `open-modal-btn` opens `#modal-overlay` (aria-label `Modal overlay`) containing `#modal-box` (role `dialog`, aria-label `Practice modal`, classes include `card relative w-80 bg-white`) with `h3` `Practice Modal`, paragraph `This is a modal dialog. Click the overlay, the X, or Close.`, close button `modal-x` (`×`, aria-label `Close modal X`) and `modal-close-btn` (`Close`, aria-label `Close modal`). Closing unmounts overlay and box. X, Close and a click on the overlay close it; click inside the box does not; **Escape does not close it**. **Quirk Q1:** `.practice-section:hover` applies `transform: translateY(-3px)`, which makes a hovered section the containing block for `position: fixed`. While the pointer is over the section, the overlay is clamped to the section card (≈526×180) and the box shifts; away from the section the overlay is the full viewport (1440×900) and the box is centred. This causes instability/flicker if you click distant overlay areas. **Workaround used in these cases:** scroll section 10 to the centre (`element.scrollIntoView({ block: "center" })`), wait ~300ms for the hover transition, then open and use the X, Close, or `modal-overlay.click({ position: { x: 10, y: 10 } })`. Under `prefers-reduced-motion: reduce` the transform is disabled.

| TC | Type | Steps | Expected Result / Assertion |
|---|---|---|---|
| TC-S10-01 | Positive / Initially closed | On load inspect `modal-overlay` and `modal-box`. | `modal-overlay` `toBeHidden()`, `not.toBeAttached()`, `toHaveCount(0)`; `modal-box` `toHaveCount(0)`. |
| TC-S10-02 | Positive / Open + modal assertions | Centre section 10, wait ~300ms, click `open-modal-btn`. | `modal-overlay` `toBeVisible()`; `modal-box` `toBeVisible()`, `toHaveRole("dialog")`, `toHaveAccessibleName("Practice modal")`, `toContainClass("w-80")`; `modal-box` `toContainText("This is a modal dialog. Click the overlay, the X, or Close.")`; `getByRole("heading", { name: "Practice Modal", level: 3 })` count 1; `getByRole("dialog", { name: "Practice modal" })` count 1. |
| TC-S10-03 | Positive / Close with X | Open modal, click `modal-x`. | `modal-overlay` `toHaveCount(0)` / `not.toBeAttached()`; `modal-box` count 0. |
| TC-S10-04 | Positive / Close with Close button | Open modal, click `getByRole("button", { name: "Close modal", exact: true })`. | Overlay and box count 0 (closed). |
| TC-S10-05 | Positive / Close via overlay click | Open modal; click `modal-overlay` with `{ position: { x: 10, y: 10 } }`. | Overlay and box count 0. (This position is inside the card-clamped overlay; do not rely on far-corner viewport clicks.) |
| TC-S10-06 | Negative / Inside click does not close | Open modal, click inside `modal-box` (for example `{ position: { x: 20, y: 20 } }`), assert still open, then close with Close. | After inside click: `modal-overlay` `toBeVisible()`, count 1; `modal-box` visible. After Close: counts 0. |
| TC-S10-07 | Negative / Escape does not close | Open modal, press `Escape`, assert still open, then close with `modal-x`. | After Escape: `modal-overlay` `toBeVisible()` and `modal-box` `toBeVisible()` (count 1). After X: closed (count 0). |
| TC-S10-08 | Positive / Strict-mode accessible names | Open modal; assert roles and names. | `getByRole("dialog", { name: "Practice modal" })` count 1; `modal-x` `toHaveAccessibleName("Close modal X")`; `modal-close-btn` `toHaveAccessibleName("Close modal")`; `getByRole("button", { name: "Close modal", exact: true })` count 1; `getByRole("button", { name: "Close modal X" })` count 1; `getByRole("button", { name: /Close modal/ })` count 2 (so an action with that regex in strict mode would throw — use exact or `.first()`/nth); `modal-overlay` `toHaveAttribute("aria-label", "Modal overlay")`. |
| TC-S10-09 | State / Repeated open-close + reload | Open → close via X; open → close via Close; open → close via overlay; open → press Escape (still open) → close via Close; open again → reload. | Each close path leaves overlay count 0 and each open brings it back (count 1); Escape leaves it open; after reload `modal-overlay` `toHaveCount(0)`. |

### Section 11: iFrame

**Verified facts:** `[data-testid="practice-iframe"]` has title `practice-iframe`, aria-label `Practice iframe`, height 160 and a `srcdoc` document (`about:srcdoc`). Access content only through `page.frameLocator('[data-testid="practice-iframe"]')`. Inside: label `Inside iframe` for `#iframe-input` (placeholder `type in iframe`), button `#iframe-btn` text `Submit`, output `#iframe-result` starts empty. Submit with a value → `Iframe button clicked: <value>`; submit empty → `innerText` is `Iframe button clicked:` while `textContent` is `Iframe button clicked: ` (trailing space). Top-level `getByTestId("iframe-input")` count 0 (frame content is not in the main document).

| TC | Type | Steps | Expected Result / Assertion |
|---|---|---|---|
| TC-S11-01 | Positive / Frame attributes & content | Assert iframe attributes; inspect content via `frameLocator`. | Iframe `toHaveAttribute("title", "practice-iframe")`, `toHaveAttribute("aria-label", "Practice iframe")`; frame `body` `toContainText("Inside iframe")`; frame `#iframe-btn` `toHaveText("Submit")`; frame `#iframe-input` `toHaveAttribute("placeholder", "type in iframe")`, visible, editable. |
| TC-S11-02 | Positive / Submit inside frame | Assert frame `#iframe-result` empty; fill `#iframe-input` `Hello Frame`; click `#iframe-btn`. | Before: `#iframe-result` `toBeEmpty()`. After: `toHaveText("Iframe button clicked: Hello Frame")`. |
| TC-S11-03 | Edge / Empty submit | With input empty, click `#iframe-btn`. Then fill `A` and submit. | Empty: `#iframe-result` `toContainText("Iframe button clicked:")` and `toHaveText("Iframe button clicked:")` (innerText trimmed; textContent has a trailing space). After filling `A`: `toHaveText("Iframe button clicked: A")`. |
| TC-S11-04 | Positive / Frame scoping | Assert main page cannot see frame elements; locate inside frame via role. | `page.getByTestId("iframe-input")` count 0; `page.locator("#iframe-result")` count 0; `page.locator("#iframe-btn")` count 0. Inside `frameLocator`: `getByRole("button", { name: "Submit" })` count 1; `#iframe-result` count 1. |
| TC-S11-05 | State / Reset on reload | Fill `Temp` and submit; reload page. | After reload inside frame: `#iframe-result` `toBeEmpty()`; `#iframe-input` `toHaveValue("")`; submitting `Again` works → `Iframe button clicked: Again`. |

### Section 12: Shadow DOM

**Verified facts:** `[data-testid="shadow-host-wrapper"]` contains `<practice-shadow-box>`. The custom element is defined after hydration in a `useEffect` and attaches an **open** shadow root (so at the first instant after `domcontentloaded` it may not exist yet — always await a shadow locator first). Inside the shadow root: `<label for="shadow-input">Shadow DOM input</label>`, `#shadow-input` (placeholder `type inside shadow root`), `#shadow-btn` (`Shadow Submit`), `#shadow-result` (starts empty). Clicking with a value → `Submitted: <value>`; empty submit → innerText `Submitted:` (textContent `Submitted: `). After hydration, `page.locator("#shadow-input")`, `#shadow-btn`, `#shadow-result` pierce the open shadow root, while `document.querySelector("#shadow-input")` is `null` and the light-DOM wrapper's `innerText` is `""`.

| TC | Type | Steps | Expected Result / Assertion |
|---|---|---|---|
| TC-S12-01 | Positive / Hydration + initial | On load, first await `#shadow-input` visible (auto-waits for hydration); assert host, label, placeholder and empty result. | `practice-shadow-box` visible; `#shadow-input` `toBeVisible()`, `toHaveAttribute("placeholder", "type inside shadow root")`; `practice-shadow-box label` `toHaveText("Shadow DOM input")`; `#shadow-btn` `toHaveText("Shadow Submit")`; `#shadow-result` `toBeEmpty()`. |
| TC-S12-02 | Positive / Submit value | Fill `#shadow-input` with `Shadow value`; click `#shadow-btn`. | `#shadow-result` `toHaveText("Submitted: Shadow value")`; `#shadow-input` `toHaveValue("Shadow value")`. |
| TC-S12-03 | Edge / Empty submit | Click `#shadow-btn` with empty input; then fill `X` and submit. | Empty: `#shadow-result` `toHaveText("Submitted:")` and `toContainText("Submitted:")` (textContent ends with a space). After `X`: `toHaveText("Submitted: X")`. |
| TC-S12-04 | Negative / Light DOM cannot see it | Assert wrapper light-DOM text and plain `document.querySelector`. | `expect(await T("shadow-host-wrapper").innerText()).toBe("")`; `expect(await page.evaluate(() => document.querySelector("#shadow-input"))).toBeNull()`; meanwhile `page.locator("#shadow-btn")` is visible (Playwright pierces shadow DOM). |
| TC-S12-05 | State / Reload re-hydrates + resets | Fill `A` and submit; reload; await shadow input; then fill `B` and submit. | After reload: `#shadow-input` visible with `toHaveValue("")`; `#shadow-result` `toBeEmpty()`; after submitting `B`: `toHaveText("Submitted: B")`. |

### Section 13: Drag & Drop

**Verified facts:** `drag-source` text `Drag me`, `draggable="true"`; `drop-zone` text `Drop here`; `drop-result` starts `Nothing dropped` and becomes `Item dropped successfully` after a successful drop. **Quirk Q2:** in Chromium plain `locator.dragTo(target)` did not trigger the drop (even after scrolling); `dragTo(target, { force: true })` and a manual mouse drag (`mouse.move` → `down` → `move(..., { steps: 10 })` → `up`) worked. In Firefox and WebKit plain `dragTo` worked. Always scroll `#section-13` into view and wait ~300–500ms first; hover on sections applies a short transform transition.

| TC | Type | Steps | Expected Result / Assertion |
|---|---|---|---|
| TC-S13-01 | Positive / Initial + attributes | On load inspect source, zone and result. | `drag-source` visible, `toHaveText("Drag me")`, `toHaveAttribute("draggable", "true")`; `drop-zone` visible, `toHaveText("Drop here")`; `drop-result` `toHaveText("Nothing dropped")` and `not.toHaveText("Item dropped successfully")`. |
| TC-S13-02 | Positive / Manual mouse drag | Scroll `#section-13` into view, wait ~500ms; read bounding boxes; `mouse.move` to source centre, `mouse.down()`, `mouse.move` to drop-zone centre `{ steps: 10 }`, short pause, `mouse.up()`. | `drop-result` `toHaveText("Item dropped successfully")`. |
| TC-S13-03 | Positive / `dragTo` with force | Scroll section into view and wait; `await T("drag-source").dragTo(T("drop-zone"), { force: true, timeout: 5000 })`. | `drop-result` `toHaveText("Item dropped successfully")`. (Chromium workaround; in Firefox/WebKit plain `dragTo(T("drop-zone"))` without `force` works too.) |
| TC-S13-04 | Edge / Repeat drop | Perform a successful drop, then perform the drag again. | `drop-result` stays `toHaveText("Item dropped successfully")`; no error or duplicate state. |
| TC-S13-05 | State / Reset | After a successful drop, reload. | `drop-result` returns to `toHaveText("Nothing dropped")`. |

### Section 14: Hover Menu

**Verified facts:** `hover-menu-trigger` button text `Hover me`, aria-label `Hover menu trigger`. `hover-submenu` is a `ul` (aria-label `Hover submenu`) that is **always attached** (`count` 1) and hidden by CSS (`display: none`) until hovered. Hovering the trigger makes it visible (`display: block`) with items `submenu-item-1`, `submenu-item-2`, `submenu-item-3` (texts `Submenu item 1`, `Submenu item 2`, `Submenu item 3`). Moving the pointer into the submenu keeps it visible; clicking an item keeps it visible (no handler); moving the pointer away hides it again. Centre `#section-14` and wait ~300ms before hovering (section hover transform).

| TC | Type | Steps | Expected Result / Assertion |
|---|---|---|---|
| TC-S14-01 | Positive / Initial hidden but attached | On load inspect `hover-submenu` and trigger. | `hover-submenu` `toBeAttached()`, `toBeHidden()`, `not.toBeVisible()`, `toHaveCSS("display", "none")`; `hover-menu-trigger` `toBeVisible()`, `toHaveText("Hover me")`. |
| TC-S14-02 | Positive / Hover shows menu | Centre section; hover `hover-menu-trigger`. | `hover-submenu` `toBeVisible()`, `toHaveCSS("display", "block")`; `hover-submenu li` `toHaveText(["Submenu item 1", "Submenu item 2", "Submenu item 3"])`; `submenu-item-1/2/3` all visible. |
| TC-S14-03 | Positive / Move into submenu | Hover trigger, then `mouse.move` into the submenu (e.g. centre of `submenu-item-2`) with `{ steps: 5 }`. | `hover-submenu` remains `toBeVisible()` after the move; `submenu-item-2` visible. |
| TC-S14-04 | Positive / Click item keeps open, leave hides | Hover trigger, click `submenu-item-2`, assert visible, then move pointer away. | After click: `hover-submenu` still `toBeVisible()` and `submenu-item-2` `toHaveText("Submenu item 2")`. After moving away: `hover-submenu` `toBeHidden()`. |
| TC-S14-05 | Positive / Leave hides + accessible name | Hover trigger (menu visible), move pointer away to e.g. `(700, 800)`, assert hidden; also check accessible name. | After moving away: `hover-submenu` `toBeHidden()`, `not.toBeVisible()`, `toHaveCSS("display", "none")`. `hover-menu-trigger` `toHaveAccessibleName("Hover menu trigger")`, `hover-submenu` `toHaveAttribute("aria-label", "Hover submenu")`. |
| TC-S14-06 | State / Repeat + reload | Hover → visible; move away → hidden; hover again → visible; reload. | Visibility toggles visible → hidden → visible; after reload `hover-submenu` is attached but hidden (`display: none`). |

### Section 15: Tooltip

**Verified facts:** `tooltip-trigger` is a span with text `Hover for tooltip` and aria-label `Tooltip trigger`. `tooltip-bubble` is always attached (`count` 1), has `role="tooltip"`, text `This is the tooltip text`, starts hidden (`display: none`) and has `pointer-events: none`. On hovering the trigger it becomes visible (`display: block`), is in the viewport, sits above the trigger (bottom edge ≈11px above trigger top; left edge aligned with trigger left, same x at 1440px). Moving the pointer away hides it again. Centre `#section-15` and wait ~300ms before hovering.

| TC | Type | Steps | Expected Result / Assertion |
|---|---|---|---|
| TC-S15-01 | Positive / Initial hidden + role | On load inspect bubble and trigger. | `tooltip-bubble` `toBeAttached()`, `toBeHidden()`, `not.toBeVisible()`, `toHaveCSS("display", "none")`, `toHaveRole("tooltip")`, `toHaveText("This is the tooltip text")`; `tooltip-trigger` visible, `toHaveText("Hover for tooltip")`. |
| TC-S15-02 | Positive / Hover shows tooltip | Centre section; hover `tooltip-trigger`. | `tooltip-bubble` `toBeVisible()`, `toBeInViewport()`, `toHaveCSS("display", "block")`, `toHaveText("This is the tooltip text")`; trigger `toHaveAccessibleName("Tooltip trigger")`. |
| TC-S15-03 | Positive / Position above trigger | Hover trigger; read `boundingBox()` of bubble and trigger. | `expect(bubble.y + bubble.height).toBeLessThanOrEqual(trigger.y)`; `expect(Math.abs(bubble.x - trigger.x)).toBeLessThanOrEqual(2)`. Do not hard-code the exact gap (≈11px) or pixel coordinates. |
| TC-S15-04 | Positive / Mouse away hides | Hover trigger (tooltip visible), then move mouse to `(700, 800)`. | `tooltip-bubble` `toBeHidden()` / `not.toBeVisible()`, `toHaveCSS("display", "none")`. |
| TC-S15-05 | Positive / No pointer capture | Hover trigger, then assert bubble pointer-events. | While visible: `tooltip-bubble` `toBeVisible()` and `toHaveCSS("pointer-events", "none")`; the tooltip does not block pointer interaction. |
| TC-S15-06 | State / Repeat + reload | Hover → visible; move away → hidden; hover again → visible; reload. | Visible → hidden → visible as the pointer moves; after reload `tooltip-bubble` is attached but hidden (`display: none`). |

### Section 16: File Upload

**Verified facts:** `file-upload` is `<input type="file">` with **no `accept`** restriction and **not `multiple`**; `file-upload-result` starts `No file selected`. `setInputFiles({ name, mimeType, buffer })` works in-memory; after uploading `notes.txt` the result is `notes.txt` and `files.length` is 1 (the input's `value` becomes a browser-specific fakepath like `C:\fakepath\notes.txt` in Chromium — do not assert it). Uploading another file replaces the first (single-file input). `setInputFiles([])` clears the selection and shows `No file selected`; uploading the same file again afterwards works. No file-type validation is exposed.

| TC | Type | Steps | Expected Result / Assertion |
|---|---|---|---|
| TC-S16-01 | Positive / Attributes + initial | Inspect `file-upload` properties and initial result. | `file-upload` `toHaveAttribute("type", "file")`, `toHaveJSProperty("multiple", false)`, `toHaveJSProperty("accept", "")` (no accept restriction); `file-upload-result` `toHaveText("No file selected")`; `files.length` 0 via `evaluate`. |
| TC-S16-02 | Positive / Upload one file | `setInputFiles({ name: "notes.txt", mimeType: "text/plain", buffer: Buffer.from("hello") })`. | `file-upload-result` `toHaveText("notes.txt")`; `expect(await T("file-upload").evaluate(e => e.files.length)).toBe(1)`. Do not assert `inputValue()`. |
| TC-S16-03 | Positive / Second file replaces | Upload `notes.txt`, then upload `report.pdf` (`mimeType: "application/pdf"`, buffer bytes). | Result `toHaveText("report.pdf")`; `files.length` still 1 (first file replaced, single-file input). |
| TC-S16-04 | Edge / Clear + re-upload | Upload `notes.txt`, call `setInputFiles([])`, then upload `notes.txt` again. | After clearing: result `toHaveText("No file selected")`, `files.length` 0. After re-upload: result `toHaveText("notes.txt")`, `files.length` 1. |
| TC-S16-05 | Edge / Any file type accepted | Upload `image.png` (`mimeType: "image/png"`, small buffer). | No accept validation: result `toHaveText("image.png")`, `files.length` 1. |
| TC-S16-06 | State / Reset | Upload `notes.txt`, then reload. | After reload: `file-upload-result` `toHaveText("No file selected")`; `files.length` 0; input visible. |

### Section 17: Download

**Verified facts:** `download-btn` is a `button` with visible text `Download practice.txt` and aria-label `Download file` (accessible name is `Download file`). `download-result` starts `Not downloaded`. Clicking triggers a browser download; `download.suggestedFilename()` is `practice.txt`, the file content is exactly `This is a practice download file.` (no trailing newline), and the result becomes `Download triggered: practice.txt`. Clicking again triggers another download with the same name/content and keeps the result text.

| TC | Type | Steps | Expected Result / Assertion |
|---|---|---|---|
| TC-S17-01 | Positive / Initial + accessible name | On load inspect button and result. | `download-result` `toHaveText("Not downloaded")`; `download-btn` visible, `toHaveText("Download practice.txt")`, `toHaveAccessibleName("Download file")`; `getByRole("button", { name: "Download file" })` count 1; `getByText("Download practice.txt")` matches the same button. |
| TC-S17-02 | Positive / Download event + result | `const [download] = await Promise.all([page.waitForEvent("download"), T("download-btn").click()]);` | `expect(download.suggestedFilename()).toBe("practice.txt")`; `download-result` `toHaveText("Download triggered: practice.txt")`. |
| TC-S17-03 | Positive / File content | Capture the download, read its contents (`await download.path()` → `fs.readFileSync(path, "utf8")` or `download.createReadStream()`). | `expect(content).toBe("This is a practice download file.")` — exact string, no trailing newline. |
| TC-S17-04 | Positive / Second download | Repeat the `Promise.all([page.waitForEvent("download"), click])` a second time. | Second `download.suggestedFilename()` is also `practice.txt`; content is identical; `download-result` stays `Download triggered: practice.txt`. |
| TC-S17-05 | State / Reset | After a download, reload the page. | `download-result` returns to `toHaveText("Not downloaded")`; `download-btn` still visible. |

### Section 18: Hidden Elements

**Verified facts:** `css-hidden-btn` is always attached but has inline `display: none` (aria-label `CSS hidden button`, text `I am hidden via display:none`) and **never** becomes visible — even after revealing the other element. `revealed-element` does not exist in the DOM at load; clicking `reveal-btn` adds it (`p` with text `Previously hidden element is now visible!`). Clicking `reveal-btn` again does not duplicate it (stays count 1). Text assertions such as `toHaveText` still work on the attached-but-hidden button; only visibility assertions/actions are affected.

| TC | Type | Steps | Expected Result / Assertion |
|---|---|---|---|
| TC-S18-01 | Positive / Hidden but attached | On load inspect `css-hidden-btn`. | `css-hidden-btn` `toBeAttached()`, `toBeHidden()`, `not.toBeVisible()`, `toHaveCSS("display", "none")`, `toHaveAttribute("style", /display:\s*none/)`; still has `toHaveText("I am hidden via display:none")` and `toHaveAccessibleName("CSS hidden button")`. |
| TC-S18-02 | Positive / Revealed element absent → present | Inspect `revealed-element` before and after clicking `reveal-btn`. | Before: `not.toBeAttached()`, `toBeHidden()`, `toHaveCount(0)`. After click: `toBeAttached()`, count 1, `toBeVisible()`, `toHaveText("Previously hidden element is now visible!")`. |
| TC-S18-03 | Positive / Idempotent repeat | Click `reveal-btn`; click it again. | `revealed-element` `toBeVisible()`, `toHaveCount(1)` both times; text unchanged; `css-hidden-btn` remains `toBeHidden()`. |
| TC-S18-04 | Edge / Reveal does not affect CSS-hidden button | Click `reveal-btn`; assert both elements. | `revealed-element` `toBeVisible()`; `css-hidden-btn` still `toBeAttached()`, `toBeHidden()`, `toHaveCSS("display", "none")`, `not.toBeVisible()`. |
| TC-S18-05 | Edge / Text assertion on hidden element | Without revealing, assert text of `css-hidden-btn`. | `await expect(T("css-hidden-btn")).toHaveText("I am hidden via display:none")` passes even though `toBeHidden()` also passes — text matchers do not require visibility. |
| TC-S18-06 | State / Reset | Click `reveal-btn` (element appears), then reload. | After reload: `revealed-element` `toHaveCount(0)` / `not.toBeAttached()`; `css-hidden-btn` still attached and hidden (`display: none`). |

### Section 19: Scroll & Sticky Header

**Verified facts:** `scroll-target` text `You scrolled to me` sits far below `#section-19` (after a `scroll-spacer` of ~1200px). On load at 1440×900 it is **visible** (`isVisible()` true) but **not in the viewport** (document top ≈6504px). `scrollIntoViewIfNeeded()` scrolls it into the viewport. Clicking sidebar link `nav[aria-label="Practice sections"] a[href="#section-19"]` updates the URL to `…/practice#section-19` and puts the **section** top at ≈96px (sticky header is 65px tall), leaving the target still far below the viewport (top ≈1405px). Calling default `element.scrollIntoView()` puts the target top at 0 — hidden behind the 65px sticky header. Fresh `page.goto` resets scroll to top; `page.reload()` may restore the previous scroll position (browser behaviour), so don't assert scroll position after reload.

| TC | Type | Steps | Expected Result / Assertion |
|---|---|---|---|
| TC-S19-01 | Positive / Visible but off-screen | On load inspect `scroll-target`. | `scroll-target` `toBeVisible()`; `not.toBeInViewport()`; `toHaveText("You scrolled to me")`. |
| TC-S19-02 | Positive / Scroll into view | Call `await T("scroll-target").scrollIntoViewIfNeeded()`. | `scroll-target` `toBeInViewport()` and `toBeVisible()`; text unchanged. |
| TC-S19-03 | Positive / Sidebar anchor + URL | Click `nav[aria-label="Practice sections"] a[href="#section-19"]`. | `await expect(page).toHaveURL(/#section-19$/)`; `#section-19` `toBeInViewport()`; its bounding box top is ≈96px (assert a tolerant range, e.g. 90–110, not exact pixels) and greater than the sticky header's bottom (65px). |
| TC-S19-04 | Positive / Section anchor does not reach target | After clicking the sidebar `#section-19` link, inspect `scroll-target`. | `scroll-target` is still `toBeVisible()` (CSS) but `not.toBeInViewport()`; its bounding box top is greater than the viewport height (≈1405 > 900). |
| TC-S19-05 | Edge / Default `scrollIntoView()` hides target | On fresh page call `await T("scroll-target").evaluate(el => el.scrollIntoView())`; compare bounding boxes of target and sticky header. | `scroll-target` `toBeInViewport()` technically, but its box top (≈0) is less than the header's bottom (65), so it sits behind the sticky header. Use `scrollIntoViewIfNeeded()` (TC-S19-02) when a user-visible result is needed. |
| TC-S19-06 | State / Fresh navigation resets scroll | `scrollIntoViewIfNeeded()` (assert in viewport), then `page.goto(url)` again. | After `goto`: `expect(await page.evaluate(() => scrollY)).toBe(0)`; `scroll-target` `not.toBeInViewport()`. Note: `page.reload()` may keep browser scroll restoration — do not assert scroll position after reload. |

### Section 20: Multiple Windows / Tabs

**Verified facts:** `open-window-btn` button text `Open New Tab`; `window-result` starts `No window opened`. Clicking opens a new page via `window.open` — capture it with `page.waitForEvent("popup")` inside `Promise.all`. The popup URL is `about:blank`, title `""`, body empty; parent URL stays `/practice`; context page count becomes 2; result becomes `New window/tab opened`. Closing the popup returns page count to 1 and leaves the result text unchanged. Clicking again opens another popup (3 pages total).

| TC | Type | Steps | Expected Result / Assertion |
|---|---|---|---|
| TC-S20-01 | Positive / Initial | On load inspect result, button and context pages. | `window-result` `toHaveText("No window opened")`; `open-window-btn` visible, `toHaveText("Open New Tab")`; `page.context().pages()` length 1. |
| TC-S20-02 | Positive / Open popup | `const [popup] = await Promise.all([page.waitForEvent("popup"), T("open-window-btn").click()]);` | `window-result` `toHaveText("New window/tab opened")`; `page.context().pages()` length 2; parent `await expect(page).toHaveURL(/\/practice$/)`. |
| TC-S20-03 | Positive / Popup URL + blank body | With the popup captured, assert its URL, title and body. | `await expect(popup).toHaveURL("about:blank")`; `await expect(popup).toHaveTitle("")`; `popup.locator("body")` `toBeEmpty()`; parent page still `/practice`. |
| TC-S20-04 | Positive / Close popup | With the popup open, call `await popup.close()`. | `page.context().pages()` length 1; `window-result` still `toHaveText("New window/tab opened")`; parent `toHaveURL(/\/practice$/)`. |
| TC-S20-05 | Edge / Open two popups | Click `open-window-btn` twice, capturing each popup; close both. | Context page count 3 after second popup; both popups `toHaveURL("about:blank")`; after closing both, count 1. |
| TC-S20-06 | State / Reset result on reload | Open and close a popup, then reload the parent page. | `window-result` resets to `toHaveText("No window opened")`; page count 1. |

### Section 21: Login / Auth Simulation

**Verified facts:** `auth-form` contains `auth-username` (placeholder `Username`), `auth-password` (placeholder `Password`), `auth-login-btn` (`Login`). Demo credentials shown on the page: `admin` / `admin123`. Initially both fields are empty and editable, and neither `auth-dashboard` nor `auth-error` exists. Valid credentials render `auth-dashboard` with text `Dashboard: login successful` and remove any error; invalid input renders `auth-error` (`Invalid credentials`) and no dashboard. Matching is case-sensitive and exact (spaces are not trimmed): `Admin`, wrong user, wrong password, whitespace-padded values and empty fields all fail. Successful login keeps the typed values in the fields. Fail → success removes the error; success → fail removes the dashboard. Reload resets everything.

| TC | Type | Steps | Expected Result / Assertion |
|---|---|---|---|
| TC-S21-01 | Positive / Initial | On load inspect fields, dashboard and error. | `auth-username` visible, editable, `toHaveValue("")`; `auth-password` visible, editable, `toHaveValue("")`; `auth-dashboard` `toHaveCount(0)`; `auth-error` `toHaveCount(0)`. |
| TC-S21-02 | Positive / Valid login | Fill `admin` / `admin123`; click `auth-login-btn`. | `auth-dashboard` `toBeVisible()` and `toHaveText("Dashboard: login successful")`; `auth-error` `toHaveCount(0)`; fields keep values: `auth-username` `toHaveValue("admin")`, `auth-password` `toHaveValue("admin123")`. |
| TC-S21-03 | Negative / Wrong password | Fill `admin` / `wrong`; click Login. | `auth-error` `toBeVisible()` and `toHaveText("Invalid credentials")`; `auth-dashboard` `toHaveCount(0)`. |
| TC-S21-04 | Negative / Wrong username | Fill `user` / `admin123`; click Login. | `auth-error` `toHaveText("Invalid credentials")`; `auth-dashboard` `toHaveCount(0)`. |
| TC-S21-05 | Edge / Case & whitespace | Try `Admin` / `admin123`; then `admin` / `admin123 ` (trailing space); then ` admin` / `admin123`. | Every variant fails: `auth-error` `toHaveText("Invalid credentials")`; `auth-dashboard` `toHaveCount(0)`. |
| TC-S21-06 | Negative / Empty submit | Click Login with both fields empty. | `auth-error` `toHaveText("Invalid credentials")`; `auth-dashboard` `toHaveCount(0)`. |
| TC-S21-07 | Positive / State transitions | Wrong (`admin` / `bad`) → login; then valid → login; then wrong again → login. | Wrong: error visible, dashboard 0. Valid: dashboard `Dashboard: login successful`, error `toHaveCount(0)` / `not.toBeAttached()`. Wrong again: error `Invalid credentials` visible, dashboard `toHaveCount(0)`. |
| TC-S21-08 | State / Reset | Log in successfully, then reload. | Fields reset to `toHaveValue("")`; `auth-dashboard` `toHaveCount(0)`; `auth-error` `toHaveCount(0)`. |

### Section 22: Stale Element Reference

**Verified facts:** `stale-target` is a `<div>` (or similar) with `id="stale-target"` and text `Stale target instance #0`. Each click on `stale-refresh-btn` replaces the DOM node with a new one whose text is `Stale target instance #1`, `#2`, … (same `data-testid` and `id`). A Locator re-resolves automatically and keeps working; an `ElementHandle` captured before the refresh becomes disconnected (`isConnected === false`) and still reports the old text `#0`.

| TC | Type | Steps | Expected Result / Assertion |
|---|---|---|---|
| TC-S22-01 | Positive / Initial | On load inspect `stale-target`. | `stale-target` visible, `toHaveId("stale-target")`, `toHaveText("Stale target instance #0")`. |
| TC-S22-02 | Positive / Locator re-resolves | Store `const target = T("stale-target")` once; click `stale-refresh-btn`; assert using the same locator. | `target` `toHaveText("Stale target instance #1")` and `toHaveId("stale-target")`. |
| TC-S22-03 | Positive / Repeated refresh | Using the same `target` locator, click `stale-refresh-btn` twice more. | Text progresses to `Stale target instance #2`, then `Stale target instance #3`; count stays 1. |
| TC-S22-04 | Positive / Old ElementHandle is stale | `const oldHandle = await T("stale-target").elementHandle()`; click `stale-refresh-btn`; inspect handle and locator. | `expect(await oldHandle.evaluate(el => el.isConnected)).toBe(false)`; `expect(await oldHandle.textContent()).toBe("Stale target instance #0")` (old node keeps old text); `T("stale-target")` `toHaveText("Stale target instance #1")` and count 1. |
| TC-S22-05 | Edge / Text pattern + negation | Click `stale-refresh-btn` once. | `stale-target` `toHaveText(/^Stale target instance #\d+$/)`, `not.toHaveText("Stale target instance #0")`, `toHaveText("Stale target instance #1")`. |
| TC-S22-06 | State / Reset | Click `stale-refresh-btn` twice, then reload. | After reload: `stale-target` `toHaveText("Stale target instance #0")`, `toHaveId("stale-target")`. |

### Section 23: Dynamic List

**Verified facts:** `list-input` (placeholder `New item`), `list-add-btn` (`Add`), list `dynamic-list`. Initially 2 items: `list-item-0` (`span` `First item`) + `list-remove-0` (button, aria-label `Remove First item`); `list-item-1` (`Second item`) + `list-remove-1` (aria-label `Remove Second item`). Add trims surrounding spaces (`  Third item  ` → `Third item`), clears the input, and re-indexes testids by position. Empty or whitespace-only input is ignored and the input keeps its value (`   ` stays). Duplicate texts are allowed. Pressing `Enter` in the input does **not** add. Removing re-indexes subsequent `list-item-N` / `list-remove-N` testids and updates aria-labels. Removing everything gives 0 `li` and an empty `ul`; adding after empty creates `list-item-0` with remove label `Remove New start`.

| TC | Type | Steps | Expected Result / Assertion |
|---|---|---|---|
| TC-S23-01 | Positive / Initial list | On load inspect input, button and items. | `list-input` `toBeEditable()`, `toHaveAttribute("placeholder", "New item")`, `toHaveValue("")`; `list-add-btn` `toHaveText("Add")`; `dynamic-list li` `toHaveCount(2)`; `list-item-0 span` `toHaveText("First item")`; `list-item-1 span` `toHaveText("Second item")`; `list-remove-0` `toHaveAttribute("aria-label", "Remove First item")`; `list-remove-1` `toHaveAttribute("aria-label", "Remove Second item")`. |
| TC-S23-02 | Positive / Add trimmed item | Fill `list-input` with `  Third item  `; click `list-add-btn`. | `list-item-2` visible with `toContainText("Third item")` and its `span` `toHaveText("Third item")`; `list-input` `toHaveValue("")`; `dynamic-list li` `toHaveCount(3)`. |
| TC-S23-03 | Negative / Empty & whitespace ignored | Click Add with empty input; then fill `   ` and click Add. | After empty click: count stays 2, input `toHaveValue("")`. After whitespace: count stays 2; `list-input` `toHaveValue("   ")` (not cleared because nothing was added). |
| TC-S23-04 | Edge / Duplicates allowed + Enter ignored | Add `First item`; then type `Enter Test` in input and press `Enter`. | Duplicate allowed: `dynamic-list li` count 3; `list-item-0 span` and `list-item-2 span` both `toHaveText("First item")`. After `Enter`: count still 3 (no item added); `getByText("Enter Test")` count 0. |
| TC-S23-05 | Positive / Remove re-indexes | Click `list-remove-0`. | `dynamic-list li` `toHaveCount(1)`; `list-item-0 span` `toHaveText("Second item")`; `list-remove-0` `toHaveAttribute("aria-label", "Remove Second item")`; `list-item-1` and `list-remove-1` `toHaveCount(0)`. |
| TC-S23-06 | Positive / Remove all → count 0 | From initial state click `list-remove-0` twice (the second removes the re-indexed Second item). | `dynamic-list li` `toHaveCount(0)`; `[data-testid^="list-item-"]` count 0; `[data-testid^="list-remove-"]` count 0. |
| TC-S23-07 | Positive / Empty list + add after empty | Remove all items; assert list empty; fill `New start` and click Add. | After removals: `dynamic-list` `toBeEmpty()`. After add: `list-item-0 span` `toHaveText("New start")`; `list-remove-0` `toHaveAttribute("aria-label", "Remove New start")`; `dynamic-list li` `toHaveCount(1)`. |
| TC-S23-08 | Positive / Remove buttons by role + name | Initially locate remove buttons by role/name; remove the first; re-check names. | Initially `getByRole("button", { name: "Remove First item" })` count 1 and `getByRole("button", { name: "Remove Second item" })` count 1. After removing first: `Remove First item` count 0; `Remove Second item` count 1. |
| TC-S23-09 | State / Reset | Add `Third item`, remove the first item, then reload. | After reload: `list-input` `toHaveValue("")`; `dynamic-list li` `toHaveCount(2)`; `list-item-0 span` `toHaveText("First item")`; `list-item-1 span` `toHaveText("Second item")`. |

### Section 24: Network Delay (Simulated)

**Verified facts:** `network-btn` button text `Fetch with Delay`, aria-label `Trigger network call`; `network-result` starts `Idle`. Clicking sets it to `loading...` (**lowercase L**) immediately, then after ~2s to `Response received`. Clicking again repeats the cycle. The delay is client-side (a timer), no real network request is needed for assertions.

| TC | Type | Steps | Expected Result / Assertion |
|---|---|---|---|
| TC-S24-01 | Positive / Initial | On load inspect button and result. | `network-result` `toHaveText("Idle")`; `network-btn` visible, `toHaveText("Fetch with Delay")`, `toHaveAccessibleName("Trigger network call")`. |
| TC-S24-02 | Positive / Loading regex + case sensitivity | Click `network-btn`; immediately assert loading state. | `network-result` `toHaveText(/^loading\.\.\.$/)` passes; `not.toHaveText("Loading...")` also passes because the page uses lowercase `loading...` (matchers are case-sensitive). |
| TC-S24-03 | Positive / Final response | Click `network-btn`; assert final text with auto-wait. | `await expect(T("network-result")).toHaveText("Response received")` passes after ~2s (default 5s timeout). |
| TC-S24-04 | Expected failure demo / Explicit timeout | Click `network-btn`; immediately assert `await expect(T("network-result")).toHaveText("Response received", { timeout: 500 })`. | **Demonstration only — do not keep in a passing suite.** Fails because the response needs ~2s; shows a too-short timeout on an eventual state. |
| TC-S24-05 | Positive / Repeat request | Wait for first `Response received`; click `network-btn` again. | Result returns to `toHaveText("loading...")` immediately, then `toHaveText("Response received")` again. |
| TC-S24-06 | State / Reset | After receiving `Response received`, reload. | `network-result` returns to `toHaveText("Idle")`; button enabled/visible. |

### Section 25: Flaky Elements

**Verified facts:** `flaky-btn` button text `Run Flaky Action`, aria-label `Flaky button`; `flaky-result` starts `Not run yet`. Every click randomly sets the result to either `Success (passed this run)` or `Failure (flaked this run)` (`Math.random() > 0.5`), independent each time; both outcomes were observed within 12 clicks. There is no page state or timing trick to force one outcome — never assert a single fixed result or exact counts in one run.

| TC | Type | Steps | Expected Result / Assertion |
|---|---|---|---|
| TC-S25-01 | Positive / Initial | On load inspect button and result. | `flaky-result` `toHaveText("Not run yet")`; `flaky-btn` visible, `toHaveText("Run Flaky Action")`, `toHaveAccessibleName("Flaky button")`. |
| TC-S25-02 | Positive / Regex accepts either outcome | Click `flaky-btn` once. | `flaky-result` `toHaveText(/^(Success \(passed this run\)\|Failure \(flaked this run\))$/)` — regex alternation matches either branch. |
| TC-S25-03 | Positive / Result leaves initial state | Click `flaky-btn` once. | `flaky-result` `not.toHaveText("Not run yet")` and `toContainText(/Success\|Failure/)`. |
| TC-S25-04 | Edge / Multiple runs stay valid | Click `flaky-btn` 5 times, asserting after each click. | After every click `flaky-result` matches the two-outcome regex (and is not `Not run yet`). Do **not** assert both outcomes appear or count how many — a run can legitimately be all Success or all Failure. |
| TC-S25-05 | State / Reset | Click `flaky-btn`, then reload. | `flaky-result` returns to `toHaveText("Not run yet")`. |

### Section 26: Keyboard Events

**Verified facts:** `keyboard-input` (placeholder `Press any key`), `keyboard-result` starts `Last key: None`, `arrow-counter` starts `Arrow counter: 0`. Focus the input and type `ab`: value `ab`, result `Last key: b`, counter stays 0. `ArrowUp` sets `Last key: ArrowUp`, counter `Arrow counter: 1`, input value unchanged. `ArrowDown` sets `Last key: ArrowDown` and decrements the counter (it can go negative, e.g. `-1` is reachable and not clamped). `Enter` sets `Last key: Enter` without changing the value. `Tab` sets `Last key: Tab` and moves focus to `slider-input` (Section 27). `Backspace` is expected to set `Last key: Backspace` and delete the last character — **verify this on the live page** (logical expectation, not separately probed).

| TC | Type | Steps | Expected Result / Assertion |
|---|---|---|---|
| TC-S26-01 | Positive / Initial | On load inspect input and outputs. | `keyboard-input` `toBeEditable()`, `toHaveAttribute("placeholder", "Press any key")`, `toHaveValue("")`; `keyboard-result` `toHaveText("Last key: None")`; `arrow-counter` `toHaveText("Arrow counter: 0")`. |
| TC-S26-02 | Positive / Typing | Click `keyboard-input` to focus; `page.keyboard.type("ab")`. | `keyboard-input` `toBeFocused()`, `toHaveValue("ab")`; `keyboard-result` `toHaveText("Last key: b")`; `arrow-counter` `toHaveText("Arrow counter: 0")`. |
| TC-S26-03 | Positive / ArrowUp | Focus input, type `ab`, press `ArrowUp`. | `keyboard-input` `toHaveValue("ab")` (unchanged) and `toBeFocused()`; `keyboard-result` `toHaveText("Last key: ArrowUp")`; `arrow-counter` `toHaveText("Arrow counter: 1")`. |
| TC-S26-04 | Edge / ArrowDown below zero | Focus input, press `ArrowUp` once, then `ArrowDown` three times. | `keyboard-result` `toHaveText("Last key: ArrowDown")`; `arrow-counter` `toHaveText("Arrow counter: -1")` (counter goes below 0, not clamped); input value unchanged. |
| TC-S26-05 | Positive / Counter regex + increments | Focus input, press `ArrowUp` twice. | `arrow-counter` `toHaveText(/^Arrow counter: -?\d+$/)` and `toHaveText("Arrow counter: 2")`; `keyboard-result` `toHaveText("Last key: ArrowUp")`. |
| TC-S26-06 | Positive / Enter | Focus input, type `ab`, press `Enter`. | `keyboard-result` `toHaveText("Last key: Enter")`; `keyboard-input` `toHaveValue("ab")`; `arrow-counter` still `Arrow counter: 0`. |
| TC-S26-07 | Positive / Tab moves focus | Focus `keyboard-input`, press `Tab`. | `keyboard-result` `toHaveText("Last key: Tab")`; `slider-input` `toBeFocused()`; `keyboard-input` `not.toBeFocused()`. |
| TC-S26-08 | Edge / Backspace (needs live verification) | Focus input, type `abc`, press `Backspace`. | Expected: `keyboard-result` `toHaveText("Last key: Backspace")`; `keyboard-input` `toHaveValue("ab")`. Mark as **needs verification** — confirm the page handles Backspace this way before adding to the suite. |

### Section 27: Slider (Range Input)

**Verified facts:** `slider-input` is `<input type="range" min="0" max="100" value="50">`; `slider-result` shows `Value: 50`. `fill("75")` sets value `75` and result `Value: 75`. When focused, `ArrowRight` increments to 76 (`Value: 76`) and `ArrowLeft` decrements back to 75. `fill("0")` → `Value: 0`; `fill("100")` → `Value: 100`.

| TC | Type | Steps | Expected Result / Assertion |
|---|---|---|---|
| TC-S27-01 | Positive / Initial attributes | On load inspect slider attributes and result. | `slider-input` visible, `toHaveAttribute("type", "range")`, `toHaveAttribute("min", "0")`, `toHaveAttribute("max", "100")`, `toHaveValue("50")`; `slider-result` `toHaveText("Value: 50")`. |
| TC-S27-02 | Positive / Set value | `slider-input.fill("75")`. | `slider-input` `toHaveValue("75")`; `slider-result` `toHaveText("Value: 75")`. |
| TC-S27-03 | Positive / Keyboard arrows | Set value to 75; focus slider; press `ArrowRight`, then `ArrowLeft`. | After `ArrowRight`: value `76`, result `Value: 76`. After `ArrowLeft`: value `75`, result `Value: 75`. |
| TC-S27-04 | Edge / Min & max | Fill `0`, assert; fill `100`, assert. | `fill("0")` → `toHaveValue("0")`, `Value: 0`. `fill("100")` → `toHaveValue("100")`, `Value: 100`. |
| TC-S27-05 | State / Reset | Change to 75, then reload. | `slider-input` `toHaveValue("50")`; `slider-result` `toHaveText("Value: 50")`. |

### Section 28: Date Picker

**Verified facts:** `date-input` is `<input type="date">`, initial value `""`; `date-result` starts `Chosen date: none`. `fill("2026-12-25")` sets value `2026-12-25` and result `Chosen date: 2026-12-25`. Changing to `2026-01-05` updates both. Clearing with `fill("")` restores value `""` and result `Chosen date: none`.

| TC | Type | Steps | Expected Result / Assertion |
|---|---|---|---|
| TC-S28-01 | Positive / Initial | On load inspect input and result. | `date-input` visible, `toBeEditable()`, `toHaveAttribute("type", "date")`, `toHaveValue("")`; `date-result` `toHaveText("Chosen date: none")`. |
| TC-S28-02 | Positive / Choose a date | `date-input.fill("2026-12-25")`. | `date-input` `toHaveValue("2026-12-25")`; `date-result` `toHaveText("Chosen date: 2026-12-25")`. |
| TC-S28-03 | Positive / Change date | Set `2026-12-25`, then `fill("2026-01-05")`. | Value `toHaveValue("2026-01-05")`; `date-result` `toHaveText("Chosen date: 2026-01-05")`; `not.toHaveText("Chosen date: 2026-12-25")`. |
| TC-S28-04 | Edge / Clear date | With a date chosen, `fill("")`. | `date-input` `toHaveValue("")`; `date-result` `toHaveText("Chosen date: none")`. |
| TC-S28-05 | State / Reset | Choose `2026-12-25`, then reload. | `date-input` `toHaveValue("")`; `date-result` `toHaveText("Chosen date: none")`. |

### Section 29: Resizable Element

**Verified facts:** `resizable-box` contains text `Drag my bottom-right corner to resize me.`; computed CSS: `resize: both`, `overflow: auto`, `min-width: 120px`, `min-height: 80px`. Initial `boundingBox()` at 1440×900 is ≈200×100. In Chromium and Firefox, manual mouse drag from the bottom-right corner `(x + width − 2, y + height − 2)` by `+80, +40` in 8 steps resizes it to ≈280×140. In WebKit the same synthetic mouse drag left it at 200×100. Section hover adds a `translateY(-3px)` transform, so centre `#section-29` and wait ~300–400ms before reading boxes. Shrinking down to the CSS min-size clamp (120×80) and repeated drags were **not** verified — mark those expectations for live verification.

| TC | Type | Steps | Expected Result / Assertion |
|---|---|---|---|
| TC-S29-01 | Positive / CSS + initial size | On load inspect box text, computed CSS and bounding box. | `resizable-box` visible, `toHaveText("Drag my bottom-right corner to resize me.")`, `toHaveCSS("resize", "both")`, `toHaveCSS("overflow", "auto")`, `toHaveCSS("min-width", "120px")`, `toHaveCSS("min-height", "80px")`; bounding box width ≈200, height ≈100 (use a small tolerance). |
| TC-S29-02 | Positive / Grow by dragging corner | Centre `#section-29`, wait ~400ms; read `boundingBox()`; `mouse.move` to `(x + width − 2, y + height − 2)`, `mouse.down()`, `mouse.move(x + width + 78, y + height + 38, { steps: 8 })`, `mouse.up()`; wait ~200ms; read box again. | Width ≈280 and height ≈140 (tolerance ~3px); `resizable-box` text unchanged. Verified in Chromium and Firefox; see WebKit caveat in facts/notes. |
| TC-S29-03 | Edge / Shrink to min-size clamp (**needs verification**) | Resize corner by about `-150, -120` from the bottom-right; read box. | Expected: box clamps at `min-width` 120px and `min-height` 80px. Not probed — verify on the live page before asserting exact sizes. |
| TC-S29-04 | Edge / Repeated resize (**needs verification**) | After the +80,+40 drag (280×140), drag the new corner by another +20,+10. | Expected: size grows further (≈300×150). Confirm on the live page before relying on it. |
| TC-S29-05 | State / Reset | Resize the box, then reload. | After reload the box is back to its initial size (≈200×100); CSS properties unchanged. |

### Section 30: Complex DOM Tree

**Verified facts:** Root `section#dom-grandparent[data-testid="dom-grandparent"][data-level="grandparent"]` contains text heading `grandparent` and two **direct** `article` children. `article#dom-parent-1` has header `parent 1`, `div#dom-child-1a` (`child 1a` plus `span#dom-leaf-1a[data-leaf="true"][data-testid="dom-leaf-1a"]` `leaf 1a`), and `div#dom-child-1b` (`child 1b` plus `span#dom-leaf-1b[data-leaf="true"][data-testid="dom-leaf-1b"]` `leaf 1b`). `article#dom-parent-2` has header `parent 2 (sibling)` and `ul` with `li[data-testid="dom-li-1"]`, `dom-li-2`, `dom-li-3` texts `list leaf 1`, `list leaf 2`, `list leaf 3`. `[data-leaf="true"]` matches exactly 2 elements (both under parent 1). Note: section 30's inner `section`/tree is not a "practice section"; the section heading itself is still `Section 30: Complex DOM Tree` (h2).

| TC | Type | Steps | Expected Result / Assertion |
|---|---|---|---|
| TC-S30-01 | Positive / Root attributes | Locate the root by testid/id and inspect attributes. | `getByTestId("dom-grandparent")` visible, count 1; `toHaveId("dom-grandparent")`; `toHaveAttribute("data-level", "grandparent")`; `toHaveAttribute("data-testid", "dom-grandparent")`. |
| TC-S30-02 | Positive / Direct children & headers | Assert structure and text containment. | `#dom-grandparent > article` count 2; `#dom-parent-1 header` `toHaveText("parent 1")`; `#dom-parent-2 header` `toHaveText("parent 2 (sibling)")`; `#dom-child-1a` `toContainText("child 1a")` and `toContainText("leaf 1a")`; `#dom-parent-2` `toContainText("list leaf 2")`. |
| TC-S30-03 | Positive / Leaf ids & attributes | Locate leaves by testid/id; assert ids and count. | `dom-leaf-1a` `toHaveId("dom-leaf-1a")`, `toHaveText("leaf 1a")`, `toHaveAttribute("data-leaf", "true")`; `dom-leaf-1b` `toHaveId("dom-leaf-1b")`, `toHaveText("leaf 1b")`, `toHaveAttribute("data-leaf", "true")`; `[data-leaf="true"]` count 2. |
| TC-S30-04 | Positive / List leaf texts | Locate list items in `#dom-parent-2`. | `#dom-parent-2 li` `toHaveCount(3)`; `toHaveText(["list leaf 1", "list leaf 2", "list leaf 3"])`; each `dom-li-1/2/3` visible with matching text. |
| TC-S30-05 | Positive / Ordered headers | Read all article headers as an array. | `#dom-grandparent article header` `toHaveText(["parent 1", "parent 2 (sibling)"])`; `#dom-grandparent > article` count 2. |
| TC-S30-06 | Negative / Scoped leaf counts | Scope leaf and list queries to each parent. | `#dom-parent-1 [data-leaf="true"]` count 2; `#dom-parent-2 [data-leaf="true"]` count 0; `#dom-parent-2 li` count 3; `#dom-parent-2 #dom-leaf-1b` count 0. |

---

## 4. Cross-Cutting Test Cases

These cases cut across sections (page-level facts, locator/assertion behaviour, strict mode, soft assertions, retries).

| TC | Steps | Expected Result / Assertion |
|---|---|---|
| TC-X-01 | Fresh page. Assert page title, URL, hero heading, practice sections and sidebar links. | `await expect(page).toHaveTitle(/Free Automation Practice Playground/)` (exact verified title is recorded in section 1.1); `await expect(page).toHaveURL("https://www.sreenidhirajakrishnan.com/practice")`; `page.locator("h1")` `toHaveText("Automation Practice Playground")`; `page.locator('section[id^="section-"]')` `toHaveCount(30)` (the nested `#dom-grandparent` section is not matched); `page.locator('nav[aria-label="Practice sections"] a')` `toHaveCount(30)`. |
| TC-X-02 | Click sidebar link `nav[aria-label="Practice sections"] a[href="#section-10"]`; then `page.goBack()`; then `page.goForward()`. | After click: `await expect(page).toHaveURL(/#section-10$/)`; `#section-10` `toBeInViewport()`. After `goBack()`: URL back to `/practice` (no hash) and `await expect(page).toHaveURL(/\/practice$/)`. After `goForward()`: URL again ends with `#section-10` and section 10 is in viewport. |
| TC-X-03 | Centre `#section-10`, wait ~300ms, click `open-modal-btn`. Assert close-button locators. | `getByRole("button", { name: /Close modal/ })` count 2 (matches both `Close modal X` and `Close modal`); `getByRole("button", { name: "Close modal", exact: true })` count 1; `getByRole("button", { name: "Close modal X" })` count 1. **Strict-mode note:** calling `click()` on the regex locator throws a strict mode violation (2 matches); use exact name or `.first()` / nth. Exact locator closes the modal. |
| TC-X-04 | Compare accessible names with visible text on controls that have `aria-label`. | `relabel-btn`: `toHaveAccessibleName("Relabel button")`, `toHaveText("Original Label")`; `getByRole("button", { name: "Original Label" })` count 0. `disappear-btn`: `toHaveAccessibleName("Disappear button")`, `toHaveText("Click to make me disappear")`. `download-btn`: `toHaveAccessibleName("Download file")`, `toHaveText("Download practice.txt")`. `getByText` matches visible text; role + name matches accessible name. |
| TC-X-05 | Use `expect.soft` for a multi-fact check; include one deliberately wrong soft assertion followed by correct soft assertions. | Test does **not** stop at the first failure: all soft assertions execute; the deliberately wrong one is reported as a failure, the later correct soft assertions pass, and the test fails at the end listing all soft failures. Regular `expect` would stop at the first failure. Use soft assertions only where you want to collect multiple independent failures; remove intentional failures from a passing suite. |
| TC-X-06 | On a fresh page: `expect(await T("appears-later").count()).toBe(0)` immediately; then `await expect(T("appears-later")).toBeVisible()`; also contrast with `await expect(T("appears-later")).toHaveCount(1)`. | Immediate count is a non-retrying snapshot: passes with `0` only because the element is absent at that instant. `expect(locator).toBeVisible()` auto-waits and passes after ~2s without sleep; `toHaveCount(1)` also retries and passes. Use locator assertions (web-first), not `expect(await locator.count())`, when state changes over time. |
| TC-X-07 | Prompt: accept empty → `alert-result`; then click `network-btn` → `network-result`. Check exact text vs textContent and case sensitivity. | Prompt: `await expect(T("alert-result")).toHaveText("Prompt value:")` passes (innerText/text matcher trims trailing space), while `expect(await T("alert-result").textContent()).toBe("Prompt value: ")` passes only with the trailing space. Network: `toHaveText(/^loading\.\.\.$/)` passes but `not.toHaveText("Loading...")` also passes because text matching is case-sensitive and the page uses lowercase. Use regex for volatile/partly unknown text; use `textContent()` only for whitespace-sensitive checks. |
| TC-X-08 | After load, wait for progress completion using non-locator retry APIs. | `await expect.poll(async () => (await T("progress-result").innerText()).trim(), { timeout: 10000 }).toBe("100%")` passes after ~3s; alternatively `await expect(async () => { expect(await T("progress-result").innerText()).toBe("100%"); }).toPass({ timeout: 10000 })` passes. Note: for element assertions, `await expect(T("progress-result")).toHaveText("100%")` (TC-S07-04) is simpler; use `poll`/`toPass` only for values/blocks that are not plain locator assertions. |

---

## 5. Notes for Automation

**Test setup**

- Target URL: `https://www.sreenidhirajakrishnan.com/practice`. Each test should start with a fresh `page.goto(URL)` (or a fresh page) because all state lives in React memory; do not chain state between tests.
- Use viewport `1440×900` for the geometry-related cases (sections 10, 13, 14, 15, 19, 29) unless intentionally testing responsive behaviour.
- Default `expect` timeout is fine for most cases. Use an explicit `{ timeout: 10000 }` only as headroom for Section 7's progress completion if CI is slow — not as a substitute for auto-waiting.
- Locators: prefer `page.getByTestId("<id>")` (every hook in this document is a real `data-testid`), or `page.locator('[data-testid="..."]')`. For role/name practice use `getByRole` with **exact** names when `aria-label`s overlap (Section 10). Use `frameLocator` for the iframe and plain `page.locator("#shadow-...")` for the open shadow root (Playwright pierces it after hydration).
- Dialog handlers: register `page.once("dialog", async d => { ... await d.accept() / d.dismiss(); })` **before** clicking the trigger. Assert `dialog.type()`, `dialog.message()`, `dialog.defaultValue()` inside the handler; they are not in the DOM. With no handler, Playwright auto-dismisses alerts/confirms (Section 9, TC-S09-03/05).
- Downloads: use `Promise.all([page.waitForEvent("download"), click])`; assert `suggestedFilename()` and read content via `download.path()`, `createReadStream()` or `saveAs()`. No fixed local path should be hard-coded.
- Popups: use `Promise.all([page.waitForEvent("popup"), click])`; operate on the returned `popup` page object, and close it in cleanup.
- File upload: use `setInputFiles({ name, mimeType, buffer })` (in-memory) so tests need no fixture files; never assert the file input's `value` (browser fakepath). Clear with `setInputFiles([])`.
- Do **not** use `waitForTimeout` to "wait for" Sections 2, 6, 7 or 24 — those are auto-wait practice targets. Small fixed waits (~300–500ms) are only for letting the section hover `translateY(-3px)` transition settle before mouse actions in Sections 10–15, 29, and are noted in those cases.
- Optional overlays: a promo strip above the header or a fixed purchase toast may appear depending on session. Never assert their presence/absence; avoid absolute page coordinates/`scrollY` values; avoid clicking the bottom-left corner while a toast could be visible.

**Expected-failure demonstrations (keep out of a passing suite)**

| TC | Why it fails |
|---|---|
| TC-S02-07 | `delayed-enable-btn` stays disabled until clicked + 3s; 1s timeout fires first. |
| TC-S06-03 | `appears-later` needs ~2s; 1s timeout fires first. |
| TC-S07-06 | `loaded-message` needs ~2s; 500ms timeout fires first. |
| TC-S24-04 | `Response received` needs ~2s; 500ms timeout fires first. |

Also note TC-X-03: calling `click()` on `getByRole("button", { name: /Close modal/ })` throws a strict-mode violation because it matches 2 buttons — that is a deliberate teaching point, not a bug.

**Needs live verification before automating**

- TC-S26-08: `Backspace` key handling (expected `Last key: Backspace` and deletion, not probed).
- TC-S29-03: shrinking to the CSS minimum (120×80) and TC-S29-04 repeated resize accumulation (not probed).
- Section 29 in WebKit: synthetic mouse drag did not resize the box — verify manually or limit WebKit assertions to CSS.

**Assertion-choice reminders**

- `toBeVisible()` requires attachment + CSS visibility; `toBeHidden()` also passes for detached elements; `toBeAttached()` distinguishes "in DOM but hidden". Use `not.toBeAttached()` / `toHaveCount(0)` when an element is **removed** (Sections 6, 18, 21, 23).
- For elements that change over time, never use `expect(await locator.count())` / `innerText()` as the only check — use `await expect(locator)...` web-first assertions (TC-X-06). `expect.poll()` / `toPass()` are optional for non-locator values (TC-X-08).
- Text matchers use trimmed/normalised `innerText`; `textContent()` preserves trailing spaces (TC-X-07). Regex + `not` are best for volatile/branching text (Sections 24, 25, 26).
- Use `toBeInViewport()` for scroll checks, not `toBeVisible()` (Section 19 target is CSS-visible while far off-screen).
- Accessible names come from `aria-label` when present and override visible text; `getByRole(..., { name })` and `getByText(...)` can match different things (TC-X-04).
- `expect.soft()` collects failures without stopping the test (TC-X-05); it is optional and only useful for multi-fact checks.

---

## 6. Cross-Browser Verification Summary (Playwright 1.64.1, 25 Dec 2026)

Verified at 1440×900 in each browser engine where marked; "—" means Chromium-only check in this pass.

| Check | Chromium | Firefox | WebKit |
|---|---|---|---|
| Page loads (`/practice`, 30 sections) | Yes | — | — |
| S02 delayed button enables ~3s; S06 appears ~2s; S07 progress reaches `100%` and `Loaded` appears | Yes | Yes (progress, loaded, appears) | Yes (progress, loaded, appears) |
| S13 drag & drop: plain `dragTo` | **No** (result stays `Nothing dropped`) | Yes | Yes |
| S13 drag & drop: manual mouse drag / `dragTo(..., { force: true })` | Yes | — | — |
| S16 upload `notes.txt` → `notes.txt` | Yes | Yes | Yes |
| S17 download `practice.txt` + result text | Yes | Yes | Yes |
| S11 iframe fill + submit → `Iframe button clicked: Y` | Yes | Yes | Yes |
| S12 shadow DOM fill + submit → `Submitted: X` | Yes | Yes | Yes |
| S27 slider `fill("75")` → `Value: 75` | Yes | Yes | Yes |
| S28 date `fill("2026-12-25")` → `Chosen date: 2026-12-25` | Yes | Yes | Yes |
| S29 resize corner drag +80,+40: 200×100 → | 280×140 | 280×140 | **stays 200×100** (synthetic mouse drag) |

Other sections (1, 3–5, 8–10, 14, 15, 18–23, 25, 26, 30) were verified in Chromium only; re-run them in Firefox/WebKit if you need cross-browser sign-off. Behaviour confirmed per engine should override any assumption in this table.

---

## 7. Known Quirks / Defects Summary

| # | Section | Short description | What tests should do |
|---|---|---|---|
| Q1 | 10 (Modals) | Hover transform on `.practice-section` changes containing block of the fixed overlay; overlay clamps to the section card while pointer is over it, causing movement/flicker. Escape does not close the modal. | Centre section, wait ~300ms, use X / Close / overlay click at `{ x: 10, y: 10 }`; do not expect Escape to close. |
| Q2 | 13 (Drag & Drop) | Chromium plain `dragTo` does not trigger drop; Firefox/WebKit plain `dragTo` does. | Chromium: manual mouse drag or `dragTo(..., { force: true })`; scroll section into view first. |
| Q3 | 29 (Resizable) | WebKit synthetic mouse drag on the CSS resize corner does not resize; Chromium/Firefox do. | Chromium/Firefox: assert new box size with tolerance; WebKit: assert CSS properties only or verify manually. |
| Q4 | 8 (Table) | Search is Name-only, case-insensitive, **not trimmed**; no-match renders one `No matching rows` row and zero `row-*` testids; sorting keeps current page; search resets to page 1. | Assert `row-*` counts, not `tbody tr` count 0; use `"AN"` for match and `" AN "` for no-match. |
| Q5 | 9, 11, 12 | Empty-submit outputs have a trailing space in `textContent` (`Prompt value: `, `Iframe button clicked: `, `Submitted: `); `innerText` trims it. | Use `toHaveText("Prompt value:")` etc.; use `toContainText` or `textContent()` regex only when whitespace itself is under test. |
| Q6 | 4 (Dropdowns) | Custom dropdown starts with `Selected: Choose...` / toggle `Choose...`, unlike the other selects which start `Selected: none`. | Do not generalise initial text across dropdown types. |
| Q7 | 19 (Scroll) | Default `scrollIntoView()` puts the target under the sticky 65px header; section anchor lands at ≈96px, target remains far below (spacer); reload may restore scroll. | Use `toBeInViewport()` and `scrollIntoViewIfNeeded()`; assert only after fresh `goto` for top-of-page. |
| Q8 | 12 (Shadow DOM) | Shadow root is attached after hydration; at first `domcontentloaded` instant `#shadow-input` may not resolve. | Await `#shadow-input` visible / `practice-shadow-box` visible before interacting; then Playwright locators pierce the open shadow root. |
| Q9 | 12 (Shadow DOM) | Plain `document.querySelector("#shadow-input")` returns `null` and light-DOM wrapper `innerText` is empty, though Playwright `page.locator("#shadow-input")` works post-hydration. | Assert shadow content via locators; use DOM evaluate only to demonstrate the difference. |
| Q10 | 23 (Dynamic List) | Empty/whitespace input ignored (input retains spaces), text is trimmed, duplicates allowed, Enter does not add, testids re-index after removal, aria-labels update (`Remove New start`). | Re-query `list-remove-0` after each removal; expect re-indexing; verify `toBeEmpty()` after removing all. |

---

## 8. Optional Git / GitHub Flow (placeholders)

This document is test-case-only (no automation code). If you want to commit it, use your normal branch/PR flow; replace placeholders before running:

```bash
git checkout -b <branch-name>
# review the file, then:
git add tests/Assertions/assertion.md
git commit -m "<commit-message>"
git push -u origin <branch-name>
# open a PR in GitHub and request review
```

- Do not commit temporary probe scripts or downloaded files from your temp folder.
- Re-verify any "needs verification" items (TC-S26-08, TC-S29-03, TC-S29-04) on the live page before adding them to a green suite.

