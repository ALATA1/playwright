class LoginPage {
  constructor(page) {
    this.page = page;
    // Respecter le pattern Arrange / Act / Assert : 
    this.usernameField = page.getByRole('textbox', { name: 'Username' });
    this.passwordField = page.getByRole('textbox', { name: 'Password' });
    this.loginButton = page.getByRole('button', { name: 'Se connecter' });
  }
  
  // Arrange : 
  async gotoLogin(url) {
    await this.page.goto(`${url}/login`);
  }

  // Act : 
  async login(username, password) {
    await this.usernameField.fill(username);
    await this.passwordField.fill(password);
    await this.loginButton.click();
  }
}

module.exports = { LoginPage };