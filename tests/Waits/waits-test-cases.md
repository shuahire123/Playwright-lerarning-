# Test Cases: Playwright Waits Practice — 8 Comprehensive Test Cases (1 per Wait API)

**Application Used:** Automation Practice Playground  
**URL:** https://www.sreenidhirajakrishnan.com/practice  
**Section/Topic:** Playwright Waits — **8 wait APIs, 1 comprehensive test case each (8 TCs total)**  
**APIs covered:** `waitForLoadState('domcontentloaded')`, `waitForLoadState('load')`, `waitForLoadState('networkidle')`, `waitForSelector()`, `waitForURL()`, `waitForFunction()`, `waitForEvent()` (popup, download, dialog), `waitForTimeout()` (debugging only)  
**What the page says:** "30 sections, every element you actually need to practise UI automation: forms, dynamic content, waits, tables, alerts, modals, iframes, shadow DOM, drag & drop, flaky elements and more."

> **Note on the URL:** The requested URL `https://www.sreenidhirajakrishnan.com/create` returns **HTTP 404** (checked in a real browser on 25 December 2026 - "This page could not be found", no redirect). This document therefore targets the live playground page `/practice`.

**Verified on:** 25 December 2026 - Chromium at 1440x900 (default); key waits repeated in Firefox 157.0 and WebKit 27.2 where marked. Playwright 1.64.1.

**Focus:** Beginner-friendly, web-first wait practice using the most common Playwright wait APIs. No advanced patterns (no API testing, no parallel workers, no custom fixtures, no route interception). Every test case is about **how to wait** for page load, elements, URLs, in-page conditions, events and - only for debugging - time.

## Test Suite Shape

Each wait topic has **exactly one comprehensive, multi-step test case** that folds in every positive, edge, state, cleanup and wrapped-negative check for that API. Every step is written so the single test case passes end to end.

| # | Topic | TC ID | Steps | What the one case covers |
|---|---|---|---|---|
| 1 | `waitForLoadState('domcontentloaded')` | `TC-W-DCL-01` | 9 | commit -> DCL gate, DCL snapshot (not UI-ready), already reached, DCL before `load`, `about:blank` race trap on a disposable page, built-in `goto(domcontentloaded)` |
| 2 | `waitForLoadState('load')` | `TC-W-LOAD-01` | 11 | load waits after DCL, load snapshot, already reached, built-in `goto(load)`, real wait chain to spinner hidden / loaded / progress 100% / appears-later |
| 3 | `waitForLoadState('networkidle')` | `TC-W-NI-01` | 8 | deterministic 1ms timeout message (wrapped), capped 12s attempt accepting **resolved or timeout**, conditional snapshot + second call, safer UI-condition replacement path |
| 4 | `waitForSelector()` | `TC-W-SEL-01` | 12 | auto-wait contrast, `visible`, `attached`, `hidden`, `detached`, spinner hidden after reload, already-satisfied states, 3 wrapped timeout checks, `ElementHandle` vs `null` return values |
| 5 | `waitForURL()` | `TC-W-URL-01` | 10 | sidebar hash navigation with RegExp, exact string, glob, already matching, `goBack`/`goForward`, wrapped non-matching timeout, popup URL on `popup.waitForURL` |
| 6 | `waitForFunction()` | `TC-W-FN-01` | 9 | truthy predicate + `JSHandle`/`jsonValue()`, wrapped falsy `0` timeout, click-triggered DOM change, arg as 2nd parameter, shadow root existence, style width 100%, wrapped impossible condition, reload + wait-before-click `Promise.all` |
| 7 | `waitForEvent()` | `TC-W-EVT-01` | 12 | popup positive, wrapped late-listener popup timeout, download with predicate, wrapped no-download timeout, alert/confirm/prompt via `page.once('dialog')`, `waitForEvent('dialog')` with un-awaited click, no-listener auto-dismiss, wrapped dialog deadlock on disposable page, reload reset & cleanup |
| 8 | `waitForTimeout()` (debugging only) | `TC-W-TO-01` | 10 | measured sleep durations on a loaded page, 500ms anti-pattern snapshot, fixed ~3s sleep observation, 1s sleep on Section 2 delayed button, real-wait replacement chains |

**How to read TC IDs:** `TC-W-SEL-01` = Waits, `waitForSelector`, the single comprehensive case for that API. There are only 8 TC IDs in this document - all cross-cutting checks (web-first assertion auto-waiting, already-satisfied waits, timeout messages, reload reset, popup/dialog cleanup) are folded into the topic case they belong to; there is no separate cross-cutting TC section.

**Precondition for every test case:**

- Fresh browser context (1440x900, Chromium unless the case says otherwise) with a fresh page; each case starts with `await page.goto(URL, { waitUntil: "domcontentloaded" })` unless Step 1 says the page starts at `about:blank` or a reload is part of the step.
- No dialog, modal or popup is open at the start. Any popup or disposable page created inside a case is closed before the case ends; a dialog is never left pending.
- Default Playwright `expect` timeout is 5 seconds; explicit `{ timeout }` values shown in the steps are used where the page needs headroom or where a timeout is being demonstrated.
- The optional promo strip / purchase toast may appear in some sessions. Never assert their presence/absence or absolute `y` / `scrollY` values; avoid the bottom-left area while a toast is visible.
- All section state lives in React memory, so reload / fresh `goto` resets state (initial text, empty lists, initial spinner).
- Helpers used throughout: `const URL = "https://www.sreenidhirajakrishnan.com/practice";` and `const T = (id) => page.locator(\`[data-testid="${id}"]\`);`
- **Wrapped checks:** steps marked "Wrapped" enclose the wait in `try/catch` and assert the thrown `TimeoutError` message (or accept either outcome by design), so the comprehensive case itself stays green. Section 11 indexes every wrapped step. A bare awaited timeout would fail the test by design and is never left unwrapped.
- **Measurements are observations only:** all millisecond values in this document come from live runs on 25 December 2026. Never assert exact elapsed milliseconds or absolute timings.

---

## 1. Verified Facts

### 1.1 Page-Level Facts

| Item | Verified value |
|---|---|
| URL | `https://www.sreenidhirajakrishnan.com/practice` |
| Title | `Free Automation Practice Playground: Selenium, Playwright, Cypress, Robot Framework \| Sreenidhi Rajakrishnan` |
| Hero `h1` | `Automation Practice Playground` (one `h1` on the page) |
| Practice sections | **30** top-level sections: `section.practice-section[id="section-1"]` ... `[id="section-30"]`, each with an `h2` (`Section N: Title`) and a one-line description |
| Sidebar | `nav[aria-label="Practice sections"]` with 30 links `#section-1` ... `#section-30`; anchor links update the URL hash without a full page reload |
| Test hooks | Controls have `data-testid`, `id`, `aria-label`, `name`, `placeholder`. Results sit in `data-testid="<name>-result"` (plus some non-`-result` testids such as `loaded-message`, `revealed-element`, `appears-later`, `delayed-text`, `progress-result`) |
| State model | All section state is in React memory. Reload / fresh `goto` resets it. A reload restores initial text, empty lists and initial spinner |
| Optional overlays | A promo strip above the header and a fixed purchase toast may appear depending on session. Never assert their presence/absence or absolute `y` / `scrollY` values |

### 1.2 Timing Facts for Dynamic Targets Used by Waits

| Where | What happens (approximate timing after hydration) |
|---|---|
| Section 2 | After clicking `start-delay-btn`, `start-delay-btn` stays disabled and `delayed-enable-btn` becomes enabled + text `Now Enabled` after **~3s**. Initially `delayed-enable-btn` is disabled with text `Enables in 3s` |
| Section 6 | `appears-later` is **not in the DOM** at load; it appears after **~2s** with text `I appeared after 2 seconds`. `disappear-btn` is visible at load and clicking it removes it from the DOM. `injected-list` is an attached empty `ul`; clicking `load-content-btn` fills it with 3 `li` (`Injected item 1`, `Injected item 2`, `Injected item 3`) |
| Section 7 | `spinner` is visible with text `Loading spinner...`; after **~2s** the spinner is removed and `loaded-message` appears with text `Loaded`. `delayed-text` starts `Waiting...` and becomes `Delayed text appeared` after **~1.5s**. `progress-result` starts at `0%` and rises by 10% every 300ms until `100%` (~3s); the inner `div` of `progress-bar` has inline `style="width: N%"`; `progress-result` is `100%` only at the end. `ajax-result`: `Loading...` immediately, then `AJAX result received` after ~1.5s |
| Section 9 | `alert-result` starts `No interaction yet`. `alert-btn` opens `alert` `This is a practice alert`; accept/dismiss -> `Alert was shown and dismissed`. `confirm-btn` opens `confirm` `Do you confirm this action?`; accept -> `Confirm result: OK`, dismiss -> `Confirm result: Cancel`. `prompt-btn` opens `prompt` `Enter a value:` with defaultValue `""`; `accept("Tester")` -> `Prompt value: Tester`; dismiss -> `Prompt value: (cancelled)`; accept empty -> `Prompt value:` (innerText trims the trailing space) |
| Section 12 | `practice-shadow-box` gets its open shadow root after hydration (`useEffect`). `document.querySelector("practice-shadow-box")?.shadowRoot` is `null` at `domcontentloaded` and truthy later. Playwright CSS locators pierce the open shadow root once hydrated; a raw `document.querySelector("#shadow-input")` in a page function is `null` because it does not pierce shadow DOM |
| Section 17 | Clicking `download-btn` triggers a browser download with `download.suggestedFilename() === "practice.txt"`; `download-result` becomes `Download triggered: practice.txt` |
| Section 20 | Clicking `open-window-btn` opens a popup page at `about:blank` (title `""`, empty body); `window-result` becomes `New window/tab opened`; context page count goes from 1 to 2; closing the popup returns it to 1. Reload resets `window-result` to `No window opened`; `download-result` resets to `Not downloaded` |

### 1.3 Verified Wait Behaviour (measured on the live page)

All millisecond values below are observations, not contracts. They depend on network, machine and hydration time. Use them to understand order and typical scale - never assert exact elapsed milliseconds in a test.

#### 1.3.1 `waitForLoadState()` — `domcontentloaded`, `load`, `networkidle`

| Call | Verified behaviour |
|---|---|
| `goto(URL, { waitUntil: "commit" })` | Resolves when the response commits. `document.readyState` is `"loading"`; title is already available; `h1` and the 30 sections are not yet in the DOM; no spinner / progress rendered yet |
| `goto(commit)` then `waitForLoadState("domcontentloaded")` | Resolves when DOM is parsed: `readyState === "interactive"`; returns nothing (`undefined`); `h1` exists with text `Automation Practice Playground` and 30 sections + 30 sidebar links exist; **shadow root NOT attached**; `spinner` visible with `Loading spinner...`; `progress-result` `0%`; `appears-later` count 0 |
| `waitForLoadState("domcontentloaded")` when DCL already reached | Resolves almost immediately (~4ms measured), no error, no value. State stays `interactive` |
| `waitForLoadState("load")` after DCL | Actually waits when load has not fired yet: measured 451ms (fresh combined probe), 760ms and 832ms in separate runs. After it: `readyState === "complete"`; `spinner` still visible; `loaded-message` count 0; `appears-later` count 0. **Volatile at load:** shadow root was attached with progress 10% in one run and NOT attached with progress 0% in another; fresh combined `goto(commit)` -> DCL -> `waitForLoadState("load")` gave shadow not attached and progress 0%. Reaching `load` does not mean hydration or timers are done |
| `waitForLoadState("load")` when load already reached | Resolves immediately (0ms measured on the second call), no error |
| `goto(URL, { waitUntil: "load" })` | Resolved after ~1129ms; `readyState === "complete"`; `spinner` visible; `loaded-message` count 0; `appears-later` count 0; shadow root not yet attached and progress `0%` in that run (volatile - do not assert either) |
| `waitForLoadState("networkidle")` after `goto(domcontentloaded)` | Resolved in 5 Chromium runs: 1573ms (combined probe), 1658ms, 1703ms, 1781ms and 2222ms. **One earlier probe timed out at the default 30000ms** (`page.waitForLoadState: Timeout 30000ms exceeded`) because background traffic kept the network busy. A second call right after resolution took 0ms |
| `waitForLoadState("networkidle", { timeout: 1 })` immediately after DCL | Rejects with `page.waitForLoadState: Timeout 1ms exceeded.` (~5ms elapsed). Deterministic short-timeout error-message check |
| State when networkidle resolves | `readyState === "complete"`; shadow root attached; `spinner` **still visible** (`Loading spinner...`); `loaded-message` count 0; `appears-later` count 0; `progress-result` `50%` (combined probe and earlier runs). Networkidle does **not** wait for the 2s/3s client timers |
| Background traffic after DCL | Fonts, Sentry envelope POSTs, `/api/flash-sale`, `/api/recent-buyers`, `/_vercel/insights/script.js`, Next.js RSC prefetches (`/products`, `/about`, `/account`, `/interview-questions`, ...). This is why networkidle is variable and why a session can keep the network busy |
| Race: `Promise.all([p2.waitForLoadState("domcontentloaded"), p2.goto(URL, { waitUntil: "commit" })])` on a fresh page | **Wrong ordering from a fresh page:** the initial `about:blank` page is already complete, so `waitForLoadState` resolved at ~3ms while `goto(commit)` finished at ~197ms. After both, `readyState` was still `"loading"`. An explicit later `waitForLoadState("domcontentloaded")` resolved with `"interactive"` |
| Chain after networkidle resolved | Real waits still needed: `waitForSelector(spinner, { state: "hidden", timeout: 6000 })` resolved 858ms after networkidle (returned `null`, spinner count 0, `loaded-message` `Loaded`); `waitForFunction` progress width 100% resolved with progress `100%`; `appears-later` visible with `I appeared after 2 seconds` |

#### 1.3.2 `waitForSelector()`

| Selector + options | Verified behaviour |
|---|---|
| `[data-testid="appears-later"]`, `{ state: "visible", timeout: 6000 }` from DCL | Resolved after 2526ms in the combined probe (earlier 1820ms) - ~2s timer plus hydration. Returned a non-null `ElementHandle` whose `textContent()` was `"I appeared after 2 seconds"`; count 1. Verified in Chromium, Firefox and WebKit |
| `[data-testid="hover-submenu"]`, `{ state: "attached", timeout: 1500 }` from DCL | Resolved in 13ms in the combined probe (earlier ~24ms; Firefox ~60ms, WebKit ~18ms) even though the element is CSS-hidden (`display: none` until Section 14 is hovered). Returned non-null `ElementHandle`; count 1; hidden |
| `[data-testid="hover-submenu"]`, `{ state: "hidden", timeout: 700 }` | Resolved in 8ms in the combined probe (earlier ~45ms), returned `null`. `hover-submenu` still exists (count 1) and is hidden - `hidden` matches attached-but-hidden |
| `[data-testid="hover-submenu"]`, `{ timeout: 700 }` (no state) or `{ state: "visible", timeout: 700 }` | Throws `page.waitForSelector: Timeout 700ms exceeded.` (measured ~705ms; Firefox ~704ms, WebKit ~703ms) - default state is `visible` |
| `[data-testid="does-not-exist"]`, `{ timeout: 500 }` | Throws `page.waitForSelector: Timeout 500ms exceeded.` |
| `[data-testid="spinner"]`, `{ state: "hidden", timeout: 6000 }` after `reload({ waitUntil: "domcontentloaded" })` | Resolved after 2387ms in the combined probe (other runs 2406ms, 2563ms, 2626ms after DCL); returned `null`; afterwards `spinner` count 0 and `loaded-message` visible with `Loaded` |
| `[data-testid="loaded-message"]`, `{ state: "visible", timeout: 2000 }` when already loaded | Resolved in 11ms in the combined probe (earlier ~36ms); returned a non-null handle with `textContent()` `"Loaded"` |
| `[data-testid="spinner"]`, `{ state: "detached", timeout: 2000 }` after spinner was already removed | Resolved in 7ms in the combined probe (earlier ~4ms), returned `null`, no error |
| `[data-testid="disappear-btn"]`, `{ state: "detached", timeout: 1500 }` after clicking it | Resolved in 8ms in the combined probe (earlier ~5ms); `disappear-btn` count 0; returned `null`. Second identical call on the already-removed button resolved in 5ms and returned `null` (earlier ~4-7ms) |
| Auto-wait contrast | Immediately after `goto(dcl)`, `await T("appears-later").isVisible()` is `false` (non-retrying snapshot). `await expect(T("appears-later")).toBeVisible()` retries and passes after ~2s; `toHaveText("I appeared after 2 seconds")` passes |

Return value (also stated in Playwright's type docs and verified above): an `ElementHandle` for `attached` / `visible`, and `null` when waiting for `hidden` / `detached` is satisfied.

#### 1.3.3 `waitForURL()`

| Action + wait | Verified behaviour |
|---|---|
| Click `nav[aria-label="Practice sections"] a[href="#section-19"]` then `waitForURL(/#section-19$/, { timeout: 3000 })` | Resolved (~153ms including click in Chromium; Firefox ~342ms, WebKit ~433ms including click); URL `https://www.sreenidhirajakrishnan.com/practice#section-19`. `waitForURL` checks the current URL first, so starting it after the click is safe when the URL persists |
| Exact string `"https://www.sreenidhirajakrishnan.com/practice#section-19"` when matched | Resolved in ~3ms |
| Glob string `"**/practice#section-19"` when matched | Resolved in ~2ms |
| `waitForURL(/#section-19$/, { timeout: 500 })` when URL already matches | Resolved in ~1ms |
| `page.goBack()` then `waitForURL(/\/practice$/, { timeout: 3000 })` | Resolved in ~20ms (including back action); URL `https://www.sreenidhirajakrishnan.com/practice`; verified in Chromium, Firefox and WebKit |
| `page.goForward()` then `waitForURL(/#section-19$/, { timeout: 3000 })` | Resolved in ~15ms; URL has `#section-19` again |
| `waitForURL(/#never-there$/, { timeout: 500 })` | Throws `page.waitForURL: Timeout 500ms exceeded.`; URL does not change |
| `popup.waitForURL("about:blank", { timeout: 3000 })` on a popup captured from `Promise.all([page.waitForEvent("popup"), T("open-window-btn").click()])` | Resolved in 1ms in the popup combined probe (earlier ~4ms); `popup.url()` is `about:blank`; parent stays at `https://www.sreenidhirajakrishnan.com/practice#section-19`; context pages 2 -> 1 after `popup.close()`. Popup at `about:blank` verified in Chromium, Firefox and WebKit (the `popup.waitForURL` form in Chromium) |

#### 1.3.4 `waitForFunction()`

| Predicate + args | Verified behaviour |
|---|---|
| `() => document.querySelectorAll('[data-testid="injected-list"] li').length === 0` right after `goto(domcontentloaded)` | Resolved in 315ms in the combined probe (earlier ~440ms). Returns a `JSHandle` (not the raw boolean); `await handle.jsonValue()` === `true`; `await handle.evaluate(o => o.constructor.name)` === `"Boolean"` |
| Falsy return: `() => document.querySelectorAll('[data-testid="injected-list"] li').length` with `{ timeout: 700 }` while the list is empty | Throws `page.waitForFunction: Timeout 700ms exceeded.` (predicate returns `0`, which is falsy, so the wait keeps polling; would also keep polling for `""`, `false`, `null`, `undefined`, `NaN`) |
| After clicking `load-content-btn`: `() => document.querySelectorAll('[data-testid="injected-list"] li').length === 3` | Resolved in 8ms in the combined probe (earlier ~35ms); `jsonValue()` === `true`; `injected-list li` count 3 with texts `["Injected item 1", "Injected item 2", "Injected item 3"]` |
| `Promise.all([waitForFunction(... length === 3, null, { timeout: 3000 }), T("load-content-btn").click()])` after reload | Resolved in 297ms in the combined probe (earlier ~235ms); `jsonValue()` === `true`; `li` count 3. Wait registered before the trigger |
| `(sel) => document.querySelectorAll(sel).length` with arg `'[data-testid^="submenu-item-"]'` as the **second** parameter | `jsonValue()` === `3` (a number, not a boolean). Argument is passed as the 2nd argument, options as the 3rd |
| `() => !!document.querySelector("practice-shadow-box")?.shadowRoot` | Resolved in ~28ms from DCL after hydration; `jsonValue()` === `true`. Raw `document.querySelector("#shadow-input")` in a page function is `null` (does not pierce shadow DOM) |
| `() => (document.querySelector('[data-testid="progress-bar"] div')?.style.width \|\| "") === "100%"` with `{ timeout: 10000 }` | Resolved in 2172ms in the combined probe (earlier ~2553ms); `jsonValue()` === `true`; `progress-result` innerText `100%`; bar inner `div` style `width: 100%;` |
| Impossible condition: `() => document.querySelector('[data-testid="counter-result"]')?.textContent === "Counter: 99"` with `{ timeout: 500 }` | Throws `page.waitForFunction: Timeout 500ms exceeded.`; `counter-result` stays `Counter: 0` without clicks |

Default polling is `raf` (predicate runs in `requestAnimationFrame`); `polling` can also be a number in ms (not probed here).

#### 1.3.5 `waitForEvent()`

| Event | Verified behaviour |
|---|---|
| `Promise.all([page.waitForEvent("popup", { timeout: 3000 }), T("open-window-btn").click()])` | Resolves with the popup `Page`; `popup.url()` `about:blank`; `popup.waitForURL("about:blank")` resolves immediately (1ms in combined probe; earlier ~4ms); title `""`; body innerText `""`; context pages count 2; parent stays on `/practice`; `window-result` `New window/tab opened`; after `popup.close()` pages count 1. Popup about:blank verified in Chromium, Firefox and WebKit |
| `waitForEvent("popup")` started **after** clicking `open-window-btn` (popup already open) | Click opens popup (pages count 2) with no wait registered; the later `waitForEvent("popup", { timeout: 600 })` times out after ~600ms (606ms measured): `page.waitForEvent: Timeout 600ms exceeded while waiting for event "popup"`. The event is not replayed; close the popup page to recover |
| `Promise.all([page.waitForEvent("download", { timeout: 4000, predicate: d => d.suggestedFilename() === "practice.txt" }), T("download-btn").click()])` | Resolves with a `Download`; `download.suggestedFilename()` === `"practice.txt"`; `download-result` `Download triggered: practice.txt`. Plain download wait verified in Chromium, Firefox and WebKit; predicate form in Chromium |
| `waitForEvent("download", { timeout: 600 })` with no download triggered | Throws `page.waitForEvent: Timeout 600ms exceeded while waiting for event "download"` (609ms measured) |
| Dialog with pre-registered `page.once("dialog", async d => { ... await d.accept(); })` then `await T("alert-btn").click()` | Handler runs once: `type()` `alert`, `message()` `This is a practice alert`, `defaultValue()` `""`; after accept, `alert-result` `Alert was shown and dismissed`. Works in Chromium, Firefox and WebKit |
| Confirm via once handler | Dismiss -> `alert-result` `Confirm result: Cancel`; accept -> `Confirm result: OK`; message `Do you confirm this action?` (Chromium verified) |
| Prompt via once handler | `accept("Tester")` -> `Prompt value: Tester`; dismiss -> `Prompt value: (cancelled)`; type `prompt`, message `Enter a value:`, defaultValue `""` (Chromium verified) |
| Dialog with `waitForEvent("dialog")` and **un-awaited** click: start `dialogPromise`, start `clickPromise` (do not `await` yet), `await dialogPromise`, inspect + `await dialog.accept()`, then `await clickPromise` | Resolves with `Dialog` (type `alert`, message `This is a practice alert`, defaultValue `""`); click resolves after accept; `alert-result` `Alert was shown and dismissed` (measured ~508ms total) |
| Dialog with `Promise.all([p2.waitForEvent("dialog", { timeout: 3000 }), p2.locator('[data-testid="alert-btn"]').click({ timeout: 3000 })])` | **Deadlock / timeout:** rejects with `TimeoutError` after ~3s; observed message `locator.click: Timeout 3000ms exceeded.` - the click does not finish while the dialog is unhandled, and the waitForEvent handler never runs until `Promise.all` settles. That page stays blocked by the pending dialog; `await p2.close()` recovers. Verified in Chromium only |
| No dialog listener at all | Playwright auto-dismisses the dialog (no hang): alert click completes -> `Alert was shown and dismissed`; confirm click completes -> `Confirm result: Cancel` (Chromium verified) |
| State reset after reload | `window-result` -> `No window opened`; `download-result` -> `Not downloaded`; pages count 1 |

#### 1.3.6 `waitForTimeout()`

| Call / scenario | Verified behaviour |
|---|---|
| `await T("loaded-message").waitFor({ state: "visible", timeout: 8000 })` on a fresh page | Resolved after 2464ms (combined probe); text `Loaded`; spinner count 0 |
| `await page.waitForTimeout(0)` / `(300)` / `(800)` on the already-loaded page | Elapsed 4ms / 311ms / 814ms in the combined probe (earlier 0 -> ~1ms; Firefox 300 -> ~303ms; WebKit 300 -> ~309ms). Returns `undefined` (nothing to assert on); page state unchanged (loaded `Loaded`, spinner 0). It always sleeps approximately the full duration even when nothing is pending |
| `await page.waitForTimeout(500)` right after `goto(domcontentloaded)` | Elapsed ~517ms; afterwards `spinner` still visible, `loaded-message` count 0, `appears-later` count 0, `progress-result` matched `/^\d+%$/` - observed `0%` in the combined probe and `10%` in an earlier run |
| + `waitForTimeout(2500)` (~3.0s after DCL total) | Combined probe snapshot: `progress-result` `90%` (not `100%`), `spinner` count 0, `loaded-message` `Loaded`. Progress at ~3s is timing-dependent (an earlier run reached `100%` at ~2.55s; another left `90%`) - never assert `90%` or `100%` from a fixed sleep; only assert the value matches `/^\d+%$/` and then use a real wait |
| After that fixed sleep, real wait for progress | `waitForFunction` width `100%` still resolved after a further 268ms; `jsonValue()` `true`; `progress-result` `100%` - a real condition wait was still needed |
| Section 2 after click `start-delay-btn` + `waitForTimeout(1000)` | `isEnabled()` on `delayed-enable-btn` is `false`; text `Enables in 3s`. Real `toBeEnabled({ timeout: 5000 })` passes +1959ms later; text `Now Enabled`; `start-delay-btn` is disabled |
| Fix chain after `reload({ waitUntil: "domcontentloaded" })` | `waitForSelector(spinner, { state: "hidden", timeout: 6000 })` resolved after 2626ms, returned `null`; `loaded-message` visible with `Loaded`; spinner count 0; then `waitForFunction` width `100%` resolved after 634ms with `jsonValue()` `true`, `progress-result` `100%`; `appears-later` visible with `I appeared after 2 seconds` |

### 1.4 Wait Quirks and Risks

| # | Quirk | Verified behaviour | What tests should do |
|---|---|---|---|
| QW1 | `waitForLoadState` raced with `goto` from a fresh page | `waitForLoadState("domcontentloaded")` started on `about:blank` resolved at ~3ms; after `goto(commit)` finished the page was still `"loading"` | Start `waitForLoadState` **after** `goto(commit)` resolves, or use `goto(URL, { waitUntil: "domcontentloaded" })` |
| QW2 | `load` is not "page ready" | At `load`: `readyState` complete, but spinner visible, `loaded-message` absent, `appears-later` absent; shadow root/progress varied between runs (attached+10% vs not attached+0%) | Never assert hydration/shadow/progress at the `load` event; wait for the actual UI condition |
| QW3 | `networkidle` is not deterministic | Resolved in 5 runs (1.6-2.2s) but timed out once at 30000ms; requests continue after DCL (fonts, Sentry, APIs, RSC prefetch) | Do not use networkidle as the only readiness gate. Prefer locator/function/URL waits |
| QW4 | `networkidle` ignores client timers | After networkidle resolved, `spinner` was still visible, `loaded-message` count 0, `appears-later` count 0, progress 50% | Wait for `spinner` hidden / `loaded-message` visible / `appears-later` visible |
| QW5 | `waitForSelector` default state is `visible`; hidden targets need `attached` | `hover-submenu` is in DOM but `display: none`: `{ state: "attached" }` resolved in ~13-24ms; default / `{ state: "visible" }` with 700ms timeout threw `page.waitForSelector: Timeout 700ms exceeded.` | Use `{ state: "attached" }` for DOM presence, `visible` for eye-visible, `hidden` for not visible OR removed, `detached` for removed from DOM. It returns `null` for satisfied `hidden`/`detached` waits |
| QW6 | `waitForFunction` resolves only on truthy return and wraps it in a `JSHandle` | Predicate returning `0` kept waiting until timeout; passing predicate returned handle with `jsonValue() === true` (or number `3`) | Return a boolean or non-zero value; read with `await handle.jsonValue()` or `handle.evaluate(...)`; use `(pageFunction, arg, options)` order |
| QW7 | `waitForEvent("dialog")` + awaited click deadlocks | `Promise.all([waitForEvent("dialog"), click()])` made the click time out at 3000ms and left the dialog pending, blocking the page | Prefer `page.once("dialog", async d => { ... await d.accept(); })` **before** the click. If using `waitForEvent("dialog")`, do not `await` the click before handling the dialog (start click promise, await dialog, accept/dismiss, then await click) |
| QW8 | `waitForEvent` only catches **future** events | Popup opened first, later `waitForEvent("popup")` timed out after 600ms even though the popup existed (`context.pages()` 2) | Register the wait before the trigger, usually inside `Promise.all([waitForEvent(...), trigger.click()])` |
| QW9 | `waitForTimeout` ignores page state | 500ms sleep after DCL left spinner visible and progress regex-matched (observed 0%/10%); after ~3.0s total progress snapshot was 90%, not 100%; 800ms sleep after load still took ~814ms | Debugging only. Replace with `expect(locator)`, `waitForSelector`, `waitForURL`, `waitForFunction`, `waitForEvent` |

---

## 2. Wait Coverage Matrix

### 2.1 API Coverage Matrix

| Wait API | Waits for | Good uses on this page | Avoid / caution | TC ID (step refs) |
|---|---|---|---|---|
| `waitForLoadState('domcontentloaded')` | DOM parsed (`readyState === "interactive"`) | First gate after `goto(..., { waitUntil: "commit" })`; DOM-level checks (`h1`, 30 sections) | Not "page ready": shadow root not attached, spinner visible, progress `0%`, timers not started/done. Never start it in `Promise.all` with `goto` from a fresh page | `TC-W-DCL-01` (Steps 2–8) |
| `waitForLoadState('load')` | `load` event (`readyState === "complete"`) | When the load event itself matters; or `goto(..., { waitUntil: "load" })` | Still not hydrated/dynamic-complete; spinner visible, loaded absent; shadow/progress vary at load | `TC-W-LOAD-01` (Steps 2–9) |
| `waitForLoadState('networkidle')` | 500ms with no network requests | Optional network-quiet observation / manual debugging only | Unreliable here: background APIs, Sentry, RSC prefetch; timed out once at 30s; does not wait for timers | `TC-W-NI-01` (Steps 2–7) |
| `waitForSelector()` | Element state: `attached` / `visible` / `hidden` / `detached` | Dynamic element appears (`appears-later`), spinner hidden, button detached, hidden-but-attached existence | Default state `visible`; returns `ElementHandle` or `null`; not for computed conditions or events | `TC-W-SEL-01` (Steps 1–12) |
| `waitForURL()` | URL matches string (exact/glob), RegExp or predicate | Hash navigation via sidebar, back/forward, popup `about:blank` | Must match real URL; popup needs `popup.waitForURL`; use regex for partial/hash patterns | `TC-W-URL-01` (Steps 2–9) |
| `waitForFunction()` | In-page JS predicate returns truthy | List item counts, shadow root existence, progress bar width `100%`, computed DOM/style checks | Falsy return (`0`, `""`, `false`) keeps polling; returns `JSHandle`; use locator assertions for simple UI states | `TC-W-FN-01` (Steps 1–8) |
| `waitForEvent()` | Next matching event (`popup`, `download`, `dialog`, ...) | Popup/download with `Promise.all([waitForEvent, click])`; predicate filter on download; dialog with careful non-deadlocking pattern | Must be registered before trigger. For dialog prefer `page.once('dialog', ...)`; never `Promise.all([waitForEvent('dialog'), awaited click])` | `TC-W-EVT-01` (Steps 2–11) |
| `waitForTimeout()` | Nothing - unconditional sleep | Temporary debugging pause only; remove before commit | Never for synchronization; sleeps full duration even if ready; fixed ~3s sleep cannot guarantee 100% (observed 90% and timing varies) | `TC-W-TO-01` (Steps 2–10) |
| Web-first assertions (baseline) | Retries assertion until pass or timeout (default 5s) | First choice for visibility/text/count/URL/attribute state; no explicit wait needed | Does not wait for events/history gates; default 5s may be short for the 3s progress - pass `{ timeout }` headroom if needed | Folded into `TC-W-SEL-01` Step 1, `TC-W-URL-01` Steps 2, 6–7, `TC-W-NI-01` Step 7, `TC-W-LOAD-01` Steps 7–9, `TC-W-TO-01` Steps 9–10 |

### 2.2 Choose the Wait by Goal

| Goal | First choice (recommended for beginners) | Explicit wait alternative | TC ID (step refs) |
|---|---|---|---|
| Wait for an element to appear and be visible | `await expect(locator).toBeVisible()` | `page.waitForSelector(sel, { state: "visible", timeout: 6000 })` | `TC-W-SEL-01` Steps 1–2; `TC-W-NI-01` Step 7 |
| Wait for element to be in DOM but hidden | `await expect(locator).toHaveCount(1)` + `toBeHidden()` | `page.waitForSelector(sel, { state: "attached" })` | `TC-W-SEL-01` Steps 3–4 |
| Wait for element to disappear | `await expect(locator).toBeHidden()` / `toHaveCount(0)` | `waitForSelector(sel, { state: "hidden" })` (visible OR removed) or `{ state: "detached" }` (removed) | `TC-W-SEL-01` Steps 8, 10–11 |
| Wait for spinner -> loaded | `await expect(T("loaded-message")).toBeVisible({ timeout: 8000 })` | `waitForSelector('[data-testid="spinner"]', { state: "hidden", timeout: 6000 })` | `TC-W-SEL-01` Step 8; `TC-W-LOAD-01` Steps 6–7; `TC-W-NI-01` Steps 6–7; `TC-W-TO-01` Step 10 |
| Wait for progress `100%` | `await expect(T("progress-result")).toHaveText("100%", { timeout: 10000 })` | `waitForFunction(() => (document.querySelector('[data-testid="progress-bar"] div')?.style.width \|\| "") === "100%", null, { timeout: 10000 })` | `TC-W-FN-01` Step 6; `TC-W-LOAD-01` Step 8; `TC-W-TO-01` Step 6 |
| Wait for hash / back / forward URL | `await expect(page).toHaveURL(/#section-19$/)` | `waitForURL(/#section-19$/, { timeout: 3000 })` | `TC-W-URL-01` Steps 2–7 |
| Wait for popup | `Promise.all([page.waitForEvent("popup"), click])` | (no locator substitute) | `TC-W-EVT-01` Step 2; `TC-W-URL-01` Step 9 |
| Wait for download | `Promise.all([page.waitForEvent("download"), click])` | predicate filter in `waitForEvent` | `TC-W-EVT-01` Steps 4–5 |
| Handle a dialog | `page.once("dialog", async d => { ... await d.accept(); })` **before** click | `waitForEvent("dialog")` with un-awaited click (advanced pattern) | `TC-W-EVT-01` Steps 6–10 |
| Wait for page DOM parsed / load event | `goto(URL, { waitUntil: "domcontentloaded" })` / `{ waitUntil: "load" }` | `waitForLoadState("domcontentloaded")` / `waitForLoadState("load")` after `goto(commit)` | `TC-W-DCL-01` Steps 2–8; `TC-W-LOAD-01` Steps 2–5 |
| Observe network quiet | Do **not** rely on it | `waitForLoadState("networkidle")` with explicit timeout (cautious) | `TC-W-NI-01` Steps 2–5 |
| Pause for debugging only | Don't - assert the real condition | `waitForTimeout(ms)` temporarily, never committed | `TC-W-TO-01` Steps 2–10 |

### 2.3 Return Values and Options Quick Reference

| API | Resolves with | Options practised / verified |
|---|---|---|
| `page.waitForLoadState(state, options)` | Nothing (`Promise<void>`) | `state`: `"domcontentloaded"`, `"load"`, `"networkidle"`; `{ timeout }` (default 30s observed in the networkidle timeout error) |
| `page.waitForSelector(selector, options)` | `ElementHandle` for `attached`/`visible`; `null` for satisfied `hidden`/`detached` | `state` (default `"visible"`), `{ timeout }` |
| `page.waitForURL(url, options)` | Nothing (`Promise<void>`) | `url`: exact URL string, glob string (`**/...`), RegExp; `{ timeout }` |
| `page.waitForFunction(pageFunction, arg, options)` | `JSHandle` wrapping the truthy return value (`await handle.jsonValue()`) | `arg` is the 2nd parameter and options the 3rd; `{ timeout }`; `polling` defaults to `"raf"` |
| `page.waitForEvent(event, optionsOrPredicate)` | Event object: `Page` (popup), `Download` (download), `Dialog` (dialog) | `{ timeout }`, `{ predicate }` (download filter verified) |
| `page.waitForTimeout(ms)` | Nothing (`undefined`; debugging only) | milliseconds; `0` ~4ms, `300` ~311ms, `500` ~517ms, `800` ~814ms (observations, never asserted) |
| `expect(locator)` / `expect(page)` | Assertions retry until pass or 5s default timeout | `{ timeout }` for headroom on slow sections; no explicit wait call needed |

---

## 3. `waitForLoadState('domcontentloaded')` — `TC-W-DCL-01`

| Field | Detail |
|---|---|
| TC ID | `TC-W-DCL-01` |
| Steps | 9 |
| Title | `domcontentloaded` gate: commit -> DCL, DCL snapshot, already reached, DCL before `load`, `about:blank` race trap on a disposable page, built-in `goto(domcontentloaded)` |
| Type | Comprehensive positive + edge + race check (single passing test case) |
| Goal | Prove what `waitForLoadState('domcontentloaded')` waits for, what is still **not** ready at DCL, that an already-reached DCL resolves immediately, that DCL does not wait for `load`, that starting it in `Promise.all` with `goto` from a fresh page can resolve against `about:blank`, and that `goto(..., { waitUntil: 'domcontentloaded' })` is the reliable one-call form |
| Preconditions | Fresh context 1440x900 Chromium; main `page` created fresh and still at `about:blank`; helper `T`; one extra disposable page `p2` for Step 7, closed inside that step |
| Test data / locators | URL; `h1`; `section[id^="section-"]`; `nav[aria-label="Practice sections"] a`; `practice-shadow-box`; `T("spinner")`, `T("progress-result")`, `T("appears-later")`; page title |
| Folds in (old cases) | Commit -> DCL gate, DCL snapshot, already-reached DCL, DCL before `load`, `about:blank` race trap, built-in `goto` option, cross-browser DCL check |
| Wrapped checks | None — Step 7 is a passing edge check (asserts `loading` after the bad ordering); it contains no bare timeout wait |
| End state | One page (main), no popups/dialogs, `p2` closed; main page after Step 8 is at DCL (`interactive`) |

### Steps

| Step | Action | Expected Result / Assertion |
|---|---|---|
| 1 | Fresh-page pre-check: `const page = await context.newPage();` read `page.url()` and `await page.evaluate(() => document.readyState)`. | `page.url()` is `"about:blank"`; `readyState === "complete"`. This already-complete initial document is why an early `waitForLoadState` can resolve against the wrong page. |
| 2 | Commit navigation: `await page.goto(URL, { waitUntil: "commit" });` then read `document.readyState`, `page.title()`, and `h1` count. | `readyState === "loading"`; page title already equals `Free Automation Practice Playground: Selenium, Playwright, Cypress, Robot Framework \| Sreenidhi Rajakrishnan`; `h1` count 0 (DOM not parsed yet). |
| 3 | Wait for DCL after commit: `const result = await page.waitForLoadState("domcontentloaded");` read `document.readyState`; assert `await expect(page.locator("h1")).toHaveText("Automation Practice Playground")`, `await expect(page.locator('section[id^="section-"]')).toHaveCount(30)`, `await expect(page.locator('nav[aria-label="Practice sections"] a')).toHaveCount(30)`. | Resolves once the DOM is parsed; `result === undefined` (no handle/value); `readyState === "interactive"`; `h1` visible with text `Automation Practice Playground`; 30 sections and 30 sidebar links present. |
| 4 | Snapshot at DCL (no further waits): evaluate `!!document.querySelector("practice-shadow-box")?.shadowRoot`; check `T("spinner")` visible + text, `T("progress-result")` text, `T("appears-later")` count. | Shadow root is `false` (not attached yet); `spinner` visible with text `Loading spinner...`; `progress-result` has text `0%`; `appears-later` count 0. DCL arrives before hydration effects, spinner removal, `appears-later` (~2s) and progress completion (~3s). |
| 5 | Already-reached DCL: immediately time a second `await page.waitForLoadState("domcontentloaded");` and read `readyState`. | Resolves almost instantly with no error (measured ~4ms; observation only, never assert elapsed); `readyState` stays `"interactive"`. The wait confirms an already-reached state; it does not re-fire the event and does not imply `load` has fired. |
| 6 | DCL is earlier than `load`: time `await page.waitForLoadState("load");` then read `document.readyState`. | Resolves with no value; `readyState === "complete"`. When `load` has not fired yet this call genuinely blocks (observed 451ms in a fresh probe; 760ms and 832ms in other runs after DCL - observation only, never assert elapsed). Confirms DCL does not wait for `load`. |
| 7 | **Race trap on disposable page `p2`** (passing edge check): `const p2 = await context.newPage();` confirm `p2.url() === "about:blank"` and `readyState === "complete"`; then `const dcl = p2.waitForLoadState("domcontentloaded"); const nav = p2.goto(URL, { waitUntil: "commit" }); await Promise.all([dcl, nav]);` read `p2.evaluate(() => document.readyState)`; then `await p2.waitForLoadState("domcontentloaded");` read state again; `await p2.close();`. | `dcl` resolves against the initial `about:blank` document at ~3ms while `goto(commit)` finishes later (~197ms observed). After both settle, `readyState` is still `"loading"` - NOT `"interactive"`. The explicit follow-up `waitForLoadState("domcontentloaded")` then returns `readyState === "interactive"`. `p2.close()` leaves `context.pages()` length 1. Fix: start `waitForLoadState` only after `goto(commit)` resolves (Steps 2-3) or use the built-in form (Step 8). |
| 8 | Built-in `goto` option: `await page.goto(URL, { waitUntil: "domcontentloaded" });` read `document.readyState`; assert `h1` visible and section count. | `readyState === "interactive"`; `h1` visible; `section[id^="section-"]` count 30; sidebar links count 30. Same result as Step 3 in one call. Verified in Chromium, Firefox and WebKit. Reminder: spinner / hydration / timers may still be pending at this point - do not assert those immediately without waits. |
| 9 | Wrap-up / cleanup: assert `context.pages()` length 1 and no dialog/popup is open. | Exactly one page (main) at DCL (`interactive`), `p2` closed, no pending dialog. Ready for the load chain in `TC-W-LOAD-01` (or a fresh `goto` in another case). |

---

## 4. `waitForLoadState('load')` — `TC-W-LOAD-01`

| Field | Detail |
|---|---|
| TC ID | `TC-W-LOAD-01` |
| Steps | 11 |
| Title | `load` event: wait after DCL, load snapshot (still not UI-ready), already reached, built-in `goto(load)`, real wait chain to spinner hidden / loaded / progress 100% / `appears-later` |
| Type | Comprehensive positive + snapshot + edge + wait-chain (single passing test case) |
| Goal | Practise `waitForLoadState('load')` correctly and prove that `load` (`readyState === "complete"`) is still **not** the same as hydration or dynamic content finished; then replace generic waiting with real UI-condition waits |
| Preconditions | Fresh context; main `page`; helper `T`; no popups/dialogs |
| Test data / locators | URL; `document.readyState`; `T("spinner")`, `T("loaded-message")`, `T("appears-later")`, `T("progress-result")`; `progress-bar` inner `div`; `practice-shadow-box` (record only, never assert at load) |
| Folds in (old cases) | Load wait after DCL, load snapshot, already-reached load, built-in `goto(load)`, chain of real waits after load, cross-cutting full wait chain |
| Wrapped checks | None — all waits are positive; elapsed times are observations only |
| End state | One page, no popups/dialogs. Steps 1-9 finish fully loaded (spinner gone, loaded message, progress 100%, `appears-later` visible); Step 10 then re-navigates fresh and leaves the page at DCL about 2s in (`appears-later` just visible, progress/spinner not asserted) - use a fresh `goto` for a later case |

### Steps

| Step | Action | Expected Result / Assertion |
|---|---|---|
| 1 | Fresh `await page.goto(URL, { waitUntil: "domcontentloaded" });` read `document.readyState`. | `"interactive"` - DCL is reached; `load` has not been awaited yet. |
| 2 | Wait for `load` after DCL: read `readyState` before, time `const result = await page.waitForLoadState("load");` read `readyState` after. | `result === undefined`; `readyState` goes `"interactive"` -> `"complete"`. When `load` has not fired yet the call genuinely blocks (observed 451ms in a fresh probe; 760ms and 832ms in other runs after DCL - observation only, never assert elapsed). |
| 3 | Snapshot at `load` (no further waits): read `readyState`; `spinner` visible + text; `loaded-message` count; `appears-later` count; `progress-result` text; record shadow-root state (do not assert it). | `readyState === "complete"`; `spinner` visible with text `Loading spinner...`; `loaded-message` count 0; `appears-later` count 0; `progress-result` matches `/^\d+%$/` (observed `0%` in fresh runs and `10%` in another run). **Do NOT assert shadow-root state or an exact progress value at `load`:** in one run the shadow root was attached with `10%`, in another it was not attached with `0%` (hydration timing is volatile). |
| 4 | Already reached: immediately time a second `await page.waitForLoadState("load");` and read `readyState`. | Resolves immediately (observed 0ms), no error; `readyState` stays `"complete"`. Contrast Step 2: before `load` fired the wait blocks; once reached it returns at once. |
| 5 | Built-in `goto` option: time `await page.goto(URL, { waitUntil: "load" });` read `readyState`; check `spinner` visible + text, `loaded-message` count, `appears-later` count, `progress-result` text (record shadow root only). | `goto` resolves after ~1129ms measured (observation only); `readyState === "complete"`; `spinner` still visible (`Loading spinner...`); `loaded-message` count 0; `appears-later` count 0; `progress-result` matches `/^\d+%$/` (observed `0%`; shadow root not yet attached in that run - volatile, do not assert). Even `goto(..., { waitUntil: "load" })` is not "dynamic content done". |
| 6 | Real wait: `const spinnerHandle = await page.waitForSelector('[data-testid="spinner"]', { state: "hidden", timeout: 6000 });` | Resolves after the spinner is removed from the DOM; measured 2626ms after DCL in this combined chain (2387ms and 2406ms in other runs; 2563ms in an earlier fresh run - observation only). Returns `null` (satisfied `hidden` wait). No fixed sleep used. |
| 7 | Assert loaded state after Step 6: `await expect(T("spinner")).toHaveCount(0);` `await expect(T("loaded-message")).toBeVisible();` `await expect(T("loaded-message")).toHaveText("Loaded");` | All pass immediately after the spinner-hidden wait: `spinner` count 0, `loaded-message` visible with text `Loaded`. |
| 8 | Real condition wait for progress: `const progressHandle = await page.waitForFunction(() => (document.querySelector('[data-testid="progress-bar"] div')?.style.width \|\| "") === "100%", null, { timeout: 10000 });` then `await expect(T("progress-result")).toHaveText("100%");` | Resolves only when the progress bar reaches 100% (often already true right after Step 6, sometimes a little later; observed 2553ms after DCL in an early probe and +634ms after spinner hidden in the latest combined run - observation only). `await progressHandle.jsonValue()` === `true`; `progress-result` text `100%`. The 10s timeout is headroom for slow CI, not a sleep. |
| 9 | Real assertion waits for the appearing element: `await expect(T("appears-later")).toBeVisible();` `await expect(T("appears-later")).toHaveText("I appeared after 2 seconds");` | Passes once the ~2s element exists and is visible (count 1) with exact text `I appeared after 2 seconds`. Expect retries up to its 5s default; by this stage it is already visible in the combined run. |
| 10 | Auto-wait contrast check on a fresh page: `await page.goto(URL, { waitUntil: "domcontentloaded" });` immediately read `const immediate = await T("appears-later").isVisible();` then run `await expect(T("appears-later")).toBeVisible();` and `await expect(T("appears-later")).toHaveText("I appeared after 2 seconds");`. | `immediate === false` (non-retrying snapshot - element not in DOM at DCL). The two web-first assertions retry automatically and pass after ~2s with no explicit wait call and no `waitForTimeout`. Shows why `expect(locator)` is the first choice for simple visibility/text. |
| 11 | Wrap-up / cleanup: assert `context.pages()` length 1 and no pending dialog. | One page, no popups/dialogs/pending waits. Combine with Steps 1-9 as the full positive reference for "commit -> DCL -> load -> spinner hidden -> loaded -> progress 100% -> appears-later". |

---

## 5. `waitForLoadState('networkidle')` — `TC-W-NI-01`

| Field | Detail |
|---|---|
| TC ID | `TC-W-NI-01` |
| Steps | 8 |
| Title | `networkidle` caution case: deterministic 1ms timeout message, capped 12s attempt accepting resolved-or-timeout, conditional snapshot + second call, and safer UI-condition replacement path |
| Type | Comprehensive risk-aware wait case (single passing test case; the capped networkidle attempt accepts **either** outcome by design) |
| Goal | Practise the API cautiously and document why it is non-deterministic on this page while keeping the test green: the 1ms timeout check is wrapped and deterministic; the 12s attempt accepts resolution **or** timeout; the replacement path skips networkidle entirely |
| Preconditions | Fresh context; main `page`; helper `T`; no popups/dialogs |
| Test data / locators | URL; `document.readyState`; `practice-shadow-box`; `T("spinner")`, `T("loaded-message")`, `T("appears-later")`, `T("progress-result")`; `progress-bar` inner `div`; `networkidle` outcome variable |
| Folds in (old cases) | Networkidle resolves when quiet, state after networkidle is still not UI-ready, second call when already idle, timeout risk demonstration (now wrapped), safer replacement waits, cross-browser networkidle spot check |
| Wrapped checks | Step 2 (1ms timeout must reject; asserted in `try/catch`), Step 3 (12s attempt: resolved or 12000ms timeout both accepted), Step 5 (second call wrapped; resolved expected, timeout also accepted) |
| End state | One page; either outcome of Step 3 recorded; final state on a fresh DCL navigation has loaded UI verified by assertions; no popups/dialogs |

### Steps

| Step | Action | Expected Result / Assertion |
|---|---|---|
| 1 | Fresh `await page.goto(URL, { waitUntil: "domcontentloaded" });` read `document.readyState`; check `T("spinner")` visible. | `readyState === "interactive"`; `spinner` visible with `Loading spinner...`. Network activity (fonts, APIs, prefetches) is ongoing after DCL. |
| 2 | **Wrapped deterministic short timeout:** `try { await page.waitForLoadState("networkidle", { timeout: 1 }); } catch (e) { ... }` - in the catch assert `e.name === "TimeoutError"` and `e.message` matches /^page\.waitForLoadState: Timeout 1ms exceeded\.$/. | Rejects (does not resolve) with `TimeoutError`, message `page.waitForLoadState: Timeout 1ms exceeded.` (verified, ~5ms elapsed). Catch asserts the message so the test continues. A 1ms timeout cannot satisfy the 500ms network-quiet window right after DCL. |
| 3 | **Wrapped capped attempt - either outcome accepted:** record start time; `try { await page.waitForLoadState("networkidle", { timeout: 12000 }); outcome = "resolved"; } catch (e) { outcome = "timeout"; expect(e.name).toBe("TimeoutError"); expect(e.message).toMatch(/^page\.waitForLoadState: Timeout 12000ms exceeded\.$/); }` record elapsed and `outcome`. | **Either branch passes by design.** (a) Resolved: within 12s - observed 1573ms in the combined probe and 1658ms, 1703ms, 1781ms, 2222ms in earlier runs. (b) Timeout: `page.waitForLoadState: Timeout 12000ms exceeded.` (expected message shape from the verified 1ms and default-30s timeout errors; a timeout at exactly 12000ms was not itself observed - see Section 14) - an earlier probe timed out at the default 30000ms (`page.waitForLoadState: Timeout 30000ms exceeded`) because fonts, Sentry envelopes, `/api/flash-sale`, `/api/recent-buyers`, `/_vercel/insights/script.js` and Next.js RSC prefetches kept the network busy. Do not fail the test on either branch; record which happened. |
| 4 | **Conditional - only if Step 3 outcome is `resolved`** (otherwise record "skipped" and go to Step 7): immediately snapshot `readyState`, shadow root, `spinner` visible + text, `loaded-message` count, `appears-later` count, `progress-result` text. | When networkidle resolved: `readyState === "complete"`; shadow root attached (`true`); `spinner` **still visible** (`Loading spinner...`); `loaded-message` count 0; `appears-later` count 0; `progress-result` matches `/^\d+%$/` (observed `50%` in the combined probe and earlier resolved runs). Networkidle ignores the ~2s spinner/appears timers and the ~3s progress bar. |
| 5 | **Conditional - only if Step 3 outcome is `resolved`** (wrapped): immediately time and `try { await page.waitForLoadState("networkidle", { timeout: 12000 }); secondOutcome = "resolved"; } catch (e) { secondOutcome = "timeout"; expect(e.message).toMatch(/^page\.waitForLoadState: Timeout 12000ms exceeded\.$/); }`. | Resolved expected: resolves almost immediately (observed 0ms in the combined probe and earlier run) with no error because the network stayed quiet; state unchanged from Step 4. As with any networkidle call, a timeout is environment-dependent and accepted by the catch (record the outcome) - do not fail the test on it. Caution: repeating networkidle after later clicks can add at least the 500ms quiet window or time out if requests continue. |
| 6 | **Conditional - only if Step 3 outcome is `resolved`**: replace networkidle's snapshot with real condition waits on the same page: `const spinnerGone = await page.waitForSelector('[data-testid="spinner"]', { state: "hidden", timeout: 6000 });` then `await expect(T("spinner")).toHaveCount(0);` `await expect(T("loaded-message")).toHaveText("Loaded");` then `const prog = await page.waitForFunction(() => (document.querySelector('[data-testid="progress-bar"] div')?.style.width \|\| "") === "100%", null, { timeout: 10000 });` then `await expect(T("progress-result")).toHaveText("100%");` `await expect(T("appears-later")).toBeVisible();` `await expect(T("appears-later")).toHaveText("I appeared after 2 seconds");`. | All real-condition waits pass: spinner-hidden returns `null` (resolved 858ms after networkidle in the combined probe; timeout 6000 gives headroom), `spinner` count 0, `loaded-message` text `Loaded`; progress wait returns a `JSHandle` with `jsonValue()` `true` and `progress-result` `100%`; `appears-later` visible with exact text. Proves networkidle did not finish the UI and real waits were still required. |
| 7 | **Safe replacement path - always runs, skips networkidle entirely:** `await page.goto(URL, { waitUntil: "domcontentloaded" });` then `await expect(T("loaded-message")).toBeVisible({ timeout: 8000 });` `await expect(T("loaded-message")).toHaveText("Loaded");` `await expect(T("spinner")).toHaveCount(0);` `await expect(T("appears-later")).toBeVisible();` `await expect(T("appears-later")).toHaveText("I appeared after 2 seconds");`. | Passes after the ~2s client work completes, regardless of Step 3's outcome and independent of background network noise or the 500ms quiet window. `loaded-message` visible with `Loaded`; `spinner` count 0; `appears-later` visible with its exact text. Prefer these assertion waits over `networkidle` for readiness. |
| 8 | Wrap-up / cleanup: record Step 3 `outcome` + elapsed and Step 5 `secondOutcome`; assert `context.pages()` length 1 and no pending dialog. | One page; no popups/dialogs/pending waits. Report whether the capped networkidle attempt resolved or timed out as diagnostic evidence, never as a pass/fail condition. |

---

## 6. `waitForSelector()` — `TC-W-SEL-01`

| Field | Detail |
|---|---|
| TC ID | `TC-W-SEL-01` |
| Steps | 12 |
| Title | Selector states: auto-wait contrast, `visible`, `attached`, `hidden`, `detached`, spinner hidden after reload, already-satisfied states, wrapped timeout checks, `ElementHandle` vs `null` return values |
| Type | Comprehensive positive + edge + wrapped negative checks (single passing test case) |
| Goal | Practise every `waitForSelector` state on real targets, prove the default state is `visible`, confirm return values (`ElementHandle` for `attached`/`visible`, `null` for satisfied `hidden`/`detached`), and keep negative checks green by catching and asserting timeout messages |
| Preconditions | Fresh context; main `page`; helper `T`; no popups/dialogs |
| Test data / locators | URL; `T("appears-later")`, `T("hover-submenu")`, `T("spinner")`, `T("loaded-message")`, `T("disappear-btn")`; `[data-testid="does-not-exist"]` |
| Folds in (old cases) | Appears-later visible wait, hidden-but-attached `attached` wait, default/visible timeout on hidden submenu, spinner hidden after reload, `disappear-btn` detached, already-detached spinner, missing selector timeout, already-visible loaded message, `hidden` on attached-but-hidden submenu, return values `ElementHandle` vs `null`, auto-wait contrast |
| Wrapped checks | Steps 5, 6, 7 (each timeout wrapped in `try/catch` and message asserted) |
| End state | One page, hydrated and loaded; `disappear-btn` removed; no popups/dialogs |

### Steps

| Step | Action | Expected Result / Assertion |
|---|---|---|
| 1 | Fresh `await page.goto(URL, { waitUntil: "domcontentloaded" });` then immediately read `const immediate = await T("appears-later").isVisible();`. | `immediate === false` - `appears-later` is not in the DOM at DCL, and `isVisible()` is a non-retrying snapshot, not a wait. Use `waitForSelector` or `await expect(T("appears-later")).toBeVisible()` to wait. |
| 2 | Visible wait for a dynamic element: `const visibleHandle = await page.waitForSelector('[data-testid="appears-later"]', { state: "visible", timeout: 6000 });` then read `await visibleHandle.textContent()`, count and visibility. | Resolves once the element is attached and visible; measured 2526ms in the combined probe (earlier 1820ms - ~2s timer plus hydration; observation only). Returns a non-null `ElementHandle`; `await visibleHandle.textContent()` === `"I appeared after 2 seconds"`; `T("appears-later")` count 1 and visible. Verified in Chromium, Firefox and WebKit. |
| 3 | Attached-only wait for a hidden-but-present element: `const attachedHandle = await page.waitForSelector('[data-testid="hover-submenu"]', { state: "attached", timeout: 1500 });` then check submenu count / visibility. | Resolves fast (13ms combined probe; earlier ~24ms; Firefox ~60ms, WebKit ~18ms) even though the submenu is CSS-hidden (`display: none` until Section 14 is hovered). Returns a non-null `ElementHandle`; `T("hover-submenu")` count 1 (`toBeAttached()`) and hidden (`toBeHidden()`). `attached` waits for DOM presence only. |
| 4 | `hidden` matches attached-but-hidden: `const hiddenHandle = await page.waitForSelector('[data-testid="hover-submenu"]', { state: "hidden", timeout: 700 });` then re-check count / visibility. | Resolves almost immediately (8ms combined probe; earlier ~45ms) and returns strictly `null`; `T("hover-submenu")` is still attached (count 1) and hidden. `hidden` means "not visible OR not in DOM" and returns `null` when satisfied - unlike `detached`, the element may still exist. |
| 5 | **Wrapped negative - default state is `visible`:** `try { await page.waitForSelector('[data-testid="hover-submenu"]', { timeout: 700 }); } catch (e) { ... }` - catch asserts `e.name === "TimeoutError"` and `e.message` matches /^page\.waitForSelector: Timeout 700ms exceeded\.$/. | Rejects after ~700ms with `page.waitForSelector: Timeout 700ms exceeded.` (measured ~705ms). Catch asserts the message so the test passes. No `state` option means `visible`, not `attached` - the hidden submenu never becomes visible without a hover/change. |
| 6 | **Wrapped negative - explicit `visible` on the same hidden element:** `try { await page.waitForSelector('[data-testid="hover-submenu"]', { state: "visible", timeout: 700 }); } catch (e) { ... }` - same message assertion. | Rejects after ~700ms with `page.waitForSelector: Timeout 700ms exceeded.` Verified in Chromium (~705ms), Firefox (~704ms) and WebKit (~703ms). Catch asserts the message. Confirms `visible` requires CSS visibility + non-empty box, not just DOM presence. |
| 7 | **Wrapped negative - missing selector:** `try { await page.waitForSelector('[data-testid="does-not-exist"]', { timeout: 500 }); } catch (e) { ... }` - catch asserts /^page\.waitForSelector: Timeout 500ms exceeded\.$/. | Rejects after ~500ms with `page.waitForSelector: Timeout 500ms exceeded.`; catch asserts the message. A typo'd selector and a "not there yet" selector give the same timeout - verify the selector exists (e.g. count in debugging) instead of blindly increasing the timeout. |
| 8 | Reload, then spinner hidden wait: `await page.reload({ waitUntil: "domcontentloaded" });` verify `T("spinner")` visible and `T("loaded-message")` count 0; then `const spinnerGone = await page.waitForSelector('[data-testid="spinner"]', { state: "hidden", timeout: 6000 });` then assert `await expect(T("spinner")).toHaveCount(0);` `await expect(T("loaded-message")).toBeVisible();` `await expect(T("loaded-message")).toHaveText("Loaded");`. | After reload the spinner is visible again and `loaded-message` is absent (React state reset). The wait resolves after ~2387ms in the combined probe (other runs 2406ms, 2563ms, 2626ms after DCL - observation only) and returns strictly `null`; `spinner` count 0, `loaded-message` visible with text `Loaded`. `hidden` is satisfied by removal from the DOM. |
| 9 | Already-visible target: `const loadedHandle = await page.waitForSelector('[data-testid="loaded-message"]', { state: "visible", timeout: 2000 });` read handle text. | Resolves almost immediately (11ms combined probe; earlier ~36ms) because the element is already visible; returns a non-null `ElementHandle`; `await loadedHandle.textContent()` === `"Loaded"`. |
| 10 | Already-detached target: `const spinnerDetached = await page.waitForSelector('[data-testid="spinner"]', { state: "detached", timeout: 2000 });` | Resolves almost immediately (7ms combined probe; earlier ~4ms) with strictly `null`; `spinner` count 0. No exception when the element is already detached. |
| 11 | `detached` after removing an element: `await T("disappear-btn").click();` then `const gone = await page.waitForSelector('[data-testid="disappear-btn"]', { state: "detached", timeout: 1500 });` then run the same call again as `goneAgain`. | Click removes the button from the DOM. First detached wait resolves fast (8ms combined probe; earlier ~5ms) and returns strictly `null`; `disappear-btn` count 0 (`not.toBeAttached()`). Second detached wait on the already-removed element resolves even faster (5ms combined probe; earlier ~4-7ms) and also returns `null`. Use `detached` (not `hidden`) when DOM removal is specifically required. |
| 12 | Return-value comparison and wrap-up: check the six results from Steps 2, 3, 4, 8, 10, 11; assert `context.pages()` length 1. | `visibleHandle` (Step 2) and `attachedHandle` (Step 3) are non-null `ElementHandle`s - safe for `.textContent()` / `.isVisible()`. `hiddenHandle` (Step 4), `spinnerGone` (Step 8), `spinnerDetached` (Step 10), `gone` and `goneAgain` (Step 11) are strictly `null` - never call handle methods on a satisfied `hidden`/`detached` wait without a null check. One page, no popups/dialogs. |

---

## 7. `waitForURL()` — `TC-W-URL-01`

| Field | Detail |
|---|---|
| TC ID | `TC-W-URL-01` |
| Steps | 10 |
| Title | URL matching: sidebar hash navigation with RegExp, exact string, glob, already matching, `goBack`/`goForward`, wrapped non-matching timeout, popup URL awaited on the popup's own `Page` |
| Type | Comprehensive positive + edge + wrapped negative (single passing test case) |
| Goal | Practise all URL match forms on this page, navigate via the sidebar and browser history, confirm already-matching URLs resolve immediately, catch the timeout message safely, and wait on the popup's own `Page` object |
| Preconditions | Fresh context; main `page`; helper `T`; popup closed at the end; no pending dialogs |
| Test data / locators | URL; `nav[aria-label="Practice sections"] a[href="#section-19"]`; `T("open-window-btn")`; regex `/#section-19$/`, `/\/practice$/`, `/#never-there$/`; exact string `https://www.sreenidhirajakrishnan.com/practice#section-19`; glob `**/practice#section-19`; `"about:blank"` |
| Folds in (old cases) | Hash navigation wait, exact/glob/already-matching forms, `goBack` and `goForward` waits, non-matching URL timeout (now wrapped), popup `waitForURL("about:blank")` |
| Wrapped checks | Step 8 (non-matching regex timeout 500ms wrapped and message asserted) |
| End state | One page (popup closed) at `https://www.sreenidhirajakrishnan.com/practice#section-19`; no pending dialogs |

### Steps

| Step | Action | Expected Result / Assertion |
|---|---|---|
| 1 | Fresh `await page.goto(URL, { waitUntil: "domcontentloaded" });` read `page.url()` and `document.readyState`. | `page.url()` === `https://www.sreenidhirajakrishnan.com/practice`; `readyState === "interactive"`. |
| 2 | Hash navigation with RegExp: `await page.locator('nav[aria-label="Practice sections"] a[href="#section-19"]').click();` then `const t = Date.now(); await page.waitForURL(/#section-19$/, { timeout: 3000 });` read `page.url()`; `await expect(page).toHaveURL(/#section-19$/);`. | Resolves once the hash is `#section-19` (hash click + wait observed ~153ms in Chromium; Firefox ~342ms, WebKit ~433ms including click - observation only, never assert ms). `page.url()` === `https://www.sreenidhirajakrishnan.com/practice#section-19`. Sidebar anchors update the hash without a full page reload. `waitForURL` checks the current URL first, so starting it after the click is safe when the URL persists. Verified in Chromium, Firefox and WebKit. |
| 3 | Exact URL string while the URL already matches: `await page.waitForURL("https://www.sreenidhirajakrishnan.com/practice#section-19", { timeout: 1500 });` | Resolves immediately (observed ~3ms), no error. A plain string is an exact URL match (wildcards belong to glob patterns). |
| 4 | Glob string while the URL already matches: `await page.waitForURL("**/practice#section-19", { timeout: 1500 });` | Resolves immediately (observed ~2ms), no error. `**` is the glob wildcard covering the origin/host part; use a RegExp when a partial/hash pattern must be precise. |
| 5 | Already-matching RegExp: time `await page.waitForURL(/#section-19$/, { timeout: 500 });` | Resolves immediately (observed ~1ms), no error. `waitForURL` checks the current URL before waiting, so an already-satisfied wait still passes. |
| 6 | History back: `await page.goBack();` then `await page.waitForURL(/\/practice$/, { timeout: 3000 });` read `page.url()`; `await expect(page).toHaveURL(/\/practice$/);`. | Resolves once the hash is removed (observed ~20ms including the back action); `page.url()` === `https://www.sreenidhirajakrishnan.com/practice`. Verified in Chromium, Firefox and WebKit. |
| 7 | History forward: `await page.goForward();` then `await page.waitForURL(/#section-19$/, { timeout: 3000 });` read `page.url()`; `await expect(page).toHaveURL(/#section-19$/);`. | Resolves once the hash is restored (observed ~15ms); `page.url()` ends with `#section-19`. |
| 8 | **Wrapped negative - non-matching URL timeout:** `try { await page.waitForURL(/#never-there$/, { timeout: 500 }); } catch (e) { ... }` - catch asserts `e.name === "TimeoutError"` and /^page\.waitForURL: Timeout 500ms exceeded\.$/. | Rejects after ~500ms with `page.waitForURL: Timeout 500ms exceeded.`; catch asserts the message so the test passes. URL stays at `https://www.sreenidhirajakrishnan.com/practice#section-19` (nothing navigated). A wrong hash expectation such as `/#section-10$/` produces the same timeout shape - fix the pattern rather than adding sleep. |
| 9 | Popup URL on the popup's own `Page`: `const [popup] = await Promise.all([page.waitForEvent("popup", { timeout: 3000 }), T("open-window-btn").click()]);` then `const t = Date.now(); await popup.waitForURL("about:blank", { timeout: 3000 });` assert popup + parent state; `await popup.close();`. | Popup captured; `popup.waitForURL("about:blank")` resolves immediately (1ms in the popup probe; earlier ~4ms) and `popup.url()` === `"about:blank"`; parent `page.url()` is still `https://www.sreenidhirajakrishnan.com/practice#section-19`; `page.context().pages()` length 2 while open, 1 after `popup.close()`. `waitForURL` watches the `Page` it is called on - `page.waitForURL("about:blank")` would never see the popup. Popup at `about:blank` verified in Chromium, Firefox and WebKit; `popup.waitForURL` form verified in Chromium. |
| 10 | Wrap-up / cleanup: assert `page.context().pages()` length 1 and no pending dialog. | Popup closed, one page left at `/practice#section-19`, no pending dialogs. The hash and scroll position persist on the same page; a later case's fresh `goto(URL)` resets both. |

---

## 8. `waitForFunction()` — `TC-W-FN-01`

| Field | Detail |
|---|---|
| TC ID | `TC-W-FN-01` |
| Steps | 9 |
| Title | In-page predicates: truthy boolean + `JSHandle`/`jsonValue()`, wrapped falsy `0` timeout, click-triggered DOM change, argument as 2nd parameter, shadow root existence, style width 100%, wrapped impossible condition, reload + wait-before-click `Promise.all` |
| Type | Comprehensive positive + edge + wrapped negatives (single passing test case) |
| Goal | Practise waiting on in-page JS conditions that plain locator assertions do not express directly, use the `(pageFunction, arg, options)` signature correctly, unwrap the `JSHandle`, and see that falsy returns keep polling until timeout |
| Preconditions | Fresh context; main `page`; helper `T`; no popups/dialogs |
| Test data / locators | URL; `T("injected-list") li`; `T("load-content-btn")`; selector pattern `[data-testid^="submenu-item-"]`; host `practice-shadow-box`; `T("progress-bar")` inner `div`; `T("progress-result")`; `T("counter-result")` |
| Folds in (old cases) | Boolean predicate + JSHandle return, DOM change after click, falsy return timeout (now wrapped), argument passing, shadow DOM predicate, progress bar 100% style condition, impossible condition timeout (now wrapped), wait-before-trigger `Promise.all`, reload reset |
| Wrapped checks | Step 2 (falsy `0` predicate -> 700ms timeout), Step 7 (impossible `Counter: 99` predicate -> 500ms timeout) |
| End state | One page, list refilled to 3 items after reload; no popups/dialogs |

### Steps

| Step | Action | Expected Result / Assertion |
|---|---|---|
| 1 | Fresh `await page.goto(URL, { waitUntil: "domcontentloaded" });` then `const zero = await page.waitForFunction(() => document.querySelectorAll('[data-testid="injected-list"] li').length === 0, null, { timeout: 3000 });` read `await zero.jsonValue()` and `await zero.evaluate(o => o.constructor.name)`. | Resolves once hydrated with the list present and empty (315ms in the combined probe; earlier ~440ms - observation only). Returns a `JSHandle` (not a raw boolean); `jsonValue()` === `true`; `evaluate(o => o.constructor.name)` === `"Boolean"`. Args are the 2nd parameter (`null` here), options the 3rd. |
| 2 | **Wrapped negative - falsy return keeps polling:** `try { await page.waitForFunction(() => document.querySelectorAll('[data-testid="injected-list"] li').length, null, { timeout: 700 }); } catch (e) { ... }` - catch asserts `e.name === "TimeoutError"` and /^page\.waitForFunction: Timeout 700ms exceeded\.$/. | Rejects after ~700ms with `page.waitForFunction: Timeout 700ms exceeded.` (list is still empty, so the predicate returns `0` - falsy - and the wait never resolves). Catch asserts the message so the test passes. `""`, `false`, `null`, `undefined`, `NaN` behave the same. Fix: return a boolean such as `.length === 0` (Step 1), or wait for a non-zero truthy value like Step 3/4. |
| 3 | Wait for a DOM change after a click: `await T("load-content-btn").click();` then `const three = await page.waitForFunction(() => document.querySelectorAll('[data-testid="injected-list"] li').length === 3, null, { timeout: 3000 });` assert handle, list count and texts. | Resolves fast after the click (8ms combined probe; earlier ~35ms); `await three.jsonValue()` === `true`; `T("injected-list") li` count 3; `allTextContents()` === `["Injected item 1", "Injected item 2", "Injected item 3"]`. |
| 4 | Argument as the 2nd parameter: `const submenuCount = await page.waitForFunction((sel) => document.querySelectorAll(sel).length, '[data-testid^="submenu-item-"]', { timeout: 3000 });` | Resolves once matching submenu items exist; `await submenuCount.jsonValue()` === the number `3` (a non-boolean truthy value is returned as-is inside the `JSHandle`). Signature reminder: `waitForFunction(pageFunction, arg, options)`. Unlike Step 2, the predicate returns `3`, which is truthy. |
| 5 | Shadow DOM existence predicate: `const shadowReady = await page.waitForFunction(() => !!document.querySelector("practice-shadow-box")?.shadowRoot, null, { timeout: 5000 });` | Resolves with `jsonValue()` === `true` (page is already hydrated, so the predicate is already true; originally resolved ~28ms after DCL once hydration attached the open shadow root). Caveat (verified): a plain `document.querySelector("#shadow-input")` in a page function is `null` because it does not pierce shadow DOM - inside a predicate use `document.querySelector("practice-shadow-box")?.shadowRoot?.querySelector(...)`, or use Playwright locators, which pierce open shadow roots. |
| 6 | Computed style condition - progress bar reaches 100%: `const progressDone = await page.waitForFunction(() => (document.querySelector('[data-testid="progress-bar"] div')?.style.width \|\| "") === "100%", null, { timeout: 10000 });` then assert result text and bar style. | Resolves after ~2172ms in the combined probe (earlier ~2553ms; ~2.2-2.6s observed range - observation only); `jsonValue()` === `true`; `await expect(T("progress-result")).toHaveText("100%");` `await expect(T("progress-bar").locator("div")).toHaveAttribute("style", /width:\s*100%/);` (observed inline `width: 100%;`). This is the condition-based replacement for sleeping ~3s - compare `TC-W-TO-01`. |
| 7 | **Wrapped negative - impossible condition:** `try { await page.waitForFunction(() => document.querySelector('[data-testid="counter-result"]')?.textContent === "Counter: 99", null, { timeout: 500 }); } catch (e) { ... }` - catch asserts /^page\.waitForFunction: Timeout 500ms exceeded\.$/. | Rejects after ~500ms with `page.waitForFunction: Timeout 500ms exceeded.`; catch asserts the message. `counter-result` stays `Counter: 0` (it only increments on click), so `Counter: 99` never becomes true. |
| 8 | Reload + wait registered before the trigger: `await page.reload({ waitUntil: "domcontentloaded" });` `await expect(page.locator('[data-testid="injected-list"] li')).toHaveCount(0);` then `const [threeAgain] = await Promise.all([page.waitForFunction(() => document.querySelectorAll('[data-testid="injected-list"] li').length === 3, null, { timeout: 3000 }), T("load-content-btn").click()]);` assert handle + list. | Reload resets the list to empty (0 `li`). `Promise.all` starts the wait **before** the click; it resolves once the click fills the list (297ms combined probe; earlier ~235ms - observation only). `await threeAgain.jsonValue()` === `true`; `injected-list li` count 3. `T("load-content-btn").click()` auto-waits for actionability/hydration, so no sleep is needed after reload. Race-free pattern whenever the condition becomes true because of an action. |
| 9 | Wrap-up / cleanup: assert `context.pages()` length 1 and no pending dialog. | One page, list has 3 items, no pending waits/dialogs/popups. All handles were read in-page via `jsonValue()`/`evaluate()`; none is an assertion by itself. |

---

## 9. `waitForEvent()` — `TC-W-EVT-01`

| Field | Detail |
|---|---|
| TC ID | `TC-W-EVT-01` |
| Steps | 12 |
| Title | Events: popup positive, wrapped late-listener popup timeout, download with predicate, wrapped no-download timeout, alert/confirm/prompt via `page.once("dialog")`, `waitForEvent("dialog")` with un-awaited click, no-listener auto-dismiss, wrapped dialog deadlock on a disposable page, reload reset & cleanup |
| Type | Comprehensive positive + edge + wrapped negative/deadlock checks (single passing test case) |
| Goal | Capture popup, download and dialog events correctly; prove `waitForEvent` must be registered **before** the trigger; show the recommended dialog patterns; prove `Promise.all([waitForEvent("dialog"), click])` deadlocks on a disposable page and recovers after closing it |
| Preconditions | Fresh context at 1440x900 Chromium with `acceptDownloads: true`; main `page` fresh at `goto(URL, { waitUntil: "domcontentloaded" })`; helper `T`; no dialog/popup open at start; disposable page `p2` is created and closed inside Step 11; popups closed inside Steps 2-3 |
| Test data / locators | URL; `T("open-window-btn")`, `T("window-result")`; `T("download-btn")`, `T("download-result")`; `T("alert-btn")`, `T("confirm-btn")`, `T("prompt-btn")`, `T("alert-result")`; popup `about:blank`; dialog messages `This is a practice alert`, `Do you confirm this action?`, `Enter a value:` (defaultValue `""`); filename `practice.txt` |
| Folds in (old cases) | Popup positive, late popup listener timeout (now wrapped), download positive, download predicate filter, no-download timeout (now wrapped), alert/confirm/prompt via `page.once`, prompt accept with value and dismiss, `waitForEvent("dialog")` un-awaited click pattern, no-listener auto-dismiss, dialog deadlock (now wrapped on a disposable page), popup/dialog cleanup, reload reset |
| Wrapped checks | Step 3 (late popup listener timeout 600ms), Step 5 (no-download timeout 600ms), Step 11 (dialog deadlock 3000ms on disposable `p2`, wrapped in `try/catch/finally`, `p2` closed) |
| End state | Main page reloaded fresh (results reset), `context.pages()` length 1, `p2` and popups closed, no dialog pending |

### Steps

| Step | Action | Expected Result / Assertion |
|---|---|---|
| 1 | Fresh `await page.goto(URL, { waitUntil: "domcontentloaded" });` assert initial results: `await expect(T("window-result")).toHaveText("No window opened");` `await expect(T("download-result")).toHaveText("Not downloaded");`. | Initial state verified: `window-result` `No window opened`; `download-result` `Not downloaded`; one page; no popup/dialog open. |
| 2 | Popup positive - register the wait before the click: `const [popup] = await Promise.all([page.waitForEvent("popup", { timeout: 3000 }), T("open-window-btn").click()]);` then `await popup.waitForURL("about:blank", { timeout: 3000 });` assert popup + parent, close it: `await popup.close();`. | Returns the popup `Page`; `popup.url()` === `"about:blank"` and `await expect(popup).toHaveURL("about:blank");`; `await expect(popup).toHaveTitle("");`; `await popup.locator("body").innerText()` === `""`; parent `page.url()` still `/practice`; `page.context().pages()` length 2 while open (`window-result` text `New window/tab opened`); after `popup.close()` length 1. Popup at `about:blank` verified in Chromium, Firefox and WebKit. Always operate on the returned popup object and close it. |
| 3 | **Wrapped negative - late popup listener misses the event:** `await T("open-window-btn").click();` (no wait registered); confirm `page.context().pages()` length 2; `const popup2 = page.context().pages().find(pg => pg !== page);` then `try { await page.waitForEvent("popup", { timeout: 600 }); } catch (e) { ... }` and `await popup2.close();`. | The click opens the popup at `about:blank` (pages length 2) even with no wait registered. The later `waitForEvent("popup", { timeout: 600 })` rejects after ~600ms (606ms measured) with `page.waitForEvent: Timeout 600ms exceeded while waiting for event "popup"` - events are not replayed. Catch asserts the message so the test passes. `popup2.close()` returns pages length to 1. Rule: register `waitForEvent` before the trigger, normally inside `Promise.all`. |
| 4 | Download positive with predicate filter: `const [download] = await Promise.all([page.waitForEvent("download", { timeout: 4000, predicate: d => d.suggestedFilename() === "practice.txt" }), T("download-btn").click()]);` assert filename + result. | Returns a `Download`; `download.suggestedFilename()` === `"practice.txt"`; `await expect(T("download-result")).toHaveText("Download triggered: practice.txt");`. The predicate filters for `practice.txt`; non-matching events would be ignored while waiting. Plain download wait verified in Chromium, Firefox and WebKit; predicate form in Chromium. If file content is needed, use `download.path()` / `saveAs()` - never hard-code a local path. |
| 5 | **Wrapped negative - no download event:** with no click on `download-btn`, `try { await page.waitForEvent("download", { timeout: 600 }); } catch (e) { ... }` - catch asserts `page.waitForEvent: Timeout 600ms exceeded while waiting for event "download"`. | Rejects after ~600ms (609ms measured) with `page.waitForEvent: Timeout 600ms exceeded while waiting for event "download"`; catch asserts the message. `download-result` remains `Download triggered: practice.txt` from Step 4 (no new download happened). Shows the event-timeout message shape and that downloads occur only when triggered. |
| 6 | Dialog - alert via `page.once("dialog")` registered **before** the click. Declare `let seen;` then `page.once("dialog", async d => { seen = { type: d.type(), message: d.message(), defaultValue: d.defaultValue() }; await d.accept(); }); await T("alert-btn").click({ timeout: 5000 });` assert `seen` and `alert-result`. | Handler runs exactly once; `seen` === `{ type: "alert", message: "This is a practice alert", defaultValue: "" }`; the click resolves after `d.accept()`; `await expect(T("alert-result")).toHaveText("Alert was shown and dismissed");`. Verified in Chromium, Firefox and WebKit. Register the handler **before** clicking. |
| 7 | Dialog - confirm: dismiss then accept, one fresh `page.once` per dialog. Register `page.once("dialog", async d => { seen = { type: d.type(), message: d.message() }; await d.dismiss(); });` click `confirm-btn({ timeout: 5000 })`, assert `seen` + `alert-result`; then register a new once handler calling `await d.accept()`, click `confirm-btn` again, assert. | First handler sees `type` `"confirm"` and `message` `"Do you confirm this action?"`; after dismiss `alert-result` text `Confirm result: Cancel`. Second once handler accepts; click resolves; `alert-result` text `Confirm result: OK`. Each `once` handles exactly one dialog - re-register per dialog; no dialog stays pending. Verified in Chromium. |
| 8 | Dialog - prompt: `accept("Tester")` then `dismiss()`, one fresh `page.once` per dialog. Register once capturing type/message/defaultValue and calling `await d.accept("Tester")`; click `prompt-btn({ timeout: 5000 })`; assert `seen` + `alert-result`. Register a new once calling `await d.dismiss()`; click `prompt-btn`; assert `alert-result`. | First `seen` === `{ type: "prompt", message: "Enter a value:", defaultValue: "" }`; `alert-result` text `Prompt value: Tester`. After the dismiss handler: `alert-result` text `Prompt value: (cancelled)`; both clicks resolve; no dialog pending. Verified in Chromium. |
| 9 | Dialog via `waitForEvent("dialog")` - do **not** await the click first: `const dialogPromise = page.waitForEvent("dialog", { timeout: 3000 }); const clickPromise = T("alert-btn").click({ timeout: 5000 }); const dialog = await dialogPromise;` assert dialog fields; `await dialog.accept(); await clickPromise;` assert `alert-result`. | `dialog.type()` === `"alert"`; `dialog.message()` === `"This is a practice alert"`; `dialog.defaultValue()` === `""`. Because the click promise was started but not awaited, the dialog is handled while the click is still in flight; `clickPromise` resolves after `dialog.accept()`; `alert-result` text `Alert was shown and dismissed` (measured ~508ms total). Critical: awaiting the click before handling the dialog deadlocks (Step 11). Dialog text is never in the page DOM. |
| 10 | No dialog listener - Playwright auto-dismisses: with no `page.once`/`waitForEvent("dialog")` registered for these clicks, `await T("alert-btn").click({ timeout: 5000 });` assert `alert-result`; then `await T("confirm-btn").click({ timeout: 5000 });` assert `alert-result`. | Both clicks complete without hanging (Playwright auto-dismisses unhandled dialogs); after the alert click `alert-result` text `Alert was shown and dismissed`; after the confirm click `alert-result` text `Confirm result: Cancel`. Shows `waitForEvent`/listeners are needed to inspect or accept a dialog, not to avoid a hang. Verified in Chromium. |
| 11 | **Wrapped deadlock check on disposable page `p2`:** `const p2 = await context.newPage(); await p2.goto(URL, { waitUntil: "domcontentloaded" }); const sp = await p2.waitForSelector('[data-testid="spinner"]', { state: "hidden", timeout: 6000 });` then `try { await Promise.all([p2.waitForEvent("dialog", { timeout: 3000 }), p2.locator('[data-testid="alert-btn"]').click({ timeout: 3000 })]); } catch (e) { ... } finally { await p2.close(); }`. | `sp === null` (p2 hydrated). `Promise.all` rejects after ~3s with `TimeoutError`; observed message `locator.click: Timeout 3000ms exceeded.` - the awaited click never completes while the dialog is unhandled, and the `waitForEvent("dialog")` handler cannot run until `Promise.all` settles. Catch asserts `e.name === "TimeoutError"` and that the message contains `Timeout 3000ms exceeded` (the observed message names `locator.click`; the dialog wait also times out at 3000ms), so the test passes. Never read `alert-result` on the blocked page - it times out too. `await p2.close()` in `finally` force-closes the blocked page and recovers; `page.context().pages()` length returns to 1 and the main page is unaffected. **Never** use this pattern in real tests - use Steps 6-8 or Step 9. Verified in Chromium only. |
| 12 | Reload reset and final cleanup: `await page.reload({ waitUntil: "domcontentloaded" });` assert results, pages count and no pending dialog. | React state resets on reload: `window-result` text `No window opened`; `download-result` text `Not downloaded`; `page.context().pages()` length 1 (popup from Step 3 and `p2` from Step 11 closed; popup from Step 2 closed); main page at `/practice`; no dialog or listener left pending. |

---

## 10. `waitForTimeout()` — `TC-W-TO-01` (Debugging Only)

| Field | Detail |
|---|---|
| TC ID | `TC-W-TO-01` |
| Steps | 10 |
| Title | `waitForTimeout`: measured sleep durations on a loaded page, 500ms anti-pattern snapshot, fixed ~3s sleep observation, 1s sleep on the Section 2 delayed button, and real-wait replacement chains |
| Type | Comprehensive behaviour + safe anti-pattern demonstration + fix (single passing test case; **debugging-only API**) |
| Goal | Prove `waitForTimeout` is an unconditional sleep that never inspects the page, show safely (without failing the case) what fixed sleeps actually produce, and practise replacing every sleep with real condition waits. Every assertion about page state is either exactly what the sleep reliably produced or a loose regex/observation - no assertion depends on a sleep having "synchronized" the page |
| Preconditions | Fresh context; main `page`; helper `T`; no popups/dialogs |
| Test data / locators | URL; `T("loaded-message")`, `T("spinner")`, `T("progress-result")`, `T("appears-later")`; `progress-bar` inner `div`; `T("start-delay-btn")`, `T("delayed-enable-btn")` |
| Folds in (old cases) | Sleep duration measurements, 500ms anti-pattern, fixed ~3s progress anti-pattern, sleep on already-loaded page, Section 2 1s sleep anti-pattern, real-wait replacement chain, reload reset |
| Wrapped / safe anti-pattern checks | Steps 4-5 and 7 use `waitForTimeout` deliberately as behaviour observations and never assert a synchronized outcome from the sleep; Steps 6, 8 and 9-10 perform the real-wait fix. No bare timeout check in this case |
| End state | One page, reloaded fresh and fully loaded through real waits (spinner gone, loaded message, progress 100%, `appears-later` visible); no popups/dialogs |

### Steps

| Step | Action | Expected Result / Assertion |
|---|---|---|
| 1 | Fresh `await page.goto(URL, { waitUntil: "domcontentloaded" });` then wait for the real loaded state: time `await T("loaded-message").waitFor({ state: "visible", timeout: 8000 });` read text and spinner count. | A real locator wait (not a sleep) resolves after 2464ms in the combined probe (observation only); `loaded-message` text `Loaded`; `spinner` count 0. This is the baseline loaded page for Steps 2-3. |
| 2 | Measure `waitForTimeout(0)` on the loaded page: `const r0 = await page.waitForTimeout(0);` record elapsed; assert state unchanged. | Returns `undefined` (nothing to assert on); elapsed observed 4ms (earlier ~1ms). `loaded-message` still `Loaded`; `spinner` count 0 - the sleep inspected nothing. Record elapsed as an observation only, never assert exact ms. |
| 3 | Measure `waitForTimeout(300)` and `waitForTimeout(800)` on the same loaded page; record each elapsed; re-check loaded state and spinner count. | `waitForTimeout(300)` elapsed 311ms; `waitForTimeout(800)` elapsed 814ms in the combined probe (earlier 800 -> ~813ms; Firefox 300 -> ~303ms, WebKit 300 -> ~309ms - observations only). Returns `undefined`; after 800ms `loaded-message` is still `Loaded` and `spinner` count 0. It sleeps approximately the full duration even though nothing is pending and never exits early. |
| 4 | **Anti-pattern snapshot - 500ms sleep after reload:** `await page.reload({ waitUntil: "domcontentloaded" });` verify `spinner` visible; then `await page.waitForTimeout(500);` snapshot `spinner` visible + text, `loaded-message` count, `appears-later` count, `progress-result` text. | **Safe demonstration of why sleep is not synchronization.** After ~500ms sleep: `spinner` is still visible (`Loading spinner...`), `loaded-message` count 0, `appears-later` count 0, `progress-result` matches `/^\d+%$/` (observed `0%` in the combined probe; `10%` in an earlier run - never assert the exact percentage). A test asserting "spinner hidden" after this sleep would fail. Fix: `await expect(T("spinner")).toBeHidden()` or Step 9's `waitForSelector(..., { state: "hidden" })`. |
| 5 | **Anti-pattern snapshot - fixed ~3s total sleep:** `await page.waitForTimeout(2500);` (~3.0s after DCL in total) then snapshot `progress-result`, `spinner` count, `loaded-message` text. Assert only `progress-result` matches `/^\d+%$/`; record all values. | **Safe demonstration; do not assert exact progress here.** Observed in the combined probe: `progress-result` `90%` (not 100%), `spinner` count 0, `loaded-message` `Loaded`. Progress at ~3s is timing-dependent: an earlier run reached `100%` at ~2.55s while this probe had `90%` after 3.0s. Neither `90%` nor `100%` can be guaranteed by a fixed sleep - only the regex assertion is safe. |
| 6 | **Real wait fix after the fixed sleep:** `const doneHandle = await page.waitForFunction(() => (document.querySelector('[data-testid="progress-bar"] div')?.style.width \|\| "") === "100%", null, { timeout: 10000 });` then `await expect(T("progress-result")).toHaveText("100%");`. | Resolves only when the bar is truly 100%: 268ms after the 3s sleep in the combined probe (if a run already hit 100% at 3s it resolves immediately - either way this passes). `await doneHandle.jsonValue()` === `true`; `progress-result` text `100%`. Proves a condition wait, not a fixed sleep, is what guarantees completion. |
| 7 | **Anti-pattern snapshot - Section 2 fixed 1s sleep:** `await T("start-delay-btn").click();` then `await page.waitForTimeout(1000);` then read `const enabled = await T("delayed-enable-btn").isEnabled();` and its text. | **Safe demonstration.** After the 1s sleep, `enabled === false` and text is still `Enables in 3s` - the button enables ~3s after the click, so the sleep was too short. `isEnabled()` is a non-retrying snapshot, not a wait. |
| 8 | **Real wait fix for Section 2:** `await expect(T("delayed-enable-btn")).toBeEnabled({ timeout: 5000 });` then `await expect(T("delayed-enable-btn")).toHaveText("Now Enabled");` and `await expect(T("start-delay-btn")).toBeDisabled();`. | The web-first assertion retries and passes automatically +1959ms after the 1s snapshot in the combined probe (observation only); `delayed-enable-btn` text `Now Enabled`; `start-delay-btn` disabled. No further sleep is used. |
| 9 | **Real-wait replacement chain after reload - spinner hidden + loaded:** `await page.reload({ waitUntil: "domcontentloaded" });` verify `spinner` visible and `loaded-message` count 0; then `const hidden = await page.waitForSelector('[data-testid="spinner"]', { state: "hidden", timeout: 6000 });` then assert loaded state. | After reload the spinner is back (state reset). The hidden wait resolves after 2626ms in the combined probe (observation only; other runs 2387-2563ms) and returns `null`; `await expect(T("loaded-message")).toBeVisible();` `await expect(T("loaded-message")).toHaveText("Loaded");` `await expect(T("spinner")).toHaveCount(0);`. No sleep and no timing assumption. |
| 10 | **Replacement chain - progress 100%, `appears-later`, cleanup:** `const barDone = await page.waitForFunction(() => (document.querySelector('[data-testid="progress-bar"] div')?.style.width \|\| "") === "100%", null, { timeout: 10000 });` then assert progress, appears-later and pages. | `barDone` resolves +634ms after Step 9's spinner-hidden wait in the combined probe (observation only; resolves as soon as the bar hits 100%); `await barDone.jsonValue()` === `true`; `await expect(T("progress-result")).toHaveText("100%");` `await expect(T("appears-later")).toBeVisible();` `await expect(T("appears-later")).toHaveText("I appeared after 2 seconds");` `page.context().pages()` length 1; no dialogs/popups. Every wait in Steps 9-10 is condition-based - zero `waitForTimeout`. |

---

## 11. Wrapped Negative & Anti-Pattern Checks Index

Every step below runs inside the single passing test case for its topic. "Wrapped" means the wait is enclosed in `try/catch` (or explicitly accepts a documented outcome) and the catch asserts the error message, so an expected timeout does not fail the test. No unwrapped timeout wait or anti-pattern assertion is left in the suite.

| TC ID | Step | API / pattern | Wrapped expected outcome | Recovery / cleanup |
|---|---|---|---|---|
| `TC-W-NI-01` | Step 2 | `waitForLoadState("networkidle", { timeout: 1 })` | Rejects `TimeoutError`: `page.waitForLoadState: Timeout 1ms exceeded.` (verified) | Catch asserts message; continue on same page |
| `TC-W-NI-01` | Step 3 | `waitForLoadState("networkidle", { timeout: 12000 })` | **Either** resolves (~1.57-2.22s observed) **or** rejects `page.waitForLoadState: Timeout 12000ms exceeded.` (expected shape - 12s timeout branch not itself observed; 1ms and default-30s timeout messages verified) | Both branches accepted by design; record outcome; Steps 4-6 run only when resolved |
| `TC-W-NI-01` | Step 5 | Second `waitForLoadState("networkidle", { timeout: 12000 })` | Resolved expected (~0ms observed); a timeout with the same message is also accepted by the catch | Only runs when Step 3 resolved; record second outcome |
| `TC-W-SEL-01` | Step 5 | `waitForSelector(hover-submenu, { timeout: 700 })` (default state `visible`) | Rejects `TimeoutError`: `page.waitForSelector: Timeout 700ms exceeded.` (verified, ~705ms) | Catch asserts message; continue |
| `TC-W-SEL-01` | Step 6 | `waitForSelector(hover-submenu, { state: "visible", timeout: 700 })` | Rejects `TimeoutError`: `page.waitForSelector: Timeout 700ms exceeded.` (verified Chromium/Firefox/WebKit) | Catch asserts message; continue |
| `TC-W-SEL-01` | Step 7 | `waitForSelector('[data-testid="does-not-exist"]', { timeout: 500 })` | Rejects `TimeoutError`: `page.waitForSelector: Timeout 500ms exceeded.` (verified) | Catch asserts message; continue |
| `TC-W-URL-01` | Step 8 | `waitForURL(/#never-there$/, { timeout: 500 })` | Rejects `TimeoutError`: `page.waitForURL: Timeout 500ms exceeded.` (verified) | Catch asserts message; URL unchanged; continue |
| `TC-W-FN-01` | Step 2 | `waitForFunction(() => ...li.length, null, { timeout: 700 })` while list is empty (returns `0`) | Rejects `TimeoutError`: `page.waitForFunction: Timeout 700ms exceeded.` (verified) | Catch asserts message; list still empty; continue at Step 3 |
| `TC-W-FN-01` | Step 7 | `waitForFunction(... === "Counter: 99", null, { timeout: 500 })` | Rejects `TimeoutError`: `page.waitForFunction: Timeout 500ms exceeded.` (verified) | Catch asserts message; `counter-result` still `Counter: 0` |
| `TC-W-EVT-01` | Step 3 | `waitForEvent("popup", { timeout: 600 })` started after the popup already opened | Rejects `TimeoutError`: `page.waitForEvent: Timeout 600ms exceeded while waiting for event "popup"` (verified, 606ms) | Catch asserts message; close `popup2`; pages back to 1 |
| `TC-W-EVT-01` | Step 5 | `waitForEvent("download", { timeout: 600 })` with no download triggered | Rejects `TimeoutError`: `page.waitForEvent: Timeout 600ms exceeded while waiting for event "download"` (verified, 609ms) | Catch asserts message; continue |
| `TC-W-EVT-01` | Step 11 | `Promise.all([waitForEvent("dialog", { timeout: 3000 }), click({ timeout: 3000 })])` on disposable `p2` | Rejects `TimeoutError` after ~3s (observed `locator.click: Timeout 3000ms exceeded.`; dialog stays pending and blocks `p2`) | Catch asserts `TimeoutError` + message contains `Timeout 3000ms exceeded`; `finally { await p2.close(); }`; pages back to 1; main page unaffected. **Never use in real tests** |
| `TC-W-TO-01` | Steps 4-5, 7 (fixes in 6, 8-10) | Fixed sleeps (`waitForTimeout(500)`, `waitForTimeout(2500)`, `waitForTimeout(1000)`) observed safely instead of asserting a synchronized result | Step 4: spinner still visible, loaded 0, appears 0, progress regex only (observed 0%/10%). Step 5: progress regex only (observed `90%`; `100%` also possible at ~3s). Step 7: `isEnabled()` false and text `Enables in 3s` after 1s | Real-wait fixes in Step 6 (`waitForFunction` 100%), Step 8 (`expect(...).toBeEnabled({ timeout: 5000 })`), Steps 9-10 (reload -> real wait chain) |
| `TC-W-DCL-01` | — | No wrapped timeout step | Step 7 is a **passing** race edge check (asserts `readyState === "loading"` after the bad ordering, then `interactive` after the explicit wait) - not a timeout demo | Disposable `p2` closed inside Step 7 |
| `TC-W-LOAD-01` | — | No wrapped timeout step | All waits positive; volatile load-time values (shadow root, exact progress) are recorded only, never asserted | — |

**Rules for wrapped steps:**

- Catch block must assert `e.name === "TimeoutError"` and the specific message (strip Playwright's multi-line call log with `e.message.split("\n")[0]` when matching the exact first line).
- Never swallow an unexpected success: if a wrapped negative wait resolves when it must reject, the test should fail with a clear message (except the documented environment-dependent branches in `TC-W-NI-01` Steps 3 and 5).
- Use short explicit timeouts for negative checks (500-700ms; events 600ms); the 3000ms deadlock check runs only on a disposable page that is closed in `finally`.
- Message shapes are API-specific: `page.waitForSelector`, `page.waitForURL`, `page.waitForFunction`, `page.waitForLoadState` append `Timeout Nms exceeded.`; `page.waitForEvent` appends `Timeout Nms exceeded while waiting for event "<event>"`; the deadlock check surfaces the click timeout (`locator.click: Timeout 3000ms exceeded.` observed).

---

## 12. Notes for Automation

**General strategy**

- Prefer web-first assertions first: `await expect(locator).toBeVisible()`, `toBeHidden()`, `toBeEnabled()`, `toHaveText()`, `toHaveCount()`, `toHaveURL()`. They retry automatically (default 5s) and remove most manual waits. Folded positive examples: `TC-W-SEL-01` Step 1, `TC-W-LOAD-01` Step 10, `TC-W-NI-01` Step 7, `TC-W-TO-01` Step 8.
- Use explicit waits when you need a **non-assertion transition or gate**: page load order, URL/history transitions, computed DOM conditions, or events (popup/download/dialog).
- Never use `waitForTimeout` to "wait for" something. It always sleeps the full duration and does not check the page. Keep it only as a temporary debugging pause and remove it before committing (`TC-W-TO-01` shows both the anti-pattern safely and the real-wait replacement).
- Never assert elapsed milliseconds. Values in this document are measurements from runs on 25 Dec 2026; page timings shift with hydration and network.
- Keep the wrapped-negative rules from Section 11: catch + assert the error message so negative checks pass, and keep deadlock demos on disposable pages closed in `finally`.

**Load states**

- `waitForLoadState("domcontentloaded")` after `goto(commit)` is the reliable first gate for DOM structure (`h1`, 30 sections). At DCL: `readyState` `"interactive"`, shadow root not attached, spinner visible, progress `0%`, `appears-later` absent (`TC-W-DCL-01` Steps 2-4).
- Do **not** start `waitForLoadState` in `Promise.all` with `goto` from a fresh page - it can resolve against the initial `about:blank` (`TC-W-DCL-01` Step 7). Run `await page.goto(URL, { waitUntil: "commit" })` first, then `await page.waitForLoadState("domcontentloaded")`; or use `goto(URL, { waitUntil: "domcontentloaded" })` (Step 8).
- `waitForLoadState("load")` genuinely blocks when load has not fired yet (hundreds of ms observed), but at `load` the spinner is still visible, `loaded-message` and `appears-later` absent, and hydration (shadow root) may or may not be complete. Never assert hydration or an exact progress value at `load` (`TC-W-LOAD-01` Steps 2-5). Always follow with real UI waits (Steps 6-9).
- `waitForLoadState("networkidle")` is included for practice only. It resolved in 5 runs (1.57-2.22s) and timed out once at 30s because fonts, Sentry, API calls and Next.js RSC prefetches continue after DCL. It also ignores the 2s/3s client timers (spinner still visible at progress 50%). Use it only with a short/capped explicit timeout and accept either outcome (`TC-W-NI-01` Steps 2-5), then use explicit UI-condition waits (Steps 6-7).

**`waitForSelector`**

- States: `visible` (default) = attached + CSS-visible; `attached` = in DOM (even if hidden); `hidden` = not visible OR not in DOM; `detached` = not in DOM (`TC-W-SEL-01` Steps 2-6, 8, 10-11).
- Return value is an `ElementHandle` for `attached`/`visible`, and `null` when a `hidden`/`detached` wait is satisfied. Check for `null` before calling handle methods (`TC-W-SEL-01` Step 12).
- Use `waitForSelector` for element states; use `waitForFunction` for computed conditions and `waitForEvent` for events. For new/regular UI assertions, prefer `expect(locator)` or `locator.waitFor({ state })`, which are locator-based and strict-aware; `waitForSelector` returns the first match and is practised here because it was requested.

**`waitForURL`**

- A string can be an exact URL (`https://www.sreenidhirajakrishnan.com/practice#section-19` verified) or a glob (`"**/practice#section-19"` verified); a RegExp (`/\/practice$/`, `/#section-19$/`) is safest for partial/hash URLs (`TC-W-URL-01` Steps 2-5).
- `waitForURL` checks the current URL first, so calling it after a persistent URL change (hash click, back/forward) still passes; for transient changes register it before the trigger with `Promise.all`. Always wait on the right `Page`: for popups use `popup.waitForURL(...)`, pair with `await expect(page).toHaveURL(...)` when you want assertion-style retry (`TC-W-URL-01` Steps 6-9).

**`waitForFunction`**

- Signature: `page.waitForFunction(pageFunction, arg, options)`. Pass args as the **second** parameter and `{ timeout }` / `{ polling }` as the **third** (`TC-W-FN-01` Step 4).
- The predicate runs in the browser page; it cannot call Playwright APIs. It resolves when the return value is **truthy** and returns a `JSHandle` wrapping that value; unwrap with `await handle.jsonValue()` or `handle.evaluate(...)` (`TC-W-FN-01` Steps 1, 4). Returning `0`, `""`, `false`, `null`, `undefined` or `NaN` keeps waiting until timeout (`TC-W-FN-01` Step 2).
- Default polling is `requestAnimationFrame` (`"raf"`). Use `waitForFunction` for counts, shadow root existence (`host.shadowRoot`) and style/width completion; for plain visibility/text/count, prefer `expect(locator)` (`TC-W-FN-01` Steps 5-6).
- When a condition only becomes true because of an action, start the wait before the action (`Promise.all([waitForFunction(...), click()])`; `TC-W-FN-01` Step 8).

**`waitForEvent`**

- Register the wait **before** the action that fires the event. Standard pattern: `const [pageOrDownload] = await Promise.all([page.waitForEvent("popup" or "download", { timeout }), trigger.click()]);`. If the event already happened before you call `waitForEvent`, it times out (`TC-W-EVT-01` Step 3).
- `predicate` filters events (verified for download filename `practice.txt`); non-matching events are ignored while waiting. `{ timeout }` controls the maximum wait and gives the error message seen in `TC-W-EVT-01` Step 5.
- Popups: always operate on the returned `popup` page object and `await popup.close()` in cleanup; assert `context.pages()` length returns to 1. Popups are `about:blank` with empty title/body (`TC-W-EVT-01` Steps 2-3, 12).
- Downloads: assert `download.suggestedFilename()`; read content via `download.path()` / `saveAs()`; never hard-code a local download path.
- Dialogs: the recommended pattern is `page.once("dialog", async d => { ... await d.accept() / d.dismiss(); })` registered **before** clicking (`TC-W-EVT-01` Steps 6-8). With no listener, Playwright auto-dismisses dialogs (no hang, Step 10). With `waitForEvent("dialog")`, never `await click()` before handling the dialog - start `dialogPromise`, start `clickPromise` without awaiting, await dialog, accept/dismiss, then await click (Step 9). Never use `Promise.all([waitForEvent("dialog"), click])` (Step 11 demonstrates the deadlock safely on disposable `p2` and recovers by closing it). If a dialog is ever left pending, close the page/context to recover.
- Dialog text is never in the page DOM; capture `dialog.type()`, `dialog.message()`, `dialog.defaultValue()` inside the handler/promise and assert the page's `alert-result` separately.

**Timeouts, reload and overlays**

- `{ timeout: n }` on a wait is a **maximum** wait; the call resolves as soon as the condition is met. Use extra headroom only for slow conditions (progress `100%`: `{ timeout: 10000 }`), not as a sleep.
- Observed defaults: `expect` 5s; `waitForLoadState` default timeout error showed 30000ms. Use explicit short timeouts (500-700ms; events 600ms) when demonstrating timeouts (wrapped, Section 11) and explicit moderate timeouts (3-5s) for events/URLs/assertions in these cases.
- Reload resets all React state - spinner back, results reset, popup/window results reset: `TC-W-SEL-01` Step 8, `TC-W-FN-01` Step 8, `TC-W-EVT-01` Step 12, `TC-W-TO-01` Step 9. Each case still starts from a fresh page where stated.
- Optional promo strip / purchase toast may appear depending on session. Do not assert them or absolute coordinates; avoid the bottom-left click area while a toast may be visible.
- Clean up inside the same case: close popups and disposable pages (`TC-W-DCL-01` Step 7, `TC-W-URL-01` Step 9, `TC-W-EVT-01` Steps 2-3, 11-12), handle every dialog, and leave `context.pages()` length 1 at the end.

---

## 13. Cross-Browser Verification Summary (Playwright 1.64.1, 25 Dec 2026)

Verified at 1440x900 in each browser where marked. Firefox was 157.0, WebKit 27.2. Chromium values include the latest combined probes (each of the 8 comprehensive case sequences was executed end to end in Chromium).

| Check | Chromium | Firefox | WebKit |
|---|---|---|---|
| `goto(URL, { waitUntil: "domcontentloaded" })` -> `readyState === "interactive"` (`TC-W-DCL-01` Step 8) | Yes | Yes | Yes |
| `waitForLoadState("load")` reaches `complete` (`TC-W-LOAD-01` Step 2) | Yes (451-832ms after DCL) | Yes (~450ms after DCL) | Yes (~854ms after DCL) |
| `waitForLoadState("networkidle")` after DCL (`TC-W-NI-01` Step 3) | Resolved 5 runs (1.57-2.22s); timed out once at 30s in an earlier probe | Resolved (~2.5s) | Resolved (~0.6s) |
| `waitForSelector(appears-later, { state: "visible" })` (`TC-W-SEL-01` Step 2) | Yes (2526ms combined; earlier 1820ms) | Yes | Yes |
| `waitForSelector(hover-submenu, { state: "attached" })` (`TC-W-SEL-01` Step 3) | Yes (13ms combined; earlier ~24ms) | Yes (~60ms) | Yes (~18ms) |
| `waitForSelector(hover-submenu, { state: "visible", timeout: 700 })` -> timeout (`TC-W-SEL-01` Step 6) | Yes (~705ms) | Yes (~704ms) | Yes (~703ms) |
| `waitForURL(/#section-19$/)` after sidebar click + `goBack()` / `goForward()` waits (`TC-W-URL-01` Steps 2, 6-7) | Yes (combined run) | Yes | Yes |
| `waitForFunction` progress width `100%` (`TC-W-FN-01` Step 6) | Yes (2172ms; earlier 2553ms) | Yes | Yes |
| `waitForEvent("popup")` -> `about:blank` (`TC-W-EVT-01` Step 2) | Yes (combined run) | Yes | Yes |
| `waitForEvent("download")` -> `practice.txt` (`TC-W-EVT-01` Step 4) | Yes (predicate form, combined run) | Yes (plain wait) | Yes (plain wait) |
| `page.once("dialog")` accept alert -> `Alert was shown and dismissed` (`TC-W-EVT-01` Step 6) | Yes | Yes | Yes |
| `waitForTimeout(300/500/800)` approx duration (`TC-W-TO-01` Steps 2-5) | Yes (0 -> 4ms; 300 -> 311ms; 500 -> 517ms; 800 -> 814ms) | Yes (300 -> ~303ms) | Yes (300 -> ~309ms) |
| `Promise.all([waitForEvent("dialog"), click])` deadlock (`TC-W-EVT-01` Step 11) | Yes (click `Timeout 3000ms exceeded`, dialog pending, `p2.close()` recovers) | Not probed | Not probed |
| `networkidle` 30s timeout observation (`TC-W-NI-01` Step 3 background) | Yes (once, earlier probe) | Not observed in probe | Not observed in probe |

Other checks - including the combined `TC-W-NI-01` conditional chain, the remaining `waitForSelector` states and return values, `waitForURL` exact/glob/already-matching forms, `popup.waitForURL`, `waitForFunction` falsy/impossible wrapped timeouts and argument form, popup late-listener timeout, download predicate and no-download timeout, confirm/prompt dialogs, no-listener auto-dismiss, and the `waitForTimeout` anti-pattern snapshots - were verified in **Chromium only**. Re-run in Firefox/WebKit if you need cross-browser sign-off; behaviour confirmed per engine overrides any assumption here.

---

## 14. Needs Live Verification

The following were **not** probed and should be confirmed before adding tests that depend on them:

- `waitForLoadState("networkidle", { timeout: 12000 })` **timeout branch** - the 12000ms timeout message in `TC-W-NI-01` Step 3 is inferred from the verified `timeout: 1` message (`page.waitForLoadState: Timeout 1ms exceeded.`) and the once-observed default-timeout message (`Timeout 30000ms exceeded`); a timeout at exactly 12000ms was not itself observed.
- `waitForSelector('[data-testid="hover-submenu"]', { state: "detached" })` - the submenu is attached-but-hidden, so `detached` is expected to wait/time out, but this exact combination was not run.
- `waitForEvent("dialog")` deadlock and recovery in Firefox/WebKit - verified in Chromium only; regardless, use `page.once("dialog")` for dialogs.
- `waitForFunction` with a numeric `polling` interval option, and `waitForURL` with a predicate function or `URLPattern` - only string (exact/glob) and RegExp forms were probed.
- `waitForLoadState()` with **no** state argument (default state) - not probed; always pass an explicit state as in these cases.
- `waitForTimeout` with negative/NaN values - not probed; only non-negative integers were tested.
- Confirm, prompt and no-listener auto-dismiss dialog flows (`TC-W-EVT-01` Steps 7, 8, 10) - verified in Chromium only in the combined probe.
- Combined `TC-W-TO-01` Steps 7-8 (Section 2 1s sleep snapshot + `toBeEnabled` fix) - verified in the Chromium combined probe under the previously measured ~3s delayed-enable timing; re-check if Section 2 behaviour changes.
- `networkidle` stability in your CI environment - resolved in all 5 recent Chromium runs but timed out once at 30s earlier, and Firefox/WebKit resolved once each; do not rely on it for deterministic pass/fail beyond the either-outcome branch in `TC-W-NI-01`.
- Exact millisecond values in Section 1.3 and Section 13 - environment-dependent observations, never assert them as exact numbers.

---

## 15. Optional Git / GitHub Flow (placeholders)

This document is test-case-only (no automation code). If you want to commit it, use your normal branch/PR flow; replace placeholders before running:

```bash
git checkout -b <branch-name>
# review the file, then:
git add tests/Waits/waits-test-cases.md
git commit -m "<commit-message>"
git push -u origin <branch-name>
# open a PR in GitHub and request review
```

- Do not commit temporary probe scripts or download files from your temp folder.
- Related document: `tests/Assertions/assertion.md` holds the full assertion-practice set for the same `/practice` page; this file focuses only on waits.

