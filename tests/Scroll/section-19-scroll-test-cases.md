# Test Cases: Scrolling (5 Automation Scenarios)

**Application Used:** Automation Practice Playground  
**URL:** https://www.sreenidhirajakrishnan.com/practice  
**Section covered:** Section 19: Scroll Testing, plus page-level scrolling that affects it  
**What the section says:** Practise scrolling a far-away element into view before asserting on it.

**Focus:** Beginner‑level scrolling actions that cover the most common Playwright APIs
(page.goto, getByTestId, scrollIntoViewIfNeeded, mouse.wheel, anchor‑link hash navigation). No advanced patterns such as parallel test execution, API calls, or web‑authentication are included.

**Verified on:** 2 December 2026. Checked in Chromium at 1440×900, 1366×768, 1280×900, 1279×900, 1024×900, 768×1024 and 390×844. Core checks repeated in Firefox and WebKit.

**Precondition for every test case:**

- Fresh page load, no `#hash`, unless the test says otherwise.
- Page starts at scroll position 0.
- Viewport is 1440×900 unless the test says otherwise.
- No dialog, modal, or menu is open.
- The fixed purchase toast may appear after a few seconds. Avoid clicking the bottom-left area while it is visible.

---

## 1. Verified Facts

| Item | Verified value |
|---|---|
| Section 19 | `#section-19`, heading `Section 19: Scroll Testing`, description `Practise scrolling a far-away element into view before asserting on it.` |
| Spacer | `[data-testid="scroll-spacer"]`, rendered height **1200px** |
| Target | `#scroll-target` / `[data-testid="scroll-target"]`, text `You scrolled to me`, 20px high, 16px below the spacer |
| Target on load | In the DOM and CSS-visible, but below the viewport |
| Header | `header`, sticky, `top: 0`, height **65px**, `z-index: 40` |
| Anchor offset | Sections have `scroll-margin-top: 96px`; after an anchor click, section top ≈96px and header bottom = 65px (31px gap) |
| Smooth scroll | Computed `scroll-behavior: auto`; anchor jumps are instant |
| Sidebar | `nav[aria-label="Practice sections"]`, 30 links; sticky only at ≥1280px, top 96px |
| Sidebar internal scroll | 72px at 1440×900; 204px at 1366×768 |
| Mobile horizontal scroll | **Defect:** 390px viewport is 393px wide (3px). 375px = 18px, 360px = 33px, 320px = 73px, 414px = 0px |
| Playwright | `isVisible()` is true on load; `toBeInViewport()` is false |
| Promo strip | Optional strip above header: 36px desktop / 56px mobile. It shifts absolute page positions and may be absent. |

> Absolute `scrollY` values shift when the promo strip is absent. Assert relative positions, not exact page coordinates.

---

## 2. Test Cases

**Focus reminder:** These test cases are written for beginners – they use only the most common Playwright APIs (goto, getBy* selectors, scrollIntoViewIfNeeded, mouse.wheel, basic anchor‑link navigation). No advanced concepts such as test.describe parallelism, API testing, or web‑authentication are included.

### TC-SC-01 — Page scrolling and visibility assertions

**Goal:** Prove the target is in the DOM but not in the viewport, then scroll it into view using wheel and keyboard.

| No | Step | Expected Result |
|---|---|---|
| 1 | Load the page and locate `#scroll-target` | `toBeVisible()` passes; `not.toBeInViewport()` passes; `boundingBox().y` is greater than the viewport height |
| 2 | Move mouse to page centre and wheel down 6000px | Page scrolls; target becomes `toBeInViewport()`; text is still `You scrolled to me` |
| 3 | Scroll past the target (for example to 7000px) | Target is `toBeVisible()` but `not.toBeInViewport()` |
| 4 | Press `Home`, `End`, `PageDown`, `ArrowDown` | Home = top, End = max scroll, PageDown = about one viewport, ArrowDown = small move; header stays sticky |
| 5 | Scroll back to the target using the offset from TC-SC-02 | Target is in the viewport again |

**Hint:** `isVisible()` means CSS-visible, not on screen. Use `toBeInViewport()` or `boundingBox()` for scroll assertions. Move the mouse over the page before using `mouse.wheel()`.

---

### TC-SC-02 — Scroll-to-element methods

**Goal:** Know which scrolling method to use and which one hides the target under the sticky header.

| No | Step | Expected Result |
|---|---|---|
| 1 | Run `target.scrollIntoView()` | Target top ≈0px and is covered by the 65px header. Do not use this for a user-visible assertion |
| 2 | Run `window.scrollTo(0, targetDocTop - 96)` | Target top ≈96px, about 31px below the header |
| 3 | Run `target.scrollIntoView({ block: "center" })` | Target is centred (top ≈440px in a 900px viewport) and fully visible |
| 4 | Run `await target.scrollIntoViewIfNeeded()` | Target is in the viewport and not under the header |
| 5 | From the top, click the offscreen `#increment-btn` | Playwright scrolls it into view automatically; counter becomes `Counter: 1`; no manual scroll was needed |

**Hint:** Sticky header = 65px and sections use `scroll-margin-top: 96px`. Default `scrollIntoView()` aligns to the top and gets covered. Prefer `scrollIntoViewIfNeeded()` or subtract 96px manually.

---

### TC-SC-03 — Anchor links, hash, and sticky header

**Goal:** Cover anchor navigation, direct hash URLs, reload, back/forward, and the 96px section offset.

| No | Step | Expected Result |
|---|---|---|
| 1 | Click `nav[aria-label="Practice sections"] a[href="#section-19"]` | Hash is `#section-19`; section top ≈96px; header bottom = 65px; target is still below the viewport (≈1405px) because of the 1200px spacer |
| 2 | Open `/practice#section-19` directly, then reload | Same position; hash is kept; target is still below the viewport |
| 3 | Click the Section 1 link, then the Section 30 link | Each section top ≈96px, heading visible below the header |
| 4 | Scroll to 2500, click `#section-19`, then `goBack()` and `goForward()` | Back restores 2500; Forward restores the Section 19 position and hash |
| 5 | Scroll to 5000, reload, then wheel manually | Scroll restores to about 5000 (±100, browser-dependent); manual scrolling does not change the hash |

**Hint:** Hash navigation is instant and does not reload the page. Assert the URL with `toHaveURL(/#section-19$/)`; `goBack()` / `goForward()` restore scroll positions automatically.

---

### TC-SC-04 — Sticky sidebar and nested scrolling

**Goal:** Cover a sticky scroll container, its internal scroll limit, and scroll chaining to the page.

| No | Step | Expected Result |
|---|---|---|
| 1 | At 1440×900, scroll the page to 2000px | Sidebar is sticky at top 96px; height ≈788px; content height 858px > visible height 786px |
| 2 | Hover the sidebar and wheel down 200px | Sidebar `scrollTop` reaches 72px; page `scrollY` stays 2000 |
| 3 | Wheel down another 600px over the sidebar | Sidebar stays at 72px; page scrolls to about 2600px (scroll chaining) |
| 4 | Scroll the sidebar to its bottom and click `a[href="#section-30"]` | Page scrolls to Section 30 at ≈96px; hash becomes `#section-30` |
| 5 | Set viewport to 1279px and scroll | Sidebar is `position: static` and scrolls away with the page |

**Hint:** Wheel events scroll the element under the pointer. Hover the sidebar first; once it reaches its internal maximum, further wheel events chain to the page.

---

### TC-SC-05 — Responsive and cross-browser scrolling

**Goal:** Cover horizontal overflow, mobile layout, and relative cross-browser assertions.

| No | Step | Expected Result |
|---|---|---|
| 1 | Check 1440, 1280, 1024 and 768 widths | `scrollWidth === clientWidth`; no horizontal scrollbar; `scrollX` stays 0 |
| 2 | Set viewport to 390×844 and scroll to Section 19 | Heading, spacer, and target are present; target is reachable; header is sticky; sidebar is static |
| 3 | At 390px, run `window.scrollTo(100, 0)` | Current behaviour: `scrollX` becomes 3px. **Defect:** expected no horizontal scroll. Repeat at 375, 360, 320, 414 |
| 4 | Run TC-SC-01 to TC-SC-03 in Chromium, Firefox and WebKit | Section top ≈96px; default `scrollIntoView()` hides the target under the header in all three; sidebar is sticky at 1440px; do not assert exact `scrollY` or document height |
| 5 | Check the promo strip across browsers | The strip may be absent (for example in WebKit); header may start at 0. Do not assert the strip universally |

**Hint:** Compare `scrollWidth` with `clientWidth` for horizontal overflow. Use relative assertions (`target.top >= header.bottom`); exact `scrollY` and document height differ per browser.

---

## 3. Notes for Automation

- **Visibility:** Use `toBeInViewport()` or `boundingBox()` to prove the element is on screen. `toBeVisible()` only checks CSS visibility.
- **Sticky header:** Header = 65px, section offset = 96px. Use `scrollIntoViewIfNeeded()`, `scrollIntoView({ block: "center" })`, or subtract 96px manually. Do not use default `scrollIntoView()`.
- **No hardcoded `scrollY`:** The optional promo strip shifts the page by 36px desktop / 56px mobile. Assert relative positions such as `target.top >= header.bottom`.
- **Wheel:** `page.mouse.wheel(0, 6000)` works in Chromium. Wheel distance varies by browser/OS; assert that the page moved and the target is visible.
- **Sidebar:** Hover it before wheeling. It scrolls internally to 72px at 1440×900, then further wheel events chain to the page.
- **Mobile:** The 3px horizontal overflow at 390px is a real defect. If the requirement is no horizontal scroll, the test should fail and be reported.
- **Toast:** The fixed purchase toast can intercept clicks in the bottom-left for a few seconds. Avoid that area or wait for it to hide.
- **Cross-browser:** Assert relative positions and visibility, not exact `scrollY` values. Document heights differ between Chromium, Firefox, and WebKit.
- **Fresh state:** Reload before each independent test case to avoid scroll restoration or state leakage.

**Playwright examples:**

```ts
const target = page.getByTestId("scroll-target");

await expect(target).toBeVisible();
await expect(target).not.toBeInViewport();

await target.scrollIntoViewIfNeeded();
await expect(target).toBeInViewport();

const targetBox = await target.boundingBox();
const headerBox = await page.locator("header").boundingBox();
expect(targetBox!.y).toBeGreaterThanOrEqual(headerBox!.height);
```
