import{test, expect} from '@playwright/test'

test('locator 1', async({page})=>{
    
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    // await page.waitForTimeout(10000);
    await page.getByPlaceholder("Username").fill("Admin");
    await page.getByPlaceholder("password").fill("admin123");
    await expect(page.getByText("Username")).toBeVisible();
    const symbol = await page.getByAltText("company-branding");
    await expect(symbol).toBeVisible();
    await page.getByRole('button',{type:"submit"}).click();
    await page.getByAltText("profile picture").click();
    await page.getByRole('link',{name:'Support'}).click();
    
})