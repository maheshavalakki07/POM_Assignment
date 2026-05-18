import { test, expect } from '@playwright/test'
import { Loginpage } from '../Pages/Loginpage';
import { Homepage } from '../Pages/Homepage';
import { CartPage } from '../Pages/Cartpage';

test('test 1', async ({ page }) => {
    const login = new Loginpage(page);
    await login.gotourl();
    await login.login('ramboai', 'ramboai@123');
    await page.waitForTimeout(3000);

    const homepage = new Homepage(page);
    await homepage.addtocartproduct("Nexus 6");
    await page.waitForTimeout(3000);
    await homepage.gotocart();

    const cart = new CartPage(page);
    await page.waitForTimeout(3000);
    const status = await cart.checkProductInCart('Nexus 6');
    expect(await status).toBe(true);
})

