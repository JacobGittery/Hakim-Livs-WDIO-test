class CartPage {
    open() {
        return browser.url('/cart.html');
    }
    // Fetch elements on Cart Page
    get productCardsInCart() {
        return $$('div.cart-table-container td');
    }
    get continueBtn() {
        return $('button.fortsätt');
    }   
    // Actions on Cart Page
    async findProduct(productName) {
        await browser.waitUntil(async () => {
            const products = await this.productCardsInCart;
            return products.length > 0;
        });
        const products = await this.productCardsInCart;
        for (const product of products) {
            const productText = await product.getText();
                if (productText.includes(productName)) {
                    return product;
            }
        }
    }
    async addProducts(productName) {
        const product = await this.findProduct(productName);
        const addButton = await product.$('button*=+1');
        await addButton.click();
    }
    async removeProducts(productName) {
        const product = await this.findProduct(productName);
        const removeButton = await product.$('button*=-1');
        await removeButton.click();
    }
    async removeAllProducts(productName) {
        const product = await this.findProduct(productName);
        const removeAllButton = await product.$('button*=Ta bort alla');
        await removeAllButton.waitForClickable({ timeout: 5000 });
        await removeAllButton.click();
    }
    async changeProductInCart(addOrRemoveFn, productName, amount) {
        for (let i = 0; i < amount; i++) {
            await addOrRemoveFn.call(this, productName);
        }
    }
    async fetchExistingProductQuantity(productName) {
        const product = await this.findProduct(productName);
        const quantityElement = await product.$('span.quantity');
        return quantityElement.getText();
    }   
    async navigateToCheckout() {
        await this.continueBtn.click();
    }
}

export default new CartPage();