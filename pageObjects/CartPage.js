export class CartPage {

constructor(page) {
    this.page = page;
    this.cartItems = page.locator('div.infoWrap');    
    this.ContinueShoppingLink = page.getByRole('button', { name: 'Continue Shopping' });
}

async navigateToCartPage(){
     await this.page.goto("#/dashboard/cart");   
}

getCartItemByName(itemName){
  return this.cartItems.filter({hasText :itemName });
}

async waitForFirstCartItem(){
  await this.cartItems.first().waitFor();
}

async clickCheckout(){
  await this.page.getByRole('button',{name:'Checkout'}).click();

}
//delete cart item by name
async deleteCartItemByName(itemName){
  const cartItem = this.getCartItemByName(itemName);
  await cartItem.locator('button.btn-danger').click();
}

// Click on Continue Shopping link
async clickContinueShopping(){
  await this.ContinueShoppingLink.click();
}

//Click on Buy Now button for a specific cart item
async clickBuyNowForCartItem(itemName){
  const cartItem = this.getCartItemByName(itemName);
  await cartItem.getByRole('button', { name: 'Buy Now' }).click();
}

}