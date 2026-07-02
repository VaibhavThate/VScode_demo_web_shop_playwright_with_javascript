import { expect } from "@playwright/test";
export class Login{
    constructor(page){
        this.page = page

        this.Login_link = page.locator(".ico-login");
        this.verify_login_page = page.getByText("Welcome, Please Sign In!");
        this.email_input = page.locator("#Email");
        this.password_input = page.locator("#Password");
        this.remember_me_checkbox = page.locator("#RememberMe");
        this.login_btn = page.locator(".button-1.login-button");
        this.logout_link = page.locator(".ico-logout");
        this.error_msg = page.locator(".validation-summary-errors span");

    }

    async get_login_page(){
        await this.Login_link.click();
        await expect(this.verify_login_page).toBeVisible();
    }

    async get_login(email, password){
        await this.email_input.fill(email);
        await this.password_input.fill(password);
        await this.login_btn.click();
    }

    check_error_msg(){
        return this.error_msg;
    }

    check_dashboard_page(){
        return this.logout_link;
    }
}