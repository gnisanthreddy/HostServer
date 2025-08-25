const { test, expect } = require("@playwright/test");
// import { json_utility } from "../utility/json_utility/json_utility.js";
// const testDataInput = JSON.parse(JSON.stringify(require(`../resources/opportunity.json`)));

test.describe('Verify that opportunity sample', () => {
    var tc_field_Values;
    test.beforeEach(async ({ page }, testInfo) => {
        // tc_field_Values = await json_utility.readJson(testDataInput, testInfo.title);

    });
    test('Verify that opportunity creation is working', { tag: '@demo' }, async ({ page }, testInfo) => {
        test.setTimeout(360000);
        await page.goto("https://aitoolspoc2--devopsagnt.sandbox.my.salesforce.com/");
        await page.fill("#username", "gnisanthreddy@deloitte.com.devopsagnt");
        await page.fill("#password", "Nisanth@1");
        await page.click("#Login");

        // Navigate to Sandboxes page
        // await page.goto("https://yourInstance.lightning.force.com/lightning/setup/Sandboxes/home");

        // Click the sandbox and refresh
        await page.click(`text=${sandboxName}`);
        await page.click("text=Refresh");

        await browser.close();
        //res.json({ status: `Sandbox ${sandboxName} refresh started` });
    });
})
//app.listen(3000, () => console.log("Bot running locally on port 3000"));