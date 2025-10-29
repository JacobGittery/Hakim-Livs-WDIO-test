import HomePage from '../pages/home-page'
import LoginPage from '../pages/login-page'
import SignupPage from '../pages/signup-page'
import { faker } from '@faker-js/faker';

// REQUIREMENT - Create account

// *GIVEN* I am a new potential customer
// *WHEN* I create an account
// *THEN* a notification that my account has been successfully created

describe('Verify account creation', () => {
    // Ensures each test runs in isolation
    beforeEach(async () => {
        await browser.reloadSession();
    });
    it('Create account and verify registration', async () => {
        /// ARRANGE
        const firstName = "Nisse";
        const lastName = "Pellesson";
        const email = faker.internet.email();
        const password = "Pass12345";
        /// ACT
        await HomePage.open();
        await HomePage.navigateToLoginPage();
        await LoginPage.navigateToCreateAccount();
        const registerAccountMsg = await SignupPage.registerAndGetSignupMsg(firstName, lastName, email, password);
        /// ASSERT
        expect(registerAccountMsg).toEqual('Konto skapat! Du kan nu logga in.');
    });
    it('Attempt creating account that already exists', async () => {
        /// ARRANGE
        const firstName = "Nisse";
        const lastName = "Pellesson";
        const email = "wolfofwallstreet@example.com";
        const password = "Pass12345";
        /// ACT
        await HomePage.open();
        await HomePage.navigateToLoginPage();
        await LoginPage.navigateToCreateAccount();
        const registerAccountMsg = await SignupPage.registerAndGetSignupMsg(firstName, lastName, email, password);
        /// ASSERT
        expect(registerAccountMsg).toEqual('Fel vid registrering: E-postadressen är redan registrerad.');
    });
});

// REQUIREMENT - Login existing user

// *GIVEN* I have an existing user account
// *WHEN* I log in with my account
// *THEN* I get navigated to homepage with my account email adress displayed so I can see who is logged in.

describe('Verify User Login', () => {
    // Ensures each test runs in isolation
    beforeEach(async () => {
        await browser.reloadSession();
    });
    it('Login with existing user', async () => {
        /// ARRANGE
        const firstName = "Sara";
        const email = "serasolsara@fika.nu";
        const password = "Fikapafredag123!";
        /// ACT
        await HomePage.open();
        await HomePage.navigateToLoginPage();
        await LoginPage.fillLoginFormAndSubmit(email, password);

        /// ASSERT
        // Assert correct email is displayed in User Dropdown Menu
        const usernameText = await HomePage.userDropdownMenuTitle.getText();
        expect(usernameText).toEqual(firstName);
    });

    it('Attempt login with incorrect credentials', async () => {
        /// ARRANGE
        const email = "jacobdeeppocket@example.com";
        const password = "WrongPassword";
        /// ACT
        await HomePage.open();
        await HomePage.navigateToLoginPage();
        await LoginPage.fillLoginFormAndSubmit(email, password);

        /// ASSERT
        // Assert user is informed that login is rejected due to incorrect password
        const loginErrorMsg = await LoginPage.loginErrorMessage;
        await expect(loginErrorMsg).toBeDisplayed();
    });
});

