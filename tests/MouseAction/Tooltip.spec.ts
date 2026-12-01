import {test, expect, type Page} from "@playwright/test";
/* 1.4 Section 15 - Tooltip

| Element | id | data-testid | aria-label / role | Type / State | Visible text |
|---|---|---|---|---|---|
| Tooltip trigger | `tooltip-trigger` | `tooltip-trigger` | `aria-label="Tooltip trigger"` | Span/text trigger | `Hover for tooltip` |
| Tooltip bubble | — | `tooltip-bubble` | `role="tooltip"` | Hidden before hover; visible on hover (`group-hover:block`) | `This is the tooltip text` |
| Section container | `section-15` | — | — | Section | `Section 15: Tooltip` | */
const PRACTICE_URL ="https://www.sreenidhirajakrishnan.com/practice";
function Section15(page: Page){
    const  container= page.locator("section#section-15");
return{
    
    heading: container.getByRole("heading",{level: 2}),
    description: container.locator("p").filter({hasText:"Practise triggering and reading a tooltip that appears on hover."}),
    trigger : page.getByTestId("tooltip-trigger"),
    bubble: page.getByTestId("tooltip-bubble")
}
}
test.beforeEach("Section 15 - Tooltip",async({page})=>
{
    await page.goto(PRACTICE_URL, {waitUntil: "domcontentloaded"})
})
/* 2.4 Section 15 - Tooltip

#### TC-MK-14 — Section 15 UI validation

| S.No | Step | Action | Expected Result / Assertion |
|---|---|---|---|
| 1 | Navigate | Scroll to Section 15 | Heading `Section 15: Tooltip` is visible. |
| 2 | Check description | Read description text | Text is `Practise triggering and reading a tooltip that appears on hover.` |
| 3 | Check trigger | Locate tooltip trigger | `Hover for tooltip` is visible. |
| 4 | Check tooltip default state | Inspect tooltip before hover | `[data-testid="tooltip-bubble"]` is hidden/not visible. |
| 5 | Check tooltip attributes | Inspect tooltip element | Has `data-testid="tooltip-bubble"` and `role="role"`. |
*/
test("TC-MK-14 — Section 15 UI validation",async({page})=>
{
    const tt = Section15(page);
    await tt.heading.scrollIntoViewIfNeeded();
    await expect(tt.heading).toBeVisible();
    await expect(tt.description).toHaveText("Practise triggering and reading a tooltip that appears on hover.");
    await expect(tt.trigger).toBeVisible();
    await expect(tt.bubble).toBeHidden();
    await expect(tt.bubble).toHaveAttribute("role","tooltip");
})
/*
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
 */
test("TC-MK-15 — Tooltip appears on hover",async({page})=>
{
    const tt = Section15(page);
    await expect(tt.bubble).toBeHidden();
    await tt.trigger.hover();
    await expect(tt.bubble).toBeVisible();
    await expect(tt.bubble).toHaveText("This is the tooltip text");
    await page.mouse.move(0,0);
})