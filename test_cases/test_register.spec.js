import { test, expect } from "@playwright/test";
import { Register } from "../pages/Registration.js";

test('register', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    const register_page = new Register(page);

    await page.goto('/');

    await register_page.check_regi_link();
    await expect(register_page.check_regi_page()).toBeVisible();
    await register_page.get_regi_details();
});