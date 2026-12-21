import { BaseClass } from "./basePage.js";

export class LoginPage extends BaseClass {

constructor(page) {
        super(page);
        this.page = page;
        this.userName = page.getByPlaceholder("Username");
        this.password=page.getByPlaceholder("Password");
        this.loginBtn=page.locator('#login-button');
        //this.loginBtn=page.getByRole('button',);

    }

    async login(username, password) {
        // await this.userName.fill(username);
        await this.fillElement(this.userName, username);
        await this.fillElement(this.password, password);
        await this.clickelement(this.loginBtn);
    }

}