// import { test, expect } from '@playwright/test';

// test.describe('Authentification Conserto Skills App', () => {

//   const USERNAME = 'ibrahima.alata@conserto.pro';
//   const PASSWORD = 'admin';
//   const baseURL = 'http://127.0.0.1:8000';

//   test('Connexion utilisateur valide', async ({ page }) => {

//     await test.step('Accéder à la page de connexion', async () => {

//       await page.goto(`${baseURL}/login`);

//     });

//     const usernameField =
//       page.getByRole('textbox', { name: 'Username' });

//     const passwordField =
//       page.getByRole('textbox', { name: 'Password' });

//     const loginButton =
//       page.getByRole('button', { name: 'Se connecter' });

//     await test.step('Saisir les identifiants', async () => {

//       await usernameField.fill(USERNAME);
//       await passwordField.fill(PASSWORD);

//     });

//     await test.step('Cliquer sur Se connecter', async () => {

//       await loginButton.click();

//     });

//     await test.step('Vérifier la connexion', async () => {

//       await expect(page).not.toHaveURL(/login/);

//     });

//   });

// });



import { test, expect } from '@playwright/test';
// Respecter le pattern Arrange / Act / Assert : 
const { LoginPage } = require('../pages/LoginPage');
const { USERS } = require('../data/users');
const { ENV } = require('../config/environment');

test.describe('Authentification Conserto Skills App', () => {

  test('Connexion utilisateur valide', async ({ page }) => {

    const loginPage = new LoginPage(page);
    // Pattern Arrange : 
    await test.step('Accéder à la page de connexion', async () => {
      await loginPage.gotoLogin(ENV.baseURL);
    });
    // Pattern Act : 
    await test.step('Saisir les identifiants et se connecter', async () => {
      await loginPage.login(
        USERS.admin.username,
        USERS.admin.password
      );
    });

    // Pattern Assert : 
    await test.step('Vérifier la connexion', async () => {
      await expect(page).not.toHaveURL(/login/);
    });

  });

});