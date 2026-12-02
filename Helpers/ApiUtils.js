import { expect } from '@playwright/test';

export class ApiUtils{

    constructor(apiContext,loginPayload){  
        this.apiContext = apiContext;
        this.loginPayload = loginPayload;
    };

    async getLoginResponseJson(){
        // Login using API    
        const loginResponse = await this.apiContext.post(
                                                        "https://rahulshettyacademy.com/api/ecom/auth/login",
                                                        {
                                                            data: this.loginPayload,
                                                        },
                                                    );
        await expect(loginResponse.ok()).toBeTruthy();      
        await expect(loginResponse.status()).toBe(200);                                       
        const loginResponseJson = await loginResponse.json();
        return loginResponseJson;

    }

    async getSpecificProductDetail(token,itemName){
            // Get a product detail
            const products = await this.apiContext.post('/api/ecom/product/get-all-products', {
                headers: { Authorization: token},
                data: { productName: itemName },
            });
            const productsResponseJson = await products.json();
            const product = productsResponseJson.data[0];
            return product;
    }

   async addToCart(userId,product,token){

        // 1. Build the payload and call add-to-cart
            const addToCartPayload = {
                                        _id: userId,
                                        product: product,
                                    };

        // 2. Add To cart using API
        const addToCartResponse = await this.apiContext.post(
                                                            'https://rahulshettyacademy.com/api/ecom/user/add-to-cart',
                                                            {
                                                                data:addToCartPayload,
                                                                headers:{
                                                                            'Authorization' : token ,
                                                                            'Content-Type' : 'application/json',

                                                                        }
                                                            }
                                                        );
        await expect(addToCartResponse.ok()).toBeTruthy();      
        await expect(addToCartResponse.status()).toBe(200);                                                          
        const addToCartResponseJson = await addToCartResponse.json();
        console.log("addToCartResponseJson - ",addToCartResponseJson);
        const message = addToCartResponseJson.message;
        return message;
    }

    async removeFromCart(userId,productId,token){       
        
         // remove from cart using API
        const removeFromCartResponse = await this.apiContext.delete(
                                                            `https://rahulshettyacademy.com/api/ecom/user/remove-from-cart/${userId}/${productId}`,
                                                            {
                                                             
                                                                headers:{
                                                                            'Authorization' : token ,
                                                                            'Content-Type' : 'application/json',

                                                                        }
                                                            }
                                                        );
        await expect(removeFromCartResponse.ok()).toBeTruthy();      
        await expect(removeFromCartResponse.status()).toBe(200);                                                          
        const removeFromCartResponseJson = await removeFromCartResponse.json();
        console.log("removeFromCartResponseJson - ",removeFromCartResponseJson);
        const message = removeFromCartResponseJson.message;       
        return message;
    }
}