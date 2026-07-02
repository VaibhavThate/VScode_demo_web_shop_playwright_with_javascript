import {test, expect} from '@playwright/test';
import { Login } from '../pages/Login.js';
import { loginData } from '../test_file/test_login_data.js';
import { da } from '@faker-js/faker';

test.describe('login ddt', () =>{
    for(const data of loginData) {
        test(`Login test - ${data.expected}`, async ({browser}) =>{
            const context = await browser.newContext();
            const page = await context.newPage();
            
            const login_page = new Login(page);

            await page.goto("/");
            await login_page.get_login_page();
            await login_page.get_login(data.email, data.password);

            if (data.expected == 'successful'){
                await expect(login_page.check_dashboard_page()).toBeVisible();
            }
            else if (data.expected == 'invalid_email'){
                await expect(login_page.check_error_msg()).toHaveText("Login was unsuccessful. Please correct the errors and try again.");
            }
            else if (data.expected == 'invalid_password'){
                await expect(login_page.check_error_msg()).toHaveText("Login was unsuccessful. Please correct the errors and try again.");
            }
            else if (data.expected == 'invalid_email_and_password'){
                await expect(login_page.check_error_msg()).toHaveText("Login was unsuccessful. Please correct the errors and try again.");
            }
        });
    }
})