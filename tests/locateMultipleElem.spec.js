const {test,expect} = require('@playwright/test');

test('Locate Multiple Elements',async({page})=>{

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index',{waitUntil:'domcontentloaded'});

    const links=await page.$$('a');
    for (const link of links)
    {
        const linktext=await link.textContent();
        console.log(linktext);
    }

    const products=await page.$$("//div[@id='tbodyid']/div/h4/a");
    for (const product of products)
        {
            const pdtName=await product.textContent();
            console.log(pdtName);
        }
})