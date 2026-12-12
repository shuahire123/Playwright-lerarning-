import {test, expect} from "@playwright/test";
test.beforeEach("Lauch page",async({page})=>
{
    await page.goto("https://testkru.com/Elements/SVGelemnts");
})
test("SVG text",async({page})=>
{
    let text = page.locator(".col-6 svg text");
    await expect(text).toBeVisible();
    await expect(text).toHaveText("SVG text ( Click on me! )");
    await text.click();
    await expect(text).toHaveText("Clicked!");
})
test("SVG circle",async({page})=>
{
    let circle = page.locator(".col-6 circle");
    await expect(circle).toHaveCSS('fill','rgb(100, 149, 237)');
    await circle.hover();
    await expect(circle).toHaveCSS('fill','rgb(255, 255, 0)');
})
test("SVG rectangle",async({page})=>
{
    let rectangle = page.locator("svg[height='100'] ").last().locator("rect");
    await expect(rectangle).toHaveAttribute('width',"300");
    await expect(rectangle).toHaveAttribute('height',"75");
})
test("SVG rectangle double",async({page})=>
{
    let rectangle = page.locator("svg[height='100%']");
    await expect(rectangle.locator("rect").first()).toHaveAttribute('style',"fill: dodgerblue;");
    await expect(rectangle.locator("rect").last()).toHaveAttribute('style',"fill: tomato;");
})
