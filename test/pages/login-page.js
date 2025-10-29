class LoginPage {
    open() {
        return browser.url('/login.html');
    }
    // Fetch elements on Signup Page
    get btnLogin() {
        return $('#loginBtn');
    }
    get btnCreateAccount() {
        return $('#createAccountBtn');
    }
    get formUserEmail() {
        return $('#username');
    }
    get formPassword() {
        return $('#password');
    }
    get loginErrorMessage() {
        return $('.error-message.showElement');
    }
    // Actions on Signup Page
    async navigateToCreateAccount() {
        await this.btnCreateAccount.click();
    }
    async fillLoginFormAndSubmit(userEmail, password) {
        await this.formUserEmail.setValue(userEmail);
        await this.formPassword.setValue(password);
        await this.btnLogin.click();
    }
}

export default new LoginPage();