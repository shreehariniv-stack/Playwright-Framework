import { BaseClass } from "./basePage.js";
export class Inventory extends BaseClass{
    constructor(page){
        super(page);
        this.page = page;
        this.menu=page.locator('#react-burger-menu-btn');
        this.Catalog = page.locator('#dynamic_catalog_sidebar_link');
        this.Slider = page.locator('#dynamic_catalog_slider_link');
        this.title = page.locator('.title');
        this.logout = page.locator('#logout_sidebar_link');
        
    }


async menus() {
    // await this.menu.click();
    await this.clickelement(this.menu);
}
async catalogs() {
    await this.clickelement(this.Catalog);
}
async sliders () {
    await this.clickelement(this.Slider);
    // let titleText = await this.title.textContent();
    let titleText = await this.getText(this.title);
    console.log(titleText);
}
async back() {
    this.page.goBack();
}
   async logouts() {
    await this.clickelement(this.logout);

}

}