import {test,expect} from '@playwright/test';
import { Cart } from '../pages/Cart.js';

test('cart page', async ({browser}) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    
    const cart_page = new Cart(page);

    await page.goto("/");

    await cart_page.get_cart_page();
    await expect(cart_page.check_empty_cart()).toContainText("Your Shopping Cart is empty!");
    await cart_page.get_homepage();
    await cart_page.add_product_to_cart();
    await expect(cart_page.check_added_msg()).toContainText("The product has been added to your");
    await cart_page.get_cart_page();
    await cart_page.check_added_product();
    console.log("the added product in cart is verified successful.");
    await cart_page.check_cart_qty();
})