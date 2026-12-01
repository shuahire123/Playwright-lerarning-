# Test Cases: Mouse and Keyboard Actions

**Application Used:** Automation Practice Playground  
**URL:** https://www.sreenidhirajakrishnan.com/practice  
**Sections covered:** Section 2: Button Interactions, Section 13: Drag & Drop, Section 14: Hover Menu, Section 15: Tooltip, Section 26: Keyboard Actions, Section 27: Slider, Section 29: Resizable Element

**What the sections say:**

| Section | Description |
|---|---|
| Section 2: Button Interactions | Practise single click, double click, right click, disabled buttons, a button that enables after 3s, and a self-relabelling button. |
| Section 13: Drag & Drop | Practise native HTML5 drag and drop: drag the source onto the drop zone. |
| Section 14: Hover Menu | Practise hovering a menu item to reveal a submenu (Actions class hover/move-to-element). |
| Section 15: Tooltip | Practise triggering and reading a tooltip that appears on hover. |
| Section 26: Keyboard Actions | Practise sending keys: type here and watch the last key; Arrow Up/Down change the counter. Try Enter, Tab and arrows. |
| Section 27: Slider | Practise moving a range slider and reading its live value. |
| Section 29: Resizable Element | Practise resizing an element by dragging its bottom-right handle. |

**Verified on:** 28 November 2026 against the live page. Element attributes, visible texts, and key behaviors below were checked in the rendered DOM/browser. Where behavior can vary by browser/automation method, it is noted.

**Precondition for every test case:**

- Browser is open and the URL is loaded successfully.
- The relevant section is visible (scroll to it if needed).
- Each test case starts with a fresh page load unless the test case explicitly says otherwise.
- No unexpected dialog, overlay, or navigation is present before starting.
- For mouse/keyboard tests, the page has focus and the target element is interactable.

---

## 1. Verified Page Facts

### 1.1 Section 2 - Button Interactions

| Element | id | data-testid | aria-label | Type / State | Initial visible text |
|---|---|---|---|---|---|
| Single Click button | `single-click-btn` | `single-click-btn` | `Single click button` | Button, enabled | `Single Click` |
| Double Click button | `double-click-btn` | `double-click-btn` | `Double click button` | Button, enabled | `Double Click` |
| Right Click button | `right-click-btn` | `right-click-btn` | `Right click button` | Button, enabled | `Right Click Me` |
| Always Disabled button | `disabled-btn` | `disabled-btn` | `Disabled button` | Button, disabled | `Always Disabled` |
| Start 3s Timer button | `start-delay-btn` | `start-delay-btn` | `Start delay` | Button, enabled | `Start 3s Timer` |
| Delayed Enable button | `delayed-enable-btn` | `delayed-enable-btn` | `Delayed enable button` | Button, disabled initially | `Enables in 3s` |
| Relabel button | `relabel-btn` | `relabel-btn` | `Relabel button` | Button, enabled | `Original Label` |
| Single click result | — | `single-click-result` | — | Text | `No click yet` |
| Double click result | — | `double-click-result` | — | Text | `Not double-clicked` |
| Right click result | — | `right-click-result` | — | Text | `Not right-clicked` |
| Section container | `section-2` | — | — | Section | `Section 2: Button Interactions` |

**Verified behaviour:**

| Action | Expected result text / state |
|---|---|
| Single click `Single Click` | `Single clicked!` |
| Double click `Double Click` | `Double clicked!` |
| Right click `Right Click Me` | `Right click captured (context menu blocked)` |
| Click `Start 3s Timer` | `delayed-enable-btn` becomes enabled after ~3 seconds |
| Click `Original Label` / relabel button | Button text becomes `Clicked Label` |

### 1.2 Section 13 - Drag & Drop

| Element | id | data-testid | aria-label | Type / State | Initial visible text |
|---|---|---|---|---|---|
| Drag source | `drag-source` | `drag-source` | `Draggable item` | `draggable="true"` | `Drag me` |
| Drop zone | `drop-zone` | `drop-zone` | `Drop zone` | Drop target | `Drop here` |
| Drop result | — | `drop-result` | — | Text | `Nothing dropped` |
| Section container | `section-13` | — | — | Section | `Section 13: Drag & Drop` |

**Verified behaviour:**

| Action | Expected result text |
|---|---|
| Drag `Drag me` and drop onto `Drop here` | `Item dropped successfully` |

### 1.3 Section 14 - Hover Menu

| Element | id | data-testid | aria-label | Type / State | Visible text |
|---|---|---|---|---|---|
| Hover trigger | `hover-menu-trigger` | `hover-menu-trigger` | `Hover menu trigger` | Button | `Hover me` |
| Submenu | — | `hover-submenu` | `Hover submenu` | Hidden before hover; visible on hover (`group-hover:block`) | Contains 3 items |
| Submenu item 1 | — | `submenu-item-1` | — | List item | `Submenu item 1` |
| Submenu item 2 | — | `submenu-item-2` | — | List item | `Submenu item 2` |
| Submenu item 3 | — | `submenu-item-3` | — | List item | `Submenu item 3` |
| Section container | `section-14` | — | — | Section | `Section 14: Hover Menu` |

### 1.4 Section 15 - Tooltip

| Element | id | data-testid | aria-label / role | Type / State | Visible text |
|---|---|---|---|---|---|
| Tooltip trigger | `tooltip-trigger` | `tooltip-trigger` | `aria-label="Tooltip trigger"` | Span/text trigger | `Hover for tooltip` |
| Tooltip bubble | — | `tooltip-bubble` | `role="tooltip"` | Hidden before hover; visible on hover (`group-hover:block`) | `This is the tooltip text` |
| Section container | `section-15` | — | — | Section | `Section 15: Tooltip` |

### 1.5 Section 26 - Keyboard Actions

| Element | id | data-testid | aria-label | Type / State | Initial visible text |
|---|---|---|---|---|---|
| Keyboard input | `keyboard-input` | `keyboard-input` | `Keyboard input` | `type="text"`, placeholder `Press any key` | Empty input |
| Last key result | — | `keyboard-result` | — | Text | `Last key: None` |
| Arrow counter | — | `arrow-counter` | — | Text | `Arrow counter: 0` |
| Section container | `section-26` | — | — | Section | `Section 26: Keyboard Actions` |

**Verified behaviour:**

| Action | Expected result |
|---|---|
| Focus input and press `a` | `Last key: a` |
| Press `ArrowUp` from counter 0 | `Arrow counter: 1` |
| Press `ArrowDown` from counter 1 | `Arrow counter: 0` |

### 1.6 Section 27 - Slider

| Element | id | data-testid | aria-label | Type / State | Initial value / text |
|---|---|---|---|---|---|
| Slider input | `slider-input` | `slider-input` | `Slider` | `type="range"`, `min="0"`, `max="100"`, `value="50"` | `50` |
| Slider result | — | `slider-result` | — | Text | `Value: 50` |
| Section container | `section-27` | — | — | Section | `Section 27: Slider` |

**Verified behaviour:**

| Action | Expected result |
|---|---|
| Focus slider and press `ArrowRight` from 50 | `Value: 51` |
| Press `ArrowLeft` from 51 | `Value: 50` |

### 1.7 Section 29 - Resizable Element

| Element | id | data-testid | aria-label | Type / State | Initial style / text |
|---|---|---|---|---|---|
| Resizable box | `resizable-box` | `resizable-box` | `Resizable box` | `div` with CSS resize | Text: `Drag my bottom-right corner to resize me.` |
| Section container | `section-29` | — | — | Section | `Section 29: Resizable Element` |

**Initial style (verified):** `resize:both; overflow:auto; min-width:120px; min-height:80px; width:200px; height:100px`.

---

## 2. Test Cases

### 2.1 Section 2 - Button Interactions

#### TC-MK-01 — Section 2 UI validation

| S.No | Step | Action | Expected Result / Assertion |
|---|---|---|---|
| 1 | Navigate | Open `https://www.sreenidhirajakrishnan.com/practice` and scroll to Section 2 | Page loads successfully; `Section 2: Button Interactions` heading is visible. |
| 2 | Check description | Read the text below the heading | Text is `Practise single click, double click, right click, disabled buttons, a button that enables after 3s, and a self-relabelling button.` |
| 3 | Check buttons | Locate all buttons in Section 2 | `Single Click`, `Double Click`, `Right Click Me`, `Always Disabled`, `Start 3s Timer`, `Enables in 3s`, and `Original Label` are visible. |
| 4 | Check enabled states | Inspect button states | Single Click, Double Click, Right Click Me, Start 3s Timer, and Original Label are enabled. Always Disabled and Enables in 3s are disabled initially. |
| 5 | Check attributes | Inspect `id`, `data-testid`, and `aria-label` for each button | Attributes match section 1.1. |
| 6 | Check initial results | Read the three result lines | `single-click-result` = `No click yet`; `double-click-result` = `Not double-clicked`; `right-click-result` = `Not right-clicked`. |

#### TC-MK-02 — Single click action

| S.No | Step | Action | Expected Result / Assertion |
|---|---|---|---|
| 1 | Precheck | Read `[data-testid="single-click-result"]` | Text is exactly `No click yet`. |
| 2 | Click | Click `[data-testid="single-click-btn"]` once | Click action is accepted. |
| 3 | Assert result | Read `[data-testid="single-click-result"]` | Text is exactly `Single clicked!`. |
| 4 | Repeat click | Click the same button again | Result remains `Single clicked!` or updates consistently with page behavior; no error occurs. |
| 5 | Postcheck | Verify button and URL | Button remains visible and enabled; URL remains `/practice`. |

#### TC-MK-03 — Double click action

| S.No | Step | Action | Expected Result / Assertion |
|---|---|---|---|
| 1 | Precheck | Read `[data-testid="double-click-result"]` | Text is exactly `Not double-clicked`. |
| 2 | Double click | Double-click `[data-testid="double-click-btn"]` | Double click action is accepted. |
| 3 | Assert result | Read `[data-testid="double-click-result"]` | Text is exactly `Double clicked!`. |
| 4 | Single click check | On a fresh load, single-click the double click button | Result should not incorrectly show `Double clicked!` unless the page treats it as double click; verify actual behavior. |
| 5 | Postcheck | Verify button and URL | Button remains visible and enabled; URL remains `/practice`. |

#### TC-MK-04 — Right click / context click action

| S.No | Step | Action | Expected Result / Assertion |
|---|---|---|---|
| 1 | Precheck | Read `[data-testid="right-click-result"]` | Text is exactly `Not right-clicked`. |
| 2 | Right click | Perform right click/context click on `[data-testid="right-click-btn"]` | Right click action is captured by the page. |
| 3 | Assert result | Read `[data-testid="right-click-result"]` | Text is exactly `Right click captured (context menu blocked)`. |
| 4 | Context menu check | Observe browser/page behavior during right click | Native browser context menu is blocked/suppressed for this button as indicated by result text. |
| 5 | Postcheck | Verify button and URL | Button remains visible and enabled; URL remains `/practice`. |

**Playwright hint:**

```ts
await page.getByTestId("right-click-btn").click({ button: "right" });
await expect(page.getByTestId("right-click-result"))
  .toHaveText("Right click captured (context menu blocked)");
```

#### TC-MK-05 — Always disabled button

| S.No | Step | Action | Expected Result / Assertion |
|---|---|---|---|
| 1 | Locate | Find `[data-testid="disabled-btn"]` | Button is visible. |
| 2 | Check text | Read button text | Text is exactly `Always Disabled`. |
| 3 | Check state | Assert disabled state | Button is disabled. |
| 4 | Click attempt | Attempt to click the button using force only if testing negative automation behavior; otherwise verify normal click is not actionable | Button should not trigger an enabled action. Normal user click should have no effect. |
| 5 | Postcheck | Recheck state after page interaction | Button remains disabled. |

#### TC-MK-06 — Delayed enable button after 3 seconds

| S.No | Step | Action | Expected Result / Assertion |
|---|---|---|---|
| 1 | Precheck | Read delayed button state and text | `[data-testid="delayed-enable-btn"]` is disabled and text is `Enables in 3s`. |
| 2 | Start timer | Click `[data-testid="start-delay-btn"]` | Timer action starts; no error occurs. |
| 3 | Immediate check | Check delayed button immediately after click | Button may still be disabled during the delay period. |
| 4 | Wait and assert | Wait for enable condition (timeout > 3s) | `[data-testid="delayed-enable-btn"]` becomes enabled. |
| 5 | Postcheck | Verify start button and delayed button | Both buttons remain visible; URL remains `/practice`. |

**Playwright hint:**

```ts
await expect(page.getByTestId("delayed-enable-btn")).toBeDisabled();
await page.getByTestId("start-delay-btn").click();
await expect(page.getByTestId("delayed-enable-btn")).toBeEnabled({ timeout: 5000 });
```

#### TC-MK-07 — Relabel button on click

| S.No | Step | Action | Expected Result / Assertion |
|---|---|---|---|
| 1 | Precheck | Read `[data-testid="relabel-btn"]` text | Text is exactly `Original Label`. |
| 2 | Click | Click the relabel button | Click is accepted. |
| 3 | Assert | Read button text after click | Text is exactly `Clicked Label`. |
| 4 | Repeat click | Click the button again on same page state | Verify whether label remains `Clicked Label` or toggles; assert actual observed behavior. No error should occur. |
| 5 | Postcheck | Reload page | After reload, button returns to `Original Label`. |

---

### 2.2 Section 13 - Drag & Drop

#### TC-MK-08 — Section 13 UI validation

| S.No | Step | Action | Expected Result / Assertion |
|---|---|---|---|
| 1 | Navigate | Scroll to Section 13 | Heading `Section 13: Drag & Drop` is visible. |
| 2 | Check description | Read description text | Text is `Practise native HTML5 drag and drop: drag the source onto the drop zone.` |
| 3 | Check source | Locate drag source | `Drag me` is visible, has `draggable="true"`, and attributes match section 1.2. |
| 4 | Check drop zone | Locate drop zone | `Drop here` is visible and attributes match section 1.2. |
| 5 | Check initial result | Read `[data-testid="drop-result"]` | Text is exactly `Nothing dropped`. |

#### TC-MK-09 — Drag source and drop into drop zone

| S.No | Step | Action | Expected Result / Assertion |
|---|---|---|---|
| 1 | Precheck | Read drop result | Text is exactly `Nothing dropped`. |
| 2 | Drag and drop | Drag `[data-testid="drag-source"]` onto `[data-testid="drop-zone"]` | Drop action is performed successfully. |
| 3 | Assert result | Read `[data-testid="drop-result"]` | Text is exactly `Item dropped successfully`. |
| 4 | Postcheck | Verify source, target, and URL | Source and drop zone remain visible; URL remains `/practice`. |
| 5 | Repeat action | Perform drag and drop again on fresh load or same state as applicable | Result becomes/remains `Item dropped successfully`; no page error occurs. |

**Playwright hint:**

```ts
await page.getByTestId("drag-source").dragTo(page.getByTestId("drop-zone"));
await expect(page.getByTestId("drop-result")).toHaveText("Item dropped successfully");
```

#### TC-MK-10 — Drag source outside drop zone (negative)

| S.No | Step | Action | Expected Result / Assertion |
|---|---|---|---|
| 1 | Precheck | Fresh load; read drop result | Text is `Nothing dropped`. |
| 2 | Drag outside | Drag source and release outside the drop zone (e.g., empty page area) | Drop should not be completed on the drop zone. |
| 3 | Assert result | Read `[data-testid="drop-result"]` | Result should remain `Nothing dropped` unless page defines different behavior; verify actual behavior. |
| 4 | Postcheck | Verify UI state | Source and drop zone still visible and usable. |

---

### 2.3 Section 14 - Hover Menu

#### TC-MK-11 — Section 14 UI validation

| S.No | Step | Action | Expected Result / Assertion |
|---|---|---|---|
| 1 | Navigate | Scroll to Section 14 | Heading `Section 14: Hover Menu` is visible. |
| 2 | Check description | Read description text | Text is `Practise hovering a menu item to reveal a submenu (Actions class hover/move-to-element).` |
| 3 | Check trigger | Locate hover trigger | `Hover me` button is visible and enabled. |
| 4 | Check submenu default state | Inspect submenu before hover | `[data-testid="hover-submenu"]` is hidden/not visible. |
| 5 | Check attributes | Inspect trigger and submenu attributes | Attributes match section 1.3. |

#### TC-MK-12 — Hover reveals submenu

| S.No | Step | Action | Expected Result / Assertion |
|---|---|---|---|
| 1 | Precheck | Confirm submenu is hidden | Submenu is not visible before hover. |
| 2 | Hover | Move mouse over `[data-testid="hover-menu-trigger"]` | Hover action is triggered. |
| 3 | Assert submenu visibility | Check `[data-testid="hover-submenu"]` | Submenu becomes visible. |
| 4 | Assert items | Read submenu items | Items are exactly `Submenu item 1`, `Submenu item 2`, `Submenu item 3`. |
| 5 | Move away | Move mouse away from trigger/submenu | Submenu hides again as per CSS hover behavior. |

**Playwright hint:**

```ts
await expect(page.getByTestId("hover-submenu")).toBeHidden();
await page.getByTestId("hover-menu-trigger").hover();
await expect(page.getByTestId("hover-submenu")).toBeVisible();
await expect(page.getByTestId("submenu-item-1")).toHaveText("Submenu item 1");
```

#### TC-MK-13 — Hover submenu stability

| S.No | Step | Action | Expected Result / Assertion |
|---|---|---|---|
| 1 | Hover trigger | Hover over `Hover me` | Submenu is visible. |
| 2 | Move within submenu | Move pointer over submenu items | Submenu remains visible while pointer is within hover area. |
| 3 | Click/inspect item | Hover/click a submenu item if clickable | Item is readable; no unexpected navigation unless defined. |
| 4 | Move out | Move pointer outside menu area | Submenu becomes hidden. |

---

### 2.4 Section 15 - Tooltip

#### TC-MK-14 — Section 15 UI validation

| S.No | Step | Action | Expected Result / Assertion |
|---|---|---|---|
| 1 | Navigate | Scroll to Section 15 | Heading `Section 15: Tooltip` is visible. |
| 2 | Check description | Read description text | Text is `Practise triggering and reading a tooltip that appears on hover.` |
| 3 | Check trigger | Locate tooltip trigger | `Hover for tooltip` is visible. |
| 4 | Check tooltip default state | Inspect tooltip before hover | `[data-testid="tooltip-bubble"]` is hidden/not visible. |
| 5 | Check tooltip attributes | Inspect tooltip element | Has `data-testid="tooltip-bubble"` and `role="tooltip"`. |

#### TC-MK-15 — Tooltip appears on hover

| S.No | Step | Action | Expected Result / Assertion |
|---|---|---|---|
| 1 | Precheck | Confirm tooltip is hidden | Tooltip is not visible before hover. |
| 2 | Hover | Move mouse over `[data-testid="tooltip-trigger"]` | Hover action is triggered. |
| 3 | Assert visibility | Check `[data-testid="tooltip-bubble"]` | Tooltip becomes visible. |
| 4 | Assert text | Read tooltip text | Text is exactly `This is the tooltip text`. |
| 5 | Move away | Move mouse away from trigger | Tooltip hides again. |

**Playwright hint:**

```ts
await expect(page.getByTestId("tooltip-bubble")).toBeHidden();
await page.getByTestId("tooltip-trigger").hover();
await expect(page.getByTestId("tooltip-bubble")).toBeVisible();
await expect(page.getByTestId("tooltip-bubble")).toHaveText("This is the tooltip text");
```

---

### 2.5 Section 26 - Keyboard Actions

#### TC-MK-16 — Section 26 UI validation

| S.No | Step | Action | Expected Result / Assertion |
|---|---|---|---|
| 1 | Navigate | Scroll to Section 26 | Heading `Section 26: Keyboard Actions` is visible. |
| 2 | Check description | Read description text | Text is `Practise sending keys: type here and watch the last key; Arrow Up/Down change the counter. Try Enter, Tab and arrows.` |
| 3 | Check input | Locate keyboard input | Input is visible, enabled, has placeholder `Press any key`, and attributes match section 1.5. |
| 4 | Check initial result | Read last key result | Text is exactly `Last key: None`. |
| 5 | Check initial counter | Read arrow counter | Text is exactly `Arrow counter: 0`. |

#### TC-MK-17 — Last key updates for character keys

| S.No | Step | Action | Expected Result / Assertion |
|---|---|---|---|
| 1 | Precheck | Read `[data-testid="keyboard-result"]` | Text is `Last key: None`. |
| 2 | Focus input | Click/focus `[data-testid="keyboard-input"]` | Input receives focus. |
| 3 | Press character key | Press `a` | Result updates to `Last key: a`. |
| 4 | Press another character | Press `b` (or another key) | Result updates to the last pressed key value as displayed by the page. |
| 5 | Postcheck | Verify input remains usable | Input is still visible and focused/usable; no error occurs. |

#### TC-MK-18 — Last key updates for special keys

| S.No | Step | Action | Expected Result / Assertion |
|---|---|---|---|
| 1 | Focus input | Focus `[data-testid="keyboard-input"]` | Input receives focus. |
| 2 | Press Enter | Press `Enter` | Result updates to `Last key: Enter` (verified). |
| 3 | Press Tab | Press `Tab` | Verify actual result/focus behavior. Key result may update if page captures it; focus may move according to browser tab order. |
| 4 | Press Escape | Press `Escape` | Verify actual displayed key name in `keyboard-result`. |
| 5 | Postcheck | Check page state | No unexpected navigation or page error occurs. |

**Playwright hint:**

```ts
const input = page.getByTestId("keyboard-input");
await input.focus();
await page.keyboard.press("a");
await expect(page.getByTestId("keyboard-result")).toHaveText("Last key: a");
await page.keyboard.press("Enter");
await expect(page.getByTestId("keyboard-result")).toHaveText("Last key: Enter");
```

#### TC-MK-19 — Arrow Up/Down changes arrow counter

| S.No | Step | Action | Expected Result / Assertion |
|---|---|---|---|
| 1 | Precheck | Read `[data-testid="arrow-counter"]` | Text is exactly `Arrow counter: 0`. |
| 2 | Focus input | Focus `[data-testid="keyboard-input"]` | Input receives focus. |
| 3 | Press ArrowUp | Press `ArrowUp` once | Counter becomes `Arrow counter: 1`. |
| 4 | Press ArrowUp again | Press `ArrowUp` again | Counter becomes `Arrow counter: 2`. |
| 5 | Press ArrowDown | Press `ArrowDown` once | Counter becomes `Arrow counter: 1`. |
| 6 | Postcheck | Verify result line behavior | Counter updates in place; no duplicate counter line is added. |

#### TC-MK-20 — Keyboard actions state reset on reload

| S.No | Step | Action | Expected Result / Assertion |
|---|---|---|---|
| 1 | Perform actions | Press a key and change arrow counter | `keyboard-result` and `arrow-counter` show updated values. |
| 2 | Reload | Reload the page | Page reloads successfully. |
| 3 | Assert reset | Read keyboard result and counter | `Last key: None` and `Arrow counter: 0`. |

---

### 2.6 Section 27 - Slider

#### TC-MK-21 — Section 27 UI validation

| S.No | Step | Action | Expected Result / Assertion |
|---|---|---|---|
| 1 | Navigate | Scroll to Section 27 | Heading `Section 27: Slider` is visible. |
| 2 | Check description | Read description text | Text is `Practise moving a range slider and reading its live value.` |
| 3 | Check slider attributes | Inspect slider input | `id="slider-input"`, `data-testid="slider-input"`, `type="range"`, `min="0"`, `max="100"`, `value="50"`. |
| 4 | Check initial result | Read `[data-testid="slider-result"]` | Text is exactly `Value: 50`. |

#### TC-MK-22 — Change slider value using keyboard

| S.No | Step | Action | Expected Result / Assertion |
|---|---|---|---|
| 1 | Precheck | Read slider result | Text is `Value: 50`. |
| 2 | Focus slider | Focus `[data-testid="slider-input"]` | Slider receives focus. |
| 3 | Press ArrowRight | Press `ArrowRight` | Result becomes `Value: 51`. |
| 4 | Press ArrowLeft | Press `ArrowLeft` | Result becomes `Value: 50`. |
| 5 | Boundary check | Press `ArrowLeft` repeatedly near min or set to min and verify | Value should not go below `0`; result should display `Value: 0` at minimum. |
| 6 | Boundary check max | Move toward max and verify | Value should not go above `100`; result should display `Value: 100` at maximum. |

**Playwright hint:**

```ts
const slider = page.getByTestId("slider-input");
await expect(page.getByTestId("slider-result")).toHaveText("Value: 50");
await slider.focus();
await page.keyboard.press("ArrowRight");
await expect(page.getByTestId("slider-result")).toHaveText("Value: 51");
```

#### TC-MK-23 — Change slider value using mouse

| S.No | Step | Action | Expected Result / Assertion |
|---|---|---|---|
| 1 | Precheck | Read initial value | `Value: 50`. |
| 2 | Drag slider thumb | Click and drag the slider thumb to a new position | Slider thumb moves. |
| 3 | Assert result | Read `[data-testid="slider-result"]` | Result updates to `Value: <new value>` matching the slider position. |
| 4 | Click track | Click on slider track at a different position (if supported) | Slider value/result updates accordingly. |
| 5 | Postcheck | Verify value within bounds | Value is between `0` and `100` inclusive. |

---

### 2.7 Section 29 - Resizable Element

#### TC-MK-24 — Section 29 UI validation

| S.No | Step | Action | Expected Result / Assertion |
|---|---|---|---|
| 1 | Navigate | Scroll to Section 29 | Heading `Section 29: Resizable Element` is visible. |
| 2 | Check description | Read description text | Text is `Practise resizing an element by dragging its bottom-right handle.` |
| 3 | Check box | Locate `[data-testid="resizable-box"]` | Box is visible with text `Drag my bottom-right corner to resize me.` |
| 4 | Check initial style | Inspect box style | Style includes `resize:both; overflow:auto; min-width:120px; min-height:80px; width:200px; height:100px`. |
| 5 | Check attributes | Inspect `id`, `data-testid`, `aria-label` | `id="resizable-box"`, `data-testid="resizable-box"`, `aria-label="Resizable box"`. |

#### TC-MK-25 — Resize box by dragging bottom-right handle

| S.No | Step | Action | Expected Result / Assertion |
|---|---|---|---|
| 1 | Precheck | Get initial bounding box/size of resizable box | Initial width is ~200px and height is ~100px (or computed equivalent). |
| 2 | Locate handle | Move mouse to bottom-right corner/resize handle area of the box | Cursor should be in resize handle region. |
| 3 | Drag | Click, hold, drag down-right by a visible offset, then release | Box resize interaction is performed. |
| 4 | Assert size | Measure bounding box/size after drag | Width and height are greater than initial values; values respect min constraints (`>=120px`, `>=80px`). |
| 5 | Postcheck | Verify content and visibility | Box remains visible and text remains readable; no page error occurs. |

**Automation note:** CSS `resize: both` uses the browser's native resize handle. Synthetic mouse drag may not resize it consistently across browsers/headless modes. If automation is flaky, verify with real browser interaction or use browser-specific handling. Assert final size is greater than initial size with tolerance.

#### TC-MK-26 — Resize box to smaller size within minimum limits

| S.No | Step | Action | Expected Result / Assertion |
|---|---|---|---|
| 1 | Precheck | Ensure box is at initial or enlarged size | Current size is known. |
| 2 | Drag inward | Drag bottom-right handle up-left to reduce size | Box shrinks. |
| 3 | Assert min constraints | Try reducing below minimum size | Box should not go below `min-width:120px` and `min-height:80px`. |
| 4 | Postcheck | Verify box remains usable | Box is still visible, not collapsed/broken, and content is still present. |

---

## 3. Negative / Edge / State Test Cases

| TC ID | Test Scenario | Steps | Expected Result |
|---|---|---|---|
| TC-MK-27 | Actions do not cause unwanted navigation | Perform single click, double click, right click, drag-drop, hover, tooltip, keyboard, slider, and resize actions | URL remains `https://www.sreenidhirajakrishnan.com/practice` (or `/practice`) unless a test explicitly opens a new page. |
| TC-MK-28 | Result/text updates in place | Trigger any action that updates a result line/counter | Existing result element updates its text; no duplicate result element is added. |
| TC-MK-29 | Reload resets interactive state | Perform actions in Sections 2, 13, 26, 27; reload page | Results/labels/counters return to initial state: `No click yet`, `Not double-clicked`, `Not right-clicked`, `Original Label`, `Enables in 3s` disabled, `Nothing dropped`, `Last key: None`, `Arrow counter: 0`, `Value: 50`, resizable box initial size. |
| TC-MK-30 | Hover elements hide after pointer leaves | Hover submenu and tooltip, then move pointer away | Submenu and tooltip become hidden again. |
| TC-MK-31 | Keyboard focus behavior | Use Tab to navigate to keyboard input and slider | Focus moves to interactive controls; focused element has visible focus indicator (visual check). |
| TC-MK-32 | Rapid repeated actions | Rapidly click/double-click/right-click or rapidly press arrow keys | Page handles events without crash; final state is consistent with the last handled action. |
| TC-MK-33 | Cross-browser consistency | Run mouse and keyboard cases in Chromium, Firefox, and WebKit | Core behaviors, result strings, and visibility states match this document; note any browser-specific differences for right-click/context menu, drag-drop, or CSS resize handle. |

---

## 4. Notes for Automation

- **Locator preference:** Prefer stable locators like `getByTestId`, `#id`, or role+name where unique. This page provides good `id`, `data-testid`, and `aria-label` attributes.
- **Right click:** Use `locator.click({ button: 'right' })` in Playwright. Assert the result text; do not rely on visual context menu unless specifically testing browser UI.
- **Double click:** Use `locator.dblclick()`. Avoid mixing single and double click on same element in one unstable flow unless separated by fresh state.
- **Delayed button:** Use explicit expect with timeout, e.g. `await expect(locator).toBeEnabled({ timeout: 5000 })`. Do not use hard sleeps except debugging.
- **Hover:** Submenu and tooltip use CSS `group-hover:block`; `locator.hover()` is usually sufficient. Assert with `toBeVisible()` / `toBeHidden()`.
- **Drag and drop:** Try `await source.dragTo(target)` first. If HTML5 drag events are not triggered in a specific environment, fall back to manual mouse events or `dispatchEvent`-based drag simulation.
- **Keyboard actions:** Focus the input before sending keys. Use `page.keyboard.press('ArrowUp')` / `ArrowDown` / `Enter` as needed. Assert exact result strings.
- **Slider:** For range inputs, prefer `focus()` + `keyboard.press('ArrowRight'/'ArrowLeft')` for deterministic changes. Mouse drag can be used for broader movement but may be less precise.
- **Resizable element:** CSS resize handle automation can be flaky. If `page.mouse` drag on bottom-right corner fails, confirm manually in headed browser and consider documenting as browser-native behavior limitation.
- **Fresh state:** Reload before independent tests to avoid state leakage from previous clicks, counter changes, or slider movement.
- **Assertion style:** Use exact text assertions for result lines where strings are known. Include URL checks for actions that should not navigate.
