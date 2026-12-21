// import {test} from '@playwright/test';
import { test } from '../fixtures/pageFixture';
import '../hooks/hooks.js';
import {LoginPage} from '../pages/loginpage';

import {config} from '../config/envConfig.js';

import userData from '../test_data/data.json';

test('Validate valid Login Functions', async({page, loginPage, inventoryPage})=>{
//     const loginPage = new LoginPage(page);
//    await page.goto('https://www.saucedemo.com/');
    await loginPage.login (
        // userData.validUser.username,
        // userData.validUser.password
        config.username,
        config.password
     );
// const inventory = new Inventory(page);
await inventoryPage.menus();
await inventoryPage.catalogs();
await inventoryPage.sliders();
await inventoryPage.back();
await inventoryPage.menus();
await inventoryPage.logouts();

});

// test('Validate invalid Login Function', async({page})=>{
//     const loginPage = new LoginPage(page);
//     await page.goto('https://www.saucedemo.com/');
//     await loginPage.login(
//         userData.invalidUser.username,
//         userData.invalidUser.password
//     );
// });

