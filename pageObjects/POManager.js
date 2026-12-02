import { LoginPage } from "./LoginPage";
import { DashboardPage } from "./DashboardPage";
import { CartPage } from "./CartPage";
import { CheckoutPage } from "./CheckoutPage";
import { ThankYouPage } from "./ThankYouPage";
import { OrderHistoryPage } from "./OrderHistoryPage";
import { OrderDetailsPage } from "./OrderDetailsPage";

export class POManager {
  constructor(page) {
    this.page = page;
    this.loginPage = new LoginPage(this.page);
    this.dashboardPage = new DashboardPage(this.page);
    this.cartPage = new CartPage(this.page);
    this.checkoutPage = new CheckoutPage(this.page);
    this.thankYouPage = new ThankYouPage(this.page);
    this.orderHistoryPage = new OrderHistoryPage(this.page);
    this.orderDetailsPage = new OrderDetailsPage(this.page);
  }

  getLoginPage() {
    return this.loginPage;
  }

  getDashboardPage() {
    return this.dashboardPage;
  }
  getCartPage() {
    return this.cartPage;
  }
  getCheckoutPage() {
    return this.checkoutPage;
  }

  getThankYouPage() {
    return this.thankYouPage;
  }
  getOrderHistoryPage() {
    return this.orderHistoryPage;
  }
  getOrderDetailsPage() {
    return this.orderDetailsPage;
  }
}
