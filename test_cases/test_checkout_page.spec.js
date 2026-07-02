import {test, expect} from '@playwright/test';
import { Checkout } from '../pages/Checkout.js';
import { Cart } from '../pages/Cart.js';
import { Login } from '../pages/Login.js';
import { checkout_email, checkout_password } from '../utility/login_data.js';

test('test checkout', async({browser}) =>{
    const context = await browser.newContext();
    const page = await context.newPage();

    const checkout_page = new Checkout(page);
    const cart_page = new Cart(page);
    const login_page = new Login(page);

    await page.goto("/");

    await login_page.get_login_page();
    await login_page.get_login(checkout_email, checkout_password);
    await cart_page.get_homepage();
    await cart_page.add_product_to_cart();
    await cart_page.check_added_msg();
    await cart_page.get_cart_page();
    await cart_page.term_condition_cart();
    await checkout_page.get_checkout();

    const cart_prod = await cart_page.cart_item();
    console.log("cart product is: ", cart_prod);

    const checkout_prod = await checkout_page.verify_checkout_products();
    console.log("checkout product is: ", checkout_prod);

    await expect(cart_prod).toEqual(checkout_prod);

    await checkout_page.final_checkout_continue();
    await checkout_page.order_success_page();
    
})