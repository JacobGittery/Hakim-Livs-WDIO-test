class CheckoutPage {
    open() {
        return browser.url('/checkout.html')
    }
    // Fetch elements on Checkout Page
    get mainContainer() {
        return $('.main-content');
    }
    get formPhoneNumber() {
        return $('#phoneNumber');
    }
    get formEmail() {
        return $('#email');
    }
    get formFirstName() {
        return $('#firstName');
    }
    get formLastName() {
        return $('#lastName');
    }
    get formStreetAdress() {
        return $('#streetAddress');
    }
    get formCity() {
        return $('#city');
    }
    get formPostalCode() {
        return $('#postcode');
    }
    get submitOrderBtn() {
        return $('#order-button');
    }
    get editCartBtn() {
        return $('a.btn-secondary[href="/cart.html"]');
    }
    get emailOnConfirmedOrder() {
        return $('span#userEmail');
    }
    get formErrorMsg() {
        return $('span.form-error');
    }
    // Actions on Checkout Page
    async fillOrderFormAndSubmit(phoneNumber, email, firstName, lastName, streetAdress, city, postalCode) {
        // Wait until the main checkoutcontainer to be loaded
        await this.mainContainer.waitForDisplayed({ timeout: 15000 });
        // Wait for the forms to be loaded and visible
        await browser.waitUntil(
            async () => {
                const isDisplayed = await this.formPhoneNumber.isDisplayed();
                const isEnabled = await this.formPhoneNumber.isEnabled();
                return isDisplayed && isEnabled;
            },
            {
                timeout: 10000,
                timeoutMsg: 'Expected phone number input to be enabled and displayed'
            }
        )
        await this.formPhoneNumber.setValue(phoneNumber);
        await this.formEmail.setValue(email);
        await this.formFirstName.setValue(firstName);
        await this.formLastName.setValue(lastName);
        await this.formStreetAdress.setValue(streetAdress);
        await this.formCity.setValue(city);
        await this.formPostalCode.setValue(postalCode);
        await this.submitOrderBtn.waitForClickable();
        await this.submitOrderBtn.click();
    }
    async confirmSuccessfulOrder() {
        await this.emailOnConfirmedOrder.waitForDisplayed({
            timeout: 7000,
            timeoutMsg: 'Expected error message element to appear on order.'
        });        
        // wait until browser shows any confirmation so it doesn't skip validation
        await browser.waitUntil(
            async () => (await this.emailOnConfirmedOrder.getText()).trim() !== '',
            {
                timeout: 5000,
                timeoutMsg: 'Expected user email to appear on the confirmation page'
            }
        )
        return await this.emailOnConfirmedOrder.getText();
    }
    async displayOrderError() {
        await this.formErrorMsg.waitForDisplayed({
            timeout: 7000,
            timeoutMsg: 'Expected error message element to appear on order.'
        });
        // wait until browser shows any confirmation so it doesn't skip validation
        await browser.waitUntil(
            async () => (await this.formErrorMsg.getText()).trim() !== '',
            {
                timeout: 5000,
                timeoutMsg: 'Expected error message on order due to incorrect field format.'
            }
        )
        return await this.formErrorMsg.getText();
    }
}
export default new CheckoutPage();

