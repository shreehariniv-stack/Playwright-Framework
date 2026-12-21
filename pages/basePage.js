export class BaseClass{
    constructor(page){
        this.page=page;
}
async clickelement(locator){
    await locator.click();
}   
async fillElement(locator,value){
    await locator.fill(value);
}
async getText(locator){
    return await locator.textContent();
}

}