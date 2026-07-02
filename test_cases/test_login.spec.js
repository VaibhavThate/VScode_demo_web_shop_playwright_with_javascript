import {test, expect} from '@playwright/test';
import { Login } from '../pages/Login.js';
import { email,password } from '../utility/login_data.js';

test('login', async ({browser}) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    
    const login_page = new Login(page);

    await page.goto("/");
    await login_page.get_login_page();
    await login_page.get_login(email, password);
})