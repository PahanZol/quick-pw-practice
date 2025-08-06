import {test, expect} from '@playwright/test'
import { loginPage } from './pom/loginPage.ts';
import * as dotenv from "dotenv";
dotenv.config()

test('practice test', async({page})=>{
    const onLoginPage = new loginPage(page)
    const { LOGIN, PASS } = process.env;
    await onLoginPage.login(LOGIN!,PASS!)
})