import { th } from "@faker-js/faker";
import { expect } from "@playwright/test";

export class Cart{
    constructor(page){
        this.page = page;

        this.shopping_cart_link = page.locator("#topcartlink");
        this.empty_cart = page.locator(".order-summary-content");
        this.homepage_link = page.locator("img[alt='Tricentis Demo Web Shop']");
        this.homepage_products = page.locator(".item-box .details .product-title a");
        this.add_to_cart_btn = page.locator(".buttons input[value='Add to cart']");
        this.added_msg = page.locator("#bar-notification .content");
        this.cart_qty = page.locator(".cart-qty");
        this.products_name = page.locator("tbody tr .product a");
        this.continue_shopping = page.locator("input[value='Continue shopping']");
        this.estimate_shiping = page.getByText("Estimate shipping");
        this.contry_dd = page.locator("#CountryId");
        this.state_dd = page.locator("#StateProvinceId");
        this.zip_code = page.locator("#ZipPostalCode");
        this.estimate_shiping_btn = page.locator("input[value='Estimate shipping']");
        this.total_values = page.locator("td .product-subtotal");
        this.total_checkout_amount = page.locator(".product-price.order-total strong");
        this.terms_condition_checkbox = page.locator("#termsofservice");
        this.checkout_btn = page.locator("#checkout");
        this.verify_cart_product = page.locator("//a[@class='product-name']");


    }

    async get_cart_page(){
        await this.shopping_cart_link.click();
    }

    check_empty_cart(){
        return this.empty_cart;
    }

    async get_homepage(){
        await this.homepage_link.click();
    }

    async add_product_to_cart(){
        const count = await this.homepage_products.count();
        this.product_name = await this.homepage_products.nth(1).innerText();
        console.log("product added from dashboard is: ",this.product_name);

        await this.add_to_cart_btn.nth(1).click();
        return this.product_name;

    }

    check_added_msg(){
        return this.added_msg;
    }

    async check_added_product(){
        const product_verify = await this.products_name.first().innerText();
        console.log("cart added product name: ",product_verify);
        expect(product_verify).toBe(this.product_name);
    }

    async check_cart_qty(){
        const added_qty = await this.cart_qty.innerText();
        console.log("cart added qty is: ",added_qty);
        //await expect(added_qty).toBe('(1)');
    }

    async check_cart_products(){
        // const count_check = await this.products_name.count();
        // console.log("count is: ", count_check);
        // return count_check;

        const product_names = await this.products_name.allInnerTexts();
        console.log("here the all product name from cart",product_names);
        return product_names;
    }

    async check_continue_shopping(){
        await this.continue_shopping.click();
    }

    async check_estimated_shiping(){
        //await expect(this.estimate_shiping).toBeVisible();
        await this.contry_dd.selectOption("Iceland");
        await this.state_dd.selectOption("Other (Non US)");
        await this.zip_code.fill("415566");
        await this.estimate_shiping_btn.click();
    }

    async term_condition_cart(){
        await this.terms_condition_checkbox.click();
        await this.checkout_btn.click();
    }

    async check_total_values(){
        let sum = 0;
        const count = await this.total_values.count();
        console.log(count);
        for (let i=0; i<count; i++){
            const f_amount = parseFloat(await this.total_values.nth(i).innerText());
            sum += f_amount;
        }
        console.log("total amount is: ", sum);
        const checkout_total = parseFloat(await this.total_checkout_amount.innerText());

        expect(checkout_total).toBe(sum);
        await this.terms_condition_checkbox.check();
        await this.checkout_btn.click();
    }

    cart_item(){
        return this.verify_cart_product.innerText();
    }
}