import HomePage from '../pages/home-page'
// import LoginPage from '../pages/login-page'
// import SignupPage from '../pages/signup-page'
import CartPage from '../pages/cart-page'
import CheckoutPage from '../pages/checkout-page'


// *GIVEN* I am a potential customer
// *WHEN* I add my products
// *THEN* I should be able to see my products in my basket

describe('Verify Adding Products to Basket', () => {
    before(async () => {
        await browser.reloadSession();
    });
    it('Add products and check amount in basket', async () => {
        /// ARRANGE
        const productOne = "Grönsakssoppa";
        const productTwo = "Finkrossade tomater";
        const productThree = "Dino Matta";
        /// ACT
        await HomePage.open();
        // add and remove products on Home Page
        await HomePage.changeProductInBasket(HomePage.addProducts, productOne, 5);
        await HomePage.changeProductInBasket(HomePage.addProducts, productTwo, 8);
        await HomePage.changeProductInBasket(HomePage.removeProducts, productOne, 2);
        await HomePage.changeProductInBasket(HomePage.addProducts, productThree, 4);
        /// ASSERT
        const productAmountInBasket = await HomePage.getProductInBasketCount();
        // Expect total of 11 product in basket
        expect(productAmountInBasket).toEqual(15);
        // Assert correct email is displayed in User Dropdown Menu
    });
    it('Continue to Cart and modify products and assert amount', async () => {
        /// ARRANGE
        const productOne = "Grönsakssoppa";
        const productTwo = "Finkrossade tomater";
        const productThree = "Dino Matta";
        /// ACT
        await HomePage.navigateToCart();
        // add and remove products on Cart Page
        await CartPage.changeProductInCart(CartPage.addProducts, productTwo, 2);
        await CartPage.changeProductInCart(CartPage.removeProducts, productThree, 2);
        await CartPage.removeAllProducts(productOne);
        /// ASSERT
        const productTwoQuantity = await CartPage.fetchExistingProductQuantity(productTwo);
        const productThreeQuantity = await CartPage.fetchExistingProductQuantity(productThree);

        // Assert product quantity has changed
        expect(productTwoQuantity).toBe('x10');
        expect(productThreeQuantity).toBe('x2');

        //Attempt to look for removed product
        const removedProduct = await CartPage.findProduct(productOne)
        //Should not return anything
        expect(removedProduct).toBeFalsy()
    });
});


// *GIVEN* I am a potential customer
// *WHEN* I add my products and go to checkout
// *THEN* I can fill out my details and complete my transactions

describe('Verify transaction', () => {
    beforeEach(async () => {
        await browser.reloadSession();
    });
    it('Complete transaction from start to finish', async () => {
        /// ARRANGE
        //user details
        const phoneNumber = "0715549564";
        const email = "kalle.testarsson@example.com"
        const firstName = "Kalle";
        const lastName = "Testarsson";
        const streetAdress = "Testargatan 45B";
        const city = "Testersberg";
        const postalCode = "12512"
        //products
        const productOne = "Havregryn";
        const productTwo = "Fryspåsar";
        /// ACT
        await HomePage.open();
        await HomePage.changeProductInBasket(HomePage.addProducts, productOne, 1);
        await HomePage.changeProductInBasket(HomePage.addProducts, productTwo, 2);
        await HomePage.navigateToCart();
        await CartPage.navigateToCheckout();
        await CheckoutPage.fillOrderFormAndSubmit(phoneNumber, email, firstName, lastName, streetAdress, city, postalCode);
        /// ASSERT
        const emailOnOrder = await CheckoutPage.confirmSuccessfulOrder()
        expect(emailOnOrder).toBe(email)
    });    
    it('Verify user is not able to order with incorrect email', async () => {
        /// ARRANGE
        //user details
        const phoneNumber = "0715549564";
        const email = "kalle@mail,se" //Incorrect format on email
        const firstName = "Kalle";
        const lastName = "Testarsson";
        const streetAdress = "Testargatan 45B";
        const city = "Testersberg";
        const postalCode = "12512"
        //products
        const productOne = "Stålkastrull 5l";
        const productTwo = "Tortillabröd 10-pack";
        /// ACT
        await HomePage.open();
        await HomePage.changeProductInBasket(HomePage.addProducts, productOne, 2);
        await HomePage.changeProductInBasket(HomePage.addProducts, productTwo, 1);
        await HomePage.navigateToCart();
        await CartPage.navigateToCheckout();
        await CheckoutPage.fillOrderFormAndSubmit(phoneNumber, email, firstName, lastName, streetAdress, city, postalCode);
        /// ASSERT
        const incorrectFormatMsg = await CheckoutPage.displayOrderError()
        expect(incorrectFormatMsg).toBe('Kunde inte skicka beställningen. Försök igen.')
    });
});