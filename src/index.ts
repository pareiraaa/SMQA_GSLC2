import { Builder, Browser, By, until } from "selenium-webdriver";

async function main() {
    const driver = await new Builder()
        .forBrowser(Browser.CHROME) // Bisa diganti dengan Browser.EDGE, Browser.FIREFOX, dll.
        .build();

    try {
        await driver.get("https://sauce-demo.myshopify.com/");

        const catalogLink = await driver.wait(
            until.elementLocated(By.css('a[href="/collections/all"]')),
            10000
        );
        await catalogLink.click();

        await driver.wait(until.urlContains("/collections/all"), 10000);
        console.log("Catalog page opened:", await driver.getCurrentUrl());

        const firstProduct = await driver.wait(
            until.elementLocated(By.css("img.product")),
            10000
        );
        await driver.wait(until.elementIsVisible(firstProduct), 10000);
        await firstProduct.click();
        await driver.wait(until.urlContains("/products/"), 10000);
        console.log("Product page opened:", await driver.getCurrentUrl());

        const productTitle = await driver.wait(
            until.elementLocated(By.css('h1[itemprop="name"]')),
            10000
        );
        const productName = await productTitle.getText();
        console.log("Selected product:", productName);

        const addToCartButton = await driver.wait(
            until.elementLocated(By.id("add")),
            10000
        );
        await driver.wait(until.elementIsVisible(addToCartButton), 10000);
        await addToCartButton.click();
        console.log("Add to Cart clicked");

        const cartCount = await driver.wait(
            until.elementLocated(By.css("span.count")),
            10000
        );
        await driver.wait(until.elementTextIs(cartCount, "(1)"), 10000);
        console.log("Cart count:", await cartCount.getText());

        const checkoutLink = await driver.wait(
            until.elementLocated(By.css("a.checkout")),
            10000
        );
        await checkoutLink.click();
        await driver.wait(until.urlContains("/cart"), 10000);
        console.log("Cart page opened:", await driver.getCurrentUrl());

        await driver.sleep(3000);

    } finally {
        await driver.quit();
    }
}

main().catch(console.error);