import { test, expect, type Page } from "@playwright/test";

/*
 * Section 14: Hover Menu
 * Test cases: tests/MouseAction/mouse-keyboard-actions-test-cases.md (TC-MK-11..13)
 *
 * Verified behaviour: hovering `Hover me` reveals the submenu;
 * moving the pointer outside the group hides it again.
 */
const PRACTICE_URL = "https://www.sreenidhirajakrishnan.com/practice";

function section14(page: Page) {
  const container = page.locator("section#section-14");
  return {
    heading: container.getByRole("heading", { level: 2 }),
    description: container.locator("p").filter({ hasText: "Practise hovering a menu item" }),
    hoverTrigger: page.getByTestId("hover-menu-trigger"),
    hoverSubMenu: page.getByTestId("hover-submenu"),
    items: [
      page.getByTestId("submenu-item-1"),
      page.getByTestId("submenu-item-2"),
      page.getByTestId("submenu-item-3"),
    ],
  };
}

test.beforeEach(async ({ page }) => {
  await page.goto(PRACTICE_URL);
});

test("TC-MK-11 — Section 14 UI validation", async ({ page }) => {
  const { heading, description, hoverTrigger, hoverSubMenu, items } =
    section14(page);

  await heading.scrollIntoViewIfNeeded();

  await expect(heading).toBeVisible();
  await expect(heading).toHaveText("Section 14: Hover Menu");

  await expect(description).toBeVisible();
  await expect(description).toHaveText(
    "Practise hovering a menu item to reveal a submenu (Actions class hover/move-to-element).",
  );

  await expect(hoverTrigger).toBeVisible();
  await expect(hoverTrigger).toBeEnabled();
  await expect(hoverTrigger).toHaveText("Hover me");
  await expect(hoverTrigger).toHaveAttribute("id", "hover-menu-trigger");
  await expect(hoverTrigger).toHaveAttribute(
    "data-testid",
    "hover-menu-trigger",
  );
  await expect(hoverTrigger).toHaveAttribute("aria-label", "Hover menu trigger");

  await expect(hoverSubMenu).toBeHidden();
  await expect(hoverSubMenu).toHaveAttribute("data-testid", "hover-submenu");
  await expect(hoverSubMenu).toHaveAttribute("aria-label", "Hover submenu");

  await expect(items[0]).toHaveText("Submenu item 1");
  await expect(items[1]).toHaveText("Submenu item 2");
  await expect(items[2]).toHaveText("Submenu item 3");

  await expect(page).toHaveURL(/\/practice\/?$/);
});

test("TC-MK-12 — Hover reveals submenu", async ({ page }) => {
  const { hoverTrigger, hoverSubMenu, items } = section14(page);

  await expect(hoverSubMenu).toBeHidden();

  await hoverTrigger.hover();
  await expect(hoverSubMenu).toBeVisible();
  await expect(items[0]).toBeVisible();
  await expect(items[0]).toHaveText("Submenu item 1");
  await expect(items[1]).toBeVisible();
  await expect(items[1]).toHaveText("Submenu item 2");
  await expect(items[2]).toBeVisible();
  await expect(items[2]).toHaveText("Submenu item 3");

  await page.mouse.move(0, 0);
  await expect(hoverSubMenu).toBeHidden();
  await expect(page).toHaveURL(/\/practice\/?$/);
});

test("TC-MK-13 — Hover submenu stability", async ({ page }) => {
  const { hoverTrigger, hoverSubMenu, items } = section14(page);

  // Center the section so the menu stays clear of the sticky header during pointer moves.
  await page
    .locator("#section-14")
    .evaluate((el) => el.scrollIntoView({ block: "center" }));

  await hoverTrigger.hover();
  await expect(hoverSubMenu).toBeVisible();

  // locator.hover() tries to scroll the absolutely positioned items and lands
  // under the sticky header, so move the pointer within the visible menu instead.
  for (const item of items) {
    const box = await item.boundingBox();
    if (!box) throw new Error("Submenu item has no bounding box");
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await expect(hoverSubMenu).toBeVisible();
  }

  // Submenu items are plain <li> elements with no click handler.
  await page.mouse.move(0, 0);
  await expect(hoverSubMenu).toBeHidden();
  await expect(page).toHaveURL(/\/practice\/?$/);
});
