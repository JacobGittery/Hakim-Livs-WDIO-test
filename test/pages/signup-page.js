class SignupPage {
    open() {
        return browser.url('/login.html');
    };
    // Fetch elements on Signup Page
    get formFirstName() {
        return $('#registerFirstName');
    };
    get formLastName() {
        return $('#registerLastName');
    };
    get formEmail() {
        return $('#registerEmail');
    };
    get formPassword() {
        return $('#registerPassword');
    };
    get formConfirmPassword() {
        return $('#confirmPassword');
    };
    get formConfirmPassword() {
        return $('#confirmPassword');
    };
    get btnRegister() {
        return $('#registerBtn');
    };
    get btnNavigateToLogin() {
        return $('#backToLogin');
    };
    // Actions on Signup Page
    async fillSignupFormAndSubmit(firstName, lastName, email, password) {
        await this.formFirstName.setValue(firstName);
        await this.formLastName.setValue(lastName);
        await this.formEmail.setValue(email);
        await this.formPassword.setValue(password);
        await this.formConfirmPassword.setValue(password);
        await this.btnRegister.click();
    };

    async registerAndGetSignupMsg(firstName, lastName, email, password) {
        let registerMsg = null;
        const browserName = browser.capabilities.browserName;
        // Firefox dismisses any alerts by default. Adding listener to fetch message instead
        if (browserName === 'firefox') {
            browser.on('dialog', async (dialog) => {
                console.log(`Alert message caught: ${dialog.message()}`);
                registerMsg = await dialog.message();
                await dialog.accept();
            });
            await this.fillSignupFormAndSubmit(firstName, lastName, email, password);
        }
        // Chromium browsers
        else {
            await this.fillSignupFormAndSubmit(firstName, lastName, email, password);
            registerMsg = await browser.getAlertText();
        };
        
        // Ensure the message has been recieved before returning
        await browser.waitUntil(
            () => registerMsg !== null,
            {
                timeout: 5000,
                timeoutMsg: 'Expected signup success alert to be present within 5 seconds'
            }
        );

        return registerMsg;
    };
};
export default new SignupPage();