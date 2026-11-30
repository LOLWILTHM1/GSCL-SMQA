import assert from "node:assert";
import { Builder, Browser, By, until } from "selenium-webdriver";
async function main() {
 const driver = await new Builder()
 .forBrowser(Browser.CHROME)
 .build();
 try {
 await driver.get("https://www.saucedemo.com/");
 await driver.sleep(2000);
 const name = await driver.findElement(By.id("user-name"));
 await name.sendKeys("standard_user");
 await driver.sleep(2000);
 const password = await driver.findElement(By.id("password"));
 await password.sendKeys("secret_sauce");
 await driver.sleep(2000);
 const button = await driver.findElement(By.id("login-button"));
 await button.click();
 try{
 await driver.wait(until.urlIs("https://www.saucedemo.com/inventory.html"), 5000);
 console.log("Berhasil navigate ke inventory page");
 } catch {
 console.log("Tidak berhasil navigate ke inventory page");
 }
 await driver.sleep(3000);
 const products = await driver.findElements(By.className("inventory_item"));
 const selectedProducts = [
 "Sauce Labs Backpack",
 "Sauce Labs Bike Light",
 "Sauce Labs Bolt T-Shirt"
 ];
 let found = [];
 for (const product of products) {
 const name = await product.findElement(By.className("inventory_item_name"));
 const productName = await name.getText();
 if (selectedProducts.includes(productName)) {
 const cart = await product.findElement(By.css("button"));
 await cart.click();
 found.push(productName);
 console.log(`Barang berhasil ditambahkan: ${productName}`);
 }
 }
 assert.equal(found.length, selectedProducts.length, "Ada produk yang tidak
ditemukan");
 const cartButton = await driver.findElement(By.className("shopping_cart_link"));
 await cartButton.click();
 await driver.wait(until.urlIs("https://www.saucedemo.com/cart.html"), 5000);
 const cartProducts = await
driver.findElements(By.className("inventory_item_name"));
 const cartNames = [];
 for (const product of cartProducts) {
 cartNames.push(await product.getText());
 }
 assert.deepStrictEqual(cartNames.sort(), [...selectedProducts].sort(), "Products in cart do
not match");
 console.log("PASS: All selected products are in the cart");
 } finally {
 await driver.quit();
 }
}
main().catch(console.error);
