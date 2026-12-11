import { test, expect, Locator, type Page } from "@playwright/test";
test.beforeEach("Launch site", async ({ page }) => {
  await page.goto("https://www.sreenidhirajakrishnan.com/practice", {
    waitUntil: "domcontentloaded",
  });
  await expect(page).toHaveTitle(
    "Free Automation Practice Playground: Selenium, Playwright, Cypress, Robot Framework | Sreenidhi Rajakrishnan",
  );
});
/* 1. Verified Facts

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

> Absolute `scrollY` values shift when the promo strip is absent. Assert relative positions, not exact page coordinates. */

function section19(page: Page) {
  const section19 = page.locator("section#section-19");
  return {
    heading: section19.getByRole("heading", { level: 2 }),
    description: section19.getByText(
      "Practise scrolling a far-away element into view before asserting on it.",
    ),
    spacer: page.getByTestId("scroll-spacer"),
    target: page.getByTestId("scroll-target"),
    targetPostion: page.locator(""),
  };
}
/* TC-SC-01 — Page scrolling and visibility assertions

**Goal:** Prove the target is in the DOM but not in the viewport, then scroll it into view using wheel and keyboard.

| No | Step | Expected Result |
|---|---|---|
| 1 | Load the page and locate `#scroll-target` | `toBeVisible()` passes; `not.toBeInViewport()` passes; `boundingBox().y` is greater than the viewport height |
| 2 | Move mouse to page centre and wheel down 6000px | Page scrolls; target becomes `toBeInViewport()`; text is still `You scrolled to me` |
| 3 | Scroll past the target (for example to 7000px) | Target is `toBeVisible()` but `not.toBeInViewport()` |
| 4 | Press `Home`, `End`, `PageDown`, `ArrowDown` | Home = top, End = max scroll, PageDown = about one viewport, ArrowDown = small move; header stays sticky |
| 5 | Scroll back to the target using the offset from TC-SC-02 | Target is in the viewport again |

**Hint:** `isVisible()` means CSS-visible, not on screen. Use `toBeInViewport()` or `boundingBox()` for scroll assertions. Move the mouse over the page before using `mouse.wheel()`.*/
test("TC-SC-01 — Page scrolling and visibility assertions", async ({ page }) => {
  const sf = section19(page);
  await expect(sf.target).toBeVisible();
  await expect(sf.target).not.toBeInViewport();
  let targetBB = await sf.target.boundingBox();
  let viewport = page.viewportSize()!;
  expect(targetBB!.y).toBeGreaterThan(viewport.height);
  await page.mouse.move(viewport.width/2,viewport.height/2);
  await page.mouse.wheel(0,6000);
  await expect(sf.target).toBeInViewport();
  await expect(sf.target).toHaveText("You scrolled to me");
  await page.mouse.wheel(0,8000);
  await expect(sf.target).toBeVisible();
  await expect(sf.target).not.toBeInViewport();
 await page.keyboard.press("Home");
 await expect(page.locator("header.sticky")).toBeInViewport();
 await page.keyboard.press("PageDown");
 await expect(page.getByText("See the interview Q&A →")).toBeInViewport(); 
 await page.keyboard.press("ArrowDown");
await expect(page.getByText('Section 2: Button Interactions')).toBeInViewport();
 await page.keyboard.press("End");
 await expect(page.locator("footer")).toBeInViewport();
 
});

/* TC-SC-02 — Scroll-to-element methods

**Goal:** Know which scrolling method to use and which one hides the target under the sticky header.

| No | Step | Expected Result |
|---|---|---|
| 1 | Run `target.scrollIntoView()` | Target top ≈0px and is covered by the 65px header. Do not use this for a user-visible assertion |
| 2 | Run `window.scrollTo(0, targetDocTop - 96)` | Target top ≈96px, about 31px below the header |
| 3 | Run `target.scrollIntoView({ block: "center" })` | Target is centred (top ≈440px in a 900px viewport) and fully visible |
| 4 | Run `await target.scrollIntoViewIfNeeded()` | Target is in the viewport and not under the header |
| 5 | From the top, click the offscreen `#increment-btn` | Playwright scrolls it into view automatically; counter becomes `Counter: 1`; no manual scroll was needed |

**Hint:** Sticky header = 65px and sections use `scroll-margin-top: 96px`. Default `scrollIntoView()` aligns to the top and gets covered. Prefer `scrollIntoViewIfNeeded()` or subtract 96px manually. */

test("TC-SC-02 — Scroll-to-element methods", async ({ page }) => {
    
})