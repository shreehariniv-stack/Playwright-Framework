

import dotenv from 'dotenv';

const environment = process.env.ENVIRONMENT || 'qa';

// ENV = staging
dotenv.config({ path: `.env.${environment}` });

export const config = {
    baseUrl: process.env.BASE_URL,
    username: process.env.USERNAME1,
    password: process.env.PASSWORD
}

// import {config} from  '../config/envConfig.js';
// config.baseUrl
//$env : ENV = dev npx playwright test 