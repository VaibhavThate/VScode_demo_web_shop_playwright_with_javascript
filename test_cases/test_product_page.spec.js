import {test,expect} from '@playwright/test';
import { Cart } from '../pages/Cart.js';
import { Product } from '../pages/Product.js';
import { Login } from '../pages/Login.js';
import { email, password } from '../utility/login_data.js';

test('test product page', async ({browser}) =>{
    const context = await browser.newContext();
    const page = await context.newPage();
    
    const cart_page = new Cart(page);
    const product_page = new Product(page);
    const login_page = new Login(page)

    await page.goto("/");

    await login_page.get_login_page();
    await login_page.get_login(email, password);

    await cart_page.get_homepage();
    await cart_page.add_product_to_cart();

    await expect(cart_page.check_added_msg()).toContainText("The product has been added to your");
    //await page.waitForTimeout(3000);
    
    await cart_page.get_cart_page();
    await cart_page.check_continue_shopping();
    await product_page.check_sort_options();
    await product_page.check_product_page();
    await cart_page.get_cart_page();
    await cart_page.check_cart_qty();
    await cart_page.check_cart_products();
    await cart_page.check_estimated_shiping();
    await cart_page.check_total_values();
})