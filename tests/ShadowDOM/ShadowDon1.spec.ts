import {test, expect} from "@playwright/test";
test("",async({page})=>
{
    await page.goto("https://www.sreenidhirajakrishnan.com/practice");
    let section12 = page.locator("section#section-12");
    await expect(section12.getByRole("heading",{level:2})).toHaveText("Section 12: Shadow DOM");
    await expect(page.locator("[for='shadow-input']")).toBeVisible();
    let textBox = page.getByPlaceholder("type inside shadow root");
    await textBox.fill("shubham");
    await page.locator("#shadow-btn").click();
    await expect(textBox).toHaveValue("shubham");
    await expect(page.locator("#shadow-result")).toHaveText("Submitted: shubham");
})