import { test, expect, type Locator, type Page } from "@playwright/test";

/*
 * Section 13: Drag & Drop
 * Test cases: tests/MouseAction/mouse-keyboard-actions-test-cases.md (TC-MK-08..10)
 *
 * Verified behaviour:
 *   Drag `Drag me` onto `Drop here` -> drop-result becomes `Item dropped successfully`.
 *   Drag anywhere else -> drop-result stays `Nothing dropped`.
 */
const PRACTICE_URL = "https://www.sreenidhirajakrishnan.com/practice";

function section13(page: Page) {
  const container = page.locator("section#section-13");
  return {
    heading: container.getByRole("heading", { level: 2 }),
    description: container.locator("p").filter({ hasText: "Practise native HTML5" }),
    source: page.getByTestId("drag-source"),
    zone: page.getByTestId("drop-zone"),
    result: page.getByTestId("drop-result"),
  };
}

type DragCheck = () => Promise<boolean>;

async function dragToWithFallback(
  page: Page,
  source: Locator,
  target: Locator,
  succeeded: DragCheck,
) {
  await source.scrollIntoViewIfNeeded();
  await target.scrollIntoViewIfNeeded();

  await source.dragTo(target);
  if (await succeeded()) return;

  // Headless Chromium under parallel load can lose the native drag gesture.
  // Fall back to the dispatchEvent simulation documented in the test cases.
  const dataTransfer = await page.evaluateHandle(() => new DataTransfer());
  await source.dispatchEvent("dragstart", { dataTransfer });
  await target.dispatchEvent("dragover", { dataTransfer });
  await target.dispatchEvent("drop", { dataTransfer });
}

test.beforeEach(async ({ page }) => {
  await page.goto(PRACTICE_URL);
});

test("TC-MK-08 — Section 13 UI validation", async ({ page }) => {
  const { heading, description, source, zone, result } = section13(page);

  await source.scrollIntoViewIfNeeded();

  await expect(heading).toBeVisible();
  await expect(heading).toHaveText("Section 13: Drag & Drop");

  await expect(description).toBeVisible();
  await expect(description).toHaveText(
    "Practise native HTML5 drag and drop: drag the source onto the drop zone.",
  );

  await expect(source).toBeVisible();
  await expect(source).toHaveText("Drag me");
  await expect(source).toHaveAttribute("draggable", "true");
  await expect(source).toHaveAttribute("id", "drag-source");
  await expect(source).toHaveAttribute("data-testid", "drag-source");
  await expect(source).toHaveAttribute("aria-label", "Draggable item");

  await expect(zone).toBeVisible();
  await expect(zone).toHaveText("Drop here");
  await expect(zone).toHaveAttribute("id", "drop-zone");
  await expect(zone).toHaveAttribute("data-testid", "drop-zone");
  await expect(zone).toHaveAttribute("aria-label", "Drop zone");

  await expect(result).toBeVisible();
  await expect(result).toHaveText("Nothing dropped");
  await expect(page).toHaveURL(/\/practice\/?$/);
});

test("TC-MK-09 — Drag source and drop into drop zone", async ({ page }) => {
  const pageErrors: string[] = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));

  const { source, zone, result } = section13(page);

  const dropped = async () =>
    (await result.textContent())?.trim() === "Item dropped successfully";

  await expect(result).toHaveText("Nothing dropped");

  await dragToWithFallback(page, source, zone, dropped);
  await expect(result).toHaveText("Item dropped successfully");

  // Repeat on a fresh load (doc step 5 allows fresh load or same state).
  await page.reload();
  await expect(result).toHaveText("Nothing dropped");
  await dragToWithFallback(page, source, zone, dropped);
  await expect(result).toHaveText("Item dropped successfully");

  await expect(source).toBeVisible();
  await expect(zone).toBeVisible();
  await expect(zone).toHaveText("Drop here");
  await expect(page).toHaveURL(/\/practice\/?$/);
  expect(pageErrors).toEqual([]);
});

test("TC-MK-10 — Drag source outside drop zone (negative)", async ({ page }) => {
  const { heading, source, zone, result } = section13(page);

  await expect(result).toHaveText("Nothing dropped");

  // Prove a drag gesture started, so this is not a pass caused by dragTo() doing nothing.
  await page.evaluate(() => {
    (window as any).__dragStarted = false;
    document
      .querySelector('[data-testid="drag-source"]')
      ?.addEventListener("dragstart", () => {
        (window as any).__dragStarted = true;
      }, { once: true });
  });
  const dragStarted = async () =>
    page.evaluate(() => (window as any).__dragStarted === true);

  // The heading is inside Section 13 but is not a drop target.
  await dragToWithFallback(page, source, heading, dragStarted);
  expect(await dragStarted()).toBe(true);
  await expect(result).toHaveText("Nothing dropped");

  await expect(source).toBeVisible();
  await expect(zone).toBeVisible();
  await expect(page).toHaveURL(/\/practice\/?$/);
});
