import { expect, request } from "@playwright/test";
import { POManager } from "../../pageObjects/POManager.js";
import { test } from "../../Helpers/fixtures.js";
import { ApiUtils } from "../../Helpers/ApiUtils.js";

/******************************  Variables  ************************************************/

const loginPayload = {
  userEmail: "rifapiv906@netoiu.com",
  userPassword: "Rahul@123",
};
let token,
  userId,
  product,
  apiContext,
  cartPage,
  apiUtils;
let itemName = "ZARA COAT 3";

/******************************  Setup/TearDown  ************************************************/

test.describe.configure({mode:'serial' }); // Run tests in this file in serial mode, as we are using same cart item for all tests

test.beforeAll(async () => {
  apiContext = await request.newContext();
  apiUtils = new ApiUtils(apiContext, loginPayload);
  ({ token, userId } = await apiUtils.getLoginResponseJson());
  product = await apiUtils.getSpecificProductDetail(token, itemName);
});

test.beforeEach(async ({ page }) => {
  // API - Add to cart
  const message = await apiUtils.addToCart(userId, product, token);
  expect(message).toBe("Product Added To Cart");
  // injecting the login token
  await page.addInitScript(
    (value) => window.localStorage.setItem("token", value),
    token,
  );
  //Get Page objects
  const poManager = new POManager(page, expect);
  cartPage = poManager.getCartPage();
});

test.afterEach(async ({}, testInfo) => {
  if (testInfo.tags.includes("@noCleanup")) return; // skip for tagged tests
  const productId = product._id;
  const message = await apiUtils.removeFromCart(userId, productId, token);
  expect(message).toBe("Product Removed from cart");
});

test.afterAll(async () => {
  await apiContext.dispose();
});

/******************************  Tests  ************************************************/

test("@API Cart page - Click on Buy Now button for a specific cart item", async ({page,}) => {
  //Navigate to cart page
  await cartPage.navigateToCartPage();
  //Click on Buy Now button for a specific cart item
  await cartPage.clickBuyNowForCartItem(itemName);
  // Verify navigation to the order page
  await expect(page).toHaveURL(/\/dashboard\/order/);
});

test("@API Cart page - Click Continue Shopping link", async ({ page }) => {
  // Navigate to cart page
  await cartPage.navigateToCartPage();
  // Click on Continue Shopping link
  await cartPage.clickContinueShopping();
  // Verify navigation back to the dashboard
  await expect(page).toHaveURL("#/dashboard/dash");
});

test("@API Cart page - Delete item from cart",  { tag: "@noCleanup" },  async ({ page }) => {
    //Navigate to cart page
    await cartPage.navigateToCartPage();
    //Delete item from cart
    await cartPage.deleteCartItemByName(itemName);
    // Verify the item is no longer in the cart
    await expect(cartPage.getCartItemByName(itemName)).toHaveCount(0);
  },
);
