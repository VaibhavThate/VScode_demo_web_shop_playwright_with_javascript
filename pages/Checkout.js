import { th } from "@faker-js/faker";
import { expect } from "@playwright/test";

export class Checkout{
    constructor(page){
        this.page = page;

        this.biiling_address_dd = page.locator("#billing-address-select");
        this.first_name_address = page.locator("#BillingNewAddress_FirstName");
        this.last_name_address = page.locator("#BillingNewAddress_LastName");
        this.email_address = page.locator("#BillingNewAddress_Email");
        this.country_address_dd = page.locator("#BillingNewAddress_CountryId");
        this.city_address = page.locator("#BillingNewAddress_City");
        this.address_of_address = page.locator("#BillingNewAddress_Address1");
        this.zip_address = page.locator("#BillingNewAddress_ZipPostalCode");
        this.phone_number_address = page.locator("#BillingNewAddress_PhoneNumber");
        this.continue_billing = page.locator("input[onclick='Billing.save()']");
        this.shipping_address_select_dd = page.locator("#shipping-address-select");
        this.shipping_address_continue = page.locator("input[onclick='Shipping.save()']");
        this.shipping_method = page.locator("#shippingoption_0");
        this.shipping_method_continue = page.locator("input[onclick='ShippingMethod.save()']");
        this.payment_method_option = page.locator("#paymentmethod_0");
        this.payment_method_continue = page.locator("input[onclick='PaymentMethod.save()']");
        this.payment_information = page.locator("tbody tr td p");
        this.payment_information_continue = page.locator("input[onclick='PaymentInfo.save()']");
        this.product_name_checkout = page.locator("tbody tr .product a");
        this.confirm_order_continue = page.locator("input[onclick='ConfirmOrder.save()']");
        this.order_success_msg = page.locator("//strong[normalize-space()='Your order has been successfully processed!']");
        this.order_information = page.locator(".details li");
        this.checkout_item = page.locator("//a[@class='product-name']")
        
    }

    async get_checkout(){
        await this.biiling_address_dd.click();
        await this.biiling_address_dd.selectOption("New Address");
        await this.first_name_address.fill("bhagat");
        await this.last_name_address.fill("guru");
        await this.email_address.fill("abc@gmail.com");
        await this.country_address_dd.click();
        await this.country_address_dd.selectOption("Iceland");
        await this.city_address.fill("pune");
        await this.address_of_address.fill("at patange raod omerga");
        await this.zip_address.fill("415263");
        await this.phone_number_address.fill("7894561237");
        await this.continue_billing.click();
        await this.shipping_address_select_dd.click();
        await this.shipping_address_select_dd.selectOption("bhagat guru, at patange raod omerga, pune 415263, Iceland");
        await this.shipping_address_continue.click();
        await expect(this.shipping_method).toBeChecked();
        await this.shipping_method_continue.click();
        await expect(this.payment_method_option).toBeChecked();
        await this.payment_method_continue.click();
        await expect(this.payment_information).toContainText("You will pay by COD");
        await this.payment_information_continue.click();
        
    }

    verify_checkout_products(){
        return this.checkout_item.innerText();
        
    }

    async final_checkout_continue(){
        await this.confirm_order_continue.click();
    }

    async order_success_page(){
        const msg = await this.order_success_msg.innerText();
        console.log("order success message is:",msg);
        await expect(msg).toBe("Your order has been successfully processed!");
        const order_details = await this.order_information.first().innerText();
        console.log("order details is: ", order_details);
        await expect(this.order_information.first()).toContainText("Order number:");

    }
}