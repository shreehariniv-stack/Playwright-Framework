import {test as base} from '@playwright/test';
import {LoginPage} from '../pages/loginpage';
import {Inventory} from '../pages/inventory';

export const test = base.extend({
    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },
    inventoryPage: async ({ page }, use) => {
        await use(new Inventory(page));
    }   
});