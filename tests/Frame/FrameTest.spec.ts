import {test, expect} from "@playwright/test";
test.beforeEach("Launch site", async({page})=>
{
    await page.goto("https://ui.vision/demo/webtest/frames/", {waitUntil:"domcontentloaded"});
    await expect(page).toHaveTitle("Frames - Web Automation Test");
})
test("TC001 Verify Frame 1 input field", async({page})=>
{
    let frame1= page.frameLocator("[src='frame_1.html']");
    await frame1.locator("#id1 input").fill("Welcome");
    await expect(frame1.locator("#id1 input")).toHaveValue("Welcome");
})
test("Verify Frame 2 input field", async({page})=>
{
    let frame2= page.frameLocator("[src='frame_2.html']");
    await frame2.locator("#id2 input").fill("Suneel");
    await expect(frame2.locator("#id2 input")).toHaveValue("Suneel");
})
test("Verify Frame 3 parent frame textbox", async({page})=>
{
    let frame3= page.frameLocator("[src='frame_3.html']");
    await frame3.locator("#id3 input").fill("You are in Frame 3 - Tea");
    await expect(frame3.locator("#id3 input")).toHaveValue("You are in Frame 3 - Tea");
})
test("Access nested iframe inside Frame 3", async({page})=>
{
    let nestedFrame= page.frameLocator("[src='frame_3.html']").frameLocator("iframe");
    //await expect(nestedFrame).toBeVisible();
    await nestedFrame.locator("#i6").click();
    await expect( nestedFrame.locator("#i6")).toBeChecked();
    await nestedFrame.locator("#i24").click();
    await expect( nestedFrame.locator("#i24")).toBeChecked();
    await nestedFrame.locator('[jsname="OCpkoe"]').click();
    await expect(nestedFrame.locator("#i1 span")).toHaveText("Enter a short text");
    await nestedFrame.locator(".Xb9hP input").fill("test text");
    await expect(nestedFrame.locator(".Xb9hP input")).toHaveValue("test text");
    await nestedFrame.locator(".Pc9Gce.Wic03c textarea").fill("We are able to access all element in child frame");
    await expect(nestedFrame.locator(".Pc9Gce.Wic03c textarea")).toHaveValue("We are able to access all element in child frame");
    let submitBtn = nestedFrame.getByText("Submit",{exact: true});
    await expect(submitBtn).toBeEnabled();
    await submitBtn.click();
    await expect(nestedFrame.locator(".vHW8K")).toHaveText(`Thank you for testing the UI.Vision RPA software! As this is just a test form, all submitted data is automatically deleted.`);
})

test("Verify Frame 4 textbox", async({page})=>
{
    let frame4= page.frameLocator("[src='frame_4.html']");
    await frame4.locator("#id4 input").fill("Frame 4 Text");
    await expect(frame4.locator("#id4 input")).toHaveValue("Frame 4 Text");
})
test("Verify Frame 5 textbox", async({page})=>
{
    let frame5= page.frameLocator("[src='frame_5.html']");
    await frame5.locator("#id5 input").fill("playwright");
    await expect(frame5.locator("#id5 input")).toHaveValue("playwright");
})
test("Verify logo inside Frame 5", async({page})=>
{
    let frame5= page.frameLocator("[src='frame_5.html']");
    await frame5.getByText("https://a9t9.com").click();
    await expect(frame5.locator("#logo")).toBeVisible();
})