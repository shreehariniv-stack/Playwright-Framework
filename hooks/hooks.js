import {test} from '@playwright/test';
import {logger} from '../utils/waitUtil.js';
import {config} from  '../config/envConfig.js'
//beforeAll
//beforeEach
//afterAll
//afterEach

test.beforeAll(async({})=>{
    logger('Execution stated');
})

test.beforeEach(async({page})=>{
    console.log('Launching the url');
    //await page.goto('https://www.saucedemo.com/');
    await page.goto(config.baseUrl);
})

test.afterEach(async ({page},testInfo)=>{
    if(testInfo.status!=testInfo){
        await page.screenshot({
            path:`screenshots/${testInfo.title}.png`
        })
    }
})

test.afterAll(async()=>{
    console.log('test ended');

})