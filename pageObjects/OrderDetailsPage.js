export class OrderDetailsPage {
  constructor(page) {
    this.page = page;   
    this.item = page.locator('div.title');
  }

}
