// import {test} from '@playwright/test';

// import { LoginPage } from '../pages/loginpage';

// import userData from '../test_data/data.json';

// test('Validate valid Login Functions 1', async({page})=>{
//     const loginPage = new LoginPage(page);
//     // await page.goto('https://www.saucedemo.com/');
//     await loginPage.login(
//         userData.validUser.username,
//         userData.validUser.password
//     );

// });

// test('Validate invalid Login Function 2', async({page})=>{
//     const loginPage = new LoginPage(page);
//     await page.goto('https://www.saucedemo.com/');
//     await loginPage.login(
//         userData.invalidUser.username,
//         userData.invalidUser.password
//     );

// });