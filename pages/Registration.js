import { expect } from '@playwright/test';
import { createUser } from '../utility/register_data.js';

export class Register{
    constructor(page){
        this.page = page;

        this.register_link = page.locator("a[href='/register']");
        this.register_title = page.locator(".page-title");
        this.male_gender = page.locator("#gender-male");
        this.female_gender = page.locator("#gender-female");
        this.first_name = page.locator("#FirstName");
        this.last_name = page.locator("#LastName");
        this.email_id = page.locator("#Email");
        this.password = page.locator("#Password");
        this.confirm_password = page.locator("#ConfirmPassword");
        this.register_btn = page.locator("#register-button");


    }


    async check_regi_link(){
        await this.register_link.click();
    }

    check_regi_page(){
        return this.register_title;
    }

    async get_regi_details(){
        const user = createUser();
        await this.male_gender.click();
        await this.first_name.fill(user.firstName);
        await this.last_name.fill(user.lastName);
        await this.email_id.fill(user.email);
        await this.password.fill(user.password);
        await this.confirm_password.fill(user.password);
        await this.register_btn.click();
    }
}