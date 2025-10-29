class HomePage {
    open() {
        return browser.url('/');
    }
    // Fetch elements on Home Page
    get btnLogin() {
        return $('#login-li');
    }
    get userDropdownMenuTitle() {
        return $('.dropdown-trigger');
    }
    get productCard() {
        return $$('div.product-card');
    }
    get linkToCart() {
        return $('a.cart-link');
    }
    get productInBasket() {
        return $('span.cart-count');
    }
    // Actions on HomePage
    async navigateToLoginPage() {
        await this.btnLogin.click();
    }   
    async addProducts(productName) {
        // Wait for at least one product to load, to prevent test from dismissing pre-maturely
        await browser.waitUntil(async () => {
            const waitForProductsToLoad = await this.productCard;
            return waitForProductsToLoad.length > 0;
        });
        // Loop product cards until correct one is found
        const products = await this.productCard;
        for (const product of products) {
            const titleElement = await product.$('h3');
            const titleText = await titleElement.getText();

            if (titleText.trim() === productName) {
                const addBtn = await product.$('button.add-to-cart-btn');
                await addBtn.waitForClickable({ timeout: 5000 });
                await addBtn.click();
                return;
            }
        }
    }
    async removeProducts(productName) {
        // Wait for at least one product to load, to prevent test from dismissing pre-maturely
        await browser.waitUntil(async () => {
            const waitForProductsToLoad = await this.productCard;
            return waitForProductsToLoad.length > 0;
        });
        // Loop product cards until correct one is found
        const products = await this.productCard;
        for (const product of products) {
            const titleElement = await product.$('h3');
            const titleText = await titleElement.getText();

            if (titleText.trim() === productName) {
                const addBtn = await product.$('button.remove-from-cart-btn');
                await addBtn.waitForClickable({ timeout: 5000 });
                await addBtn.click();
                return;
            }
        }
    }
    async changeProductInBasket(addOrRemoveFn, productName, amount) {
        for (let i = 0; i < amount; i++) {
            await addOrRemoveFn.call(this, productName);
        }
    }   
    async getProductInBasketCount() {
        // Get number from product basket and convert to an int
        const product = await this.productInBasket;
        const productCountText = await product.getText();
        return parseInt(productCountText, 10);     
    }
    async navigateToCart() {
        await this.linkToCart.click();
    }
}
export default new HomePage();

