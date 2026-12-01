import { test, expect, Locator } from "@playwright/test";
let section2: Locator;
let section2HeadingTxt: Locator;
let discrptionTxt: Locator;
let singleClickBtn: Locator;
let doubleClickBtn: Locator;
let rightClickBtn: Locator;
let disableBtn: Locator;
let start3TimerBtn: Locator;
let enableIn3SecBtn: Locator;
let originalLabelBtn: Locator;
let singleClickResult: Locator;
let doubleClickResult: Locator;
let rightClickResult: Locator;
test.beforeEach("Test Cases: Mouse and Keyboard Actions", async ({ page }) => {
  await page.goto("https://www.sreenidhirajakrishnan.com/practice");
   section2 = page.locator("section#section-2");
  section2HeadingTxt = section2.locator("h2");
  discrptionTxt = section2.locator("p").nth(0);
  singleClickBtn = page.getByTestId("single-click-btn");
  doubleClickBtn = page.getByTestId("double-click-btn");
  rightClickBtn = page.getByTestId("right-click-btn");
  disableBtn = page.getByTestId("disabled-btn");
  start3TimerBtn = page.getByTestId("start-delay-btn");
  enableIn3SecBtn = page.getByTestId("delayed-enable-btn");
  originalLabelBtn = page.getByTestId("relabel-btn");
  singleClickResult = page.getByTestId("single-click-result");
  doubleClickResult = page.getByTestId("double-click-result");
  rightClickResult = page.getByTestId("right-click-result");
});

test("TC-MK-01 — Section 2 UI validation", async ({ page }) => {
  await expect(section2HeadingTxt).toBeVisible();
  await expect(discrptionTxt).toHaveText(
    "Practise single click, double click, right click, disabled buttons, a button that enables after 3s, and a self-relabelling button.",
  );
  await expect(singleClickBtn).toBeVisible();
  await expect(doubleClickBtn).toBeVisible();
  await expect(rightClickBtn).toBeVisible();
  await expect(disableBtn).toBeVisible();
  await expect(start3TimerBtn).toBeVisible();
  await expect(enableIn3SecBtn).toBeVisible();
  await expect(originalLabelBtn).toBeVisible();

  await expect(singleClickBtn).toBeEnabled();
  await expect(doubleClickBtn).toBeEnabled();
  await expect(rightClickBtn).toBeEnabled();
  await expect(disableBtn).not.toBeEnabled();
  await expect(start3TimerBtn).toBeEnabled();
  await expect(enableIn3SecBtn).not.toBeEnabled();
  await expect(originalLabelBtn).toBeEnabled();

  await expect(singleClickBtn).toHaveAttribute(
    "aria-label",
    "Single click button",
  );
  await expect(doubleClickBtn).toHaveAttribute(
    "aria-label",
    "Double click button",
  );
  await expect(rightClickBtn).toHaveAttribute(
    "aria-label",
    "Right click button",
  );
  await expect(disableBtn).toHaveAttribute("aria-label", "Disabled button");
  await expect(start3TimerBtn).toHaveAttribute("aria-label", "Start delay");
  await expect(enableIn3SecBtn).toHaveAttribute(
    "aria-label",
    "Delayed enable button",
  );
  await expect(originalLabelBtn).toHaveAttribute(
    "aria-label",
    "Relabel button",
  );

  await expect(singleClickResult).toHaveText("No click yet");
  await expect(doubleClickResult).toHaveText("Not double-clicked");
  await expect(rightClickResult).toHaveText("Not right-clicked");
});
test("//TC-MK-02 — Single click action", async ({ page }) => {
  await singleClickBtn.click();
  await expect(singleClickResult).toHaveText("Single clicked!");
  await singleClickBtn.click();
  await expect(singleClickResult).toHaveText("Single clicked!");
  await expect(singleClickBtn).toBeVisible();
  await expect(singleClickBtn).toBeEnabled();
  await expect(page).toHaveURL(
    "https://www.sreenidhirajakrishnan.com/practice",
  );
});
test("//TC-MK-03 — Double click action", async ({ page }) => {
  await doubleClickBtn.dblclick();
  await expect(doubleClickResult).toHaveText("Double clicked!");
  await doubleClickBtn.dblclick();
  await expect(doubleClickResult).toHaveText("Double clicked!");
  await expect(doubleClickBtn).toBeVisible();
  await expect(doubleClickBtn).toBeEnabled();
  await expect(page).toHaveURL(
    "https://www.sreenidhirajakrishnan.com/practice",
  );
});

test("TC-MK-04 — Right click / context click action", async ({ page }) => {
  await rightClickBtn.click({button: "right"});
  await expect(rightClickResult).toHaveText("Right click captured (context menu blocked)");
  await rightClickBtn.click({button: "right"});
  await expect(rightClickResult).toHaveText("Right click captured (context menu blocked)");
  await expect(rightClickBtn).toBeVisible();
  await expect(rightClickBtn).toBeEnabled();
  await expect(page).toHaveURL(
    "https://www.sreenidhirajakrishnan.com/practice",
  );
});

test("TC-MK-05 — Always disabled button", async ({ page }) => {
    await expect(disableBtn).toBeVisible();
    await expect(disableBtn).toHaveText("Always Disabled");
    await expect(disableBtn).not.toBeEnabled();
});

test("TC-MK-06 — Delayed enable button after 3 seconds", async ({ page }) => {
    await expect(enableIn3SecBtn).not.toBeEnabled();
    await expect(enableIn3SecBtn).toHaveText("Enables in 3s");
    await start3TimerBtn.click();
    await expect(enableIn3SecBtn).not.toBeEnabled();
    await expect(enableIn3SecBtn).toBeEnabled({timeout:4000});
    await expect(page).toHaveURL(
    "https://www.sreenidhirajakrishnan.com/practice",
  );
});

test("TC-MK-07 — Relabel button on click", async ({ page }) => {
    await expect(originalLabelBtn).toHaveText("Original Label");
    await originalLabelBtn.click();
    await expect(originalLabelBtn).toHaveText("Clicked Label");
    await originalLabelBtn.click();
    await expect(originalLabelBtn).toHaveText("Original Label");
    await page.reload({waitUntil: "domcontentloaded"});
    await expect(originalLabelBtn).toHaveText("Original Label");
});
