import { expect } from "@playwright/test";

export class Product{
    constructor(page){
        this.page = page;

        this.sort_options = page.locator("#products-orderby");
        this.item_box = page.locator(".item-box");
        this.product_name = page.locator(".product-name h1");
        this.qty_input = page.locator(".qty-input");
        this.add_to_cart_btn = page.locator("#add-to-cart-button-43");

    }
    
    async check_sort_options(){
        await this.sort_options.click();
        await this.sort_options.selectOption({label:"Price: Low to High"});
        await this.item_box.nth(2).click();
    }

    async check_product_page(){
        const p_name = await this.product_name.innerText();
        console.log("the product name from the product page is: ", p_name);
        await this.qty_input.fill("3");
        await this.add_to_cart_btn.click();
    }

    
}