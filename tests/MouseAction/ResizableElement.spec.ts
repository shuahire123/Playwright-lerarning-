import { test, type Page, expect } from "@playwright/test";
const PRACTICE_URL = "https://www.sreenidhirajakrishnan.com/practice";
function Section29(page: Page) {
  const container = page.locator("section#section-29");
  return {
    heading: container.getByRole("heading", { level: 2 }),
    description: container
      .locator("p")
      .filter({
        hasText:
          "Practise resizing an element by dragging its bottom-right handle.",
      }),
    box: page.getByTestId("resizable-box"),
  };
}
test.beforeEach("Section 29 - Resizable Element", async ({ page }) => {
  await page.goto(PRACTICE_URL, { waitUntil: "domcontentloaded" });
});
test("TC-MK-24 — Section 29 UI validation", async ({ page }) => {
  const ss = Section29(page);
  await ss.heading.scrollIntoViewIfNeeded();
  await expect(ss.heading).toBeVisible();
  await expect(ss.description).toHaveText(
    "Practise resizing an element by dragging its bottom-right handle.",
  );
  await expect(ss.box).toBeVisible();
  await expect(ss.box).toHaveText("Drag my bottom-right corner to resize me.");
  await expect(ss.box).toHaveAttribute(
    "style",
    "resize:both;overflow:auto;min-width:120px;min-height:80px;width:200px;height:100px",
  );
  await expect(ss.box).toHaveAttribute("id", "resizable-box");
});
test("TC-MK-25 — Resize box by dragging bottom-right handle", async ({ page }) => {
  const ss = Section29(page);
  await ss.box.scrollIntoViewIfNeeded();
    const beforeBoxProp = await ss.box.boundingBox();
     if(!beforeBoxProp) throw new Error("Box not found");
   const cornerX = beforeBoxProp.x + (beforeBoxProp.width-6);
   const cornerY = beforeBoxProp.y + (beforeBoxProp.height-6);
   await page.mouse.move(cornerX, cornerY);
   await page.mouse.down();
   await page.mouse.move(cornerX+100,cornerY+10,{steps: 20});
   await page.mouse.up();
    const afterBoxProp = await ss.box.boundingBox();
     if(!afterBoxProp) throw new Error("Box not found");
   const newCornerX = afterBoxProp.x + (afterBoxProp.width-6);
   const newCornerY = afterBoxProp.y + (afterBoxProp.height-6);
   expect(newCornerX).toBeGreaterThan(cornerX);
   expect(newCornerY).toBeGreaterThan(cornerY);
   await expect(ss.box).toBeVisible();
});
