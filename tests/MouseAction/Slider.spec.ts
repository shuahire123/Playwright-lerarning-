import {test, type Page, expect} from "@playwright/test";
const PRACTICE_URL ="https://www.sreenidhirajakrishnan.com/practice";
function Section27(page: Page){
    const  container= page.locator("section#section-27");
return{
    
    heading: container.getByRole("heading",{level: 2}),
    description: container.locator("p").filter({hasText:"Practise moving a range slider and reading its live value."}),
    SliderInput : page.getByTestId("slider-input"),
    SliderResult: page.getByTestId("slider-result")
}
}
test.beforeEach("2.6 Section 27 - Slider",async({page})=>
{
    await page.goto(PRACTICE_URL, {waitUntil: "domcontentloaded"})
})
test("TC-MK-21 — Section 27 UI validation",async({page})=>
{   const ss = Section27(page);
    await expect(ss.heading).toBeVisible();
    await expect(ss.description).toHaveText("Practise moving a range slider and reading its live value.");
    await expect(ss.SliderInput).toHaveAttribute("type","range");
    await expect(ss.SliderResult).toHaveText("Value: 50");
})
test("TC-MK-22 — Change slider value using keyboard",async({page})=>
{   const ss = Section27(page);
    await expect(ss.SliderResult).toHaveText("Value: 50");
    await ss.SliderInput.focus();
    await page.keyboard.press("ArrowRight");
    await expect(ss.SliderResult).toHaveText("Value: 51");
    await page.keyboard.press("ArrowLeft");
    await expect(ss.SliderResult).toHaveText("Value: 50");
    let valueMin = Number(await ss.SliderInput.getAttribute("value"));
    while(valueMin > 0)
    {
        await page.keyboard.press("ArrowLeft");
         valueMin = Number(await ss.SliderInput.getAttribute("value"));
    }
    await expect(ss.SliderResult).toHaveText("Value: 0");
    let valueMax = Number(await ss.SliderInput.getAttribute("value"));
    while(valueMax < 100)
    {
        await page.keyboard.press("ArrowRight");
        valueMax = Number(await ss.SliderInput.getAttribute("value"));
    }
    await expect(ss.SliderResult).toHaveText("Value: 100");
})
test("TC-MK-23 — Change slider value using mouse",async({page})=>
{   const ss = Section27(page);
    await expect(ss.SliderResult).toHaveText("Value: 50");
    await ss.SliderInput.scrollIntoViewIfNeeded();
   let box= await ss.SliderInput.boundingBox();
    if(!box) throw new Error("Slider not found");
    const y = box.y + (box.height/2);
    const startX = box.x + (box.width/2);
    const dragX = box.x +(box.width*0.75);
    
    await page.mouse.move(startX,y);
    await page.mouse.down();
    await page.mouse.move(dragX,y, {steps:10});
    await page.mouse.up();

    let value = Number(await ss.SliderInput.getAttribute("value"));
      expect(value).toBeGreaterThan(50);
      await expect(ss.SliderResult).toHaveText(`Value: ${value}`);
       expect(value).toBeGreaterThanOrEqual(Number(await ss.SliderInput.getAttribute("min")));
       expect(value).toBeLessThanOrEqual(Number(await ss.SliderInput.getAttribute("max")));

})