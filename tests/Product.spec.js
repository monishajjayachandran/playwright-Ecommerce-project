import { test, expect } from '@playwright/test';

test('Verify products are displayed after login', async ({ page }) => {

    // Login
    await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');

    await page.getByRole('button', { name: 'Login' }).click();

   
    await expect(page).toHaveURL(/inventory.html/);

    await expect(page.locator('.inventory_item')).toHaveCount(6);

    // dynamic counting for products

    const products = page.locator('.inventory_item');

const productCount = await products.count();

console.log('Total products displayed:', productCount);

await expect(products.first()).toBeVisible();

});

test("Verify the displayed products haveName and Price",async({page})=>{

    await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');

    await page.getByRole('button', { name: 'Login' }).click();
     const products = page.locator('.inventory_item');

const productCount = await products.count();
for(let i=0; i<productCount;i++){


    let productName=products.nth(i).locator('.inventory_item_name ')
    let productPrice=products.nth(i).locator('.inventory_item_price')
    await expect(productName).toBeVisible();
    await expect(productPrice).toBeVisible();

   console.log("products ",
   await  productName.textContent(),
    await productPrice.textContent())
    
}
   
})

test('Verify all product prices are greater than zero', async ({ page }) => {

 await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');

    await page.getByRole('button', { name: 'Login' }).click();
     const products = page.locator('.inventory_item');

const productCount = await products.count();
console.log('test started');
console.log('Product count:', productCount);
for(let i=0;i<productCount;i++){

    let productPrice=await products.nth(i).locator('.inventory_item_price').textContent()
    
   let  price=Number(productPrice.replace("$",""))
    await expect(price).toBeGreaterThan(0);
    console.log('Product price test started');
    console.log(`price $ ${price}`)
    console.log('Product price test stopped');

}
console.log('test stopped');

})

test('Verify products are sorted by price low to high', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');

    await page.getByRole('button', { name: 'Login' }).click();

    await page.locator(".product_sort_container").selectOption("lohi")
     const products = page.locator('.inventory_item');

const productCount = await products.count();
const prices=[]

for(let i=0;i<productCount;i++){
let productPrice=await products.nth(i).locator('.inventory_item_price').textContent()
let  price=Number(productPrice.replace("$",""))
prices.push(price)
const finalprice= [...prices].sort((a, b) => a - b);//ascending order low to high
//const finalprice= [...prices].sort((a, b) => b - a);// high to low
    expect(prices).toEqual(finalprice);
    

}
})

test('Verify products are sorted by name A to Z', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');

    await page.getByRole('button', { name: 'Login' }).click();

    await page.locator(".product_sort_container").selectOption("az")
     const products = page.locator('.inventory_item');

const productCount = await products.count();
const name=[]

for(let i=0;i<productCount;i++){
let productName=await products.nth(i).locator('.inventory_item_name').textContent()
let  sortedName=productName.trim(" ")
name.push(sortedName)
const finalname= [...name].sort((a, b) =>  a.localeCompare(b));// A to Z

console.log('Products A to Z:', finalname);
    expect(name).toEqual(finalname);
    

}
})
test('Verify products are sorted by name Z to A', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');

    await page.getByRole('button', { name: 'Login' }).click();

    await page.locator(".product_sort_container").selectOption("za")
     const products = page.locator('.inventory_item');

const productCount = await products.count();
const name=[]

for(let i=0;i<productCount;i++){
let productName=await products.nth(i).locator('.inventory_item_name').textContent()
let  sortedName=productName.trim(" ")
name.push(sortedName)
const finalname= [...name].sort((a, b) =>  b.localeCompare(a));//  Z to A

console.log('Products Z to A:', finalname);
    expect(name).toEqual(finalname);
    

}
})

test('Verify every product has a description', async ({ page }) => {

     await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');

    await page.getByRole('button', { name: 'Login' }).click(); 
     const products = page.locator('.inventory_item');

const productCount = await products.count();
console.log(productCount)

for(let i=0;i<productCount;i++){
let description=await products.nth(i).locator('.inventory_item_desc').textContent()
let  productDescription=description.trim()
await expect(productDescription.length).toBeGreaterThan(0)
console.log(description,productDescription)
}

})


test('Verify every product has a visible image', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');

    await page.getByRole('button', { name: 'Login' }).click();
     const products = page.locator('.inventory_item');

const productCount = await products.count();
console.log(productCount,"products")

for(let i=0;i<productCount;i++){
let image=await products.nth(i).locator('.inventory_item_img')
 expect(image).toBeVisible();
console.log(image`${i+1}`)
const actualImage=await image.getAttribute("src")
await expect(actualImage).not.toBeNull();
}
})

test('Verify product details page navigation',async({page})=>{

    await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');

    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/inventory.html/);
     const productName = page.locator('.inventory_item_name').first();
    const  selectedProduct=await productName.textContent()
    await productName.click()
   await expect(page).toHaveURL(/inventory-item.html/);
   await expect(page.locator('.inventory_details_name.large_size')).toHaveText(selectedProduct.trim())
   console.log("product has been displayed")
})

test('Verify product description and price on details page', async ({ page }) => {
     await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');

    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/inventory.html/);
     const productName = page.locator('.inventory_item_name').first();
     await productName.click()
     await expect(page).toHaveURL(/inventory-item.html/);
     const productDescription=await page.locator(".inventory_details_desc.large_size")
     const productPrice=await page.locator(".inventory_details_price")

await expect(productDescription).toBeVisible()
await expect(productPrice).toBeVisible()
console.log(await productDescription.textContent(),
await productPrice.textContent())
})

test('Verify add to cart from product details page', async ({ page }) => {
     await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');

    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/inventory.html/);
     const productName = page.locator('.inventory_item_name').first();
     await productName.click()
     const addCartBtn=await page.locator('.btn_inventory')
     await expect(addCartBtn).toHaveText('Add to cart')
     await addCartBtn.click()
     await expect(addCartBtn).toHaveText('Remove')

})

test('Verify removing product from cart on details page', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');

    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/inventory.html/);
     const productName = page.locator('.inventory_item_name').first();
     await productName.click()
     const CartBtn=await page.locator('.btn_inventory')
     await CartBtn.click()
     await expect(CartBtn).toHaveText('Remove')
     await CartBtn.click()
     await expect(CartBtn).toHaveText('Add to cart')
     
     await expect(page.locator('.shopping-cart-badge')).toHaveCount(0)

})

test('Verify adding product to cart from inventory page', async ({ page }) => {

      await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');

    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/inventory.html/);
     const productName = page.locator('.inventory_item').first();
     const CartBtn=await productName.locator('.btn_inventory')
     await expect(CartBtn).toHaveText('Add to cart')
     await CartBtn.click()
     await expect(CartBtn).toHaveText('Remove')
     const inventory=await page.locator('.shopping_cart_badge')
    await expect(inventory).toHaveText('1')

})
/*test('Verify removing product to cart from inventory page', async ({ page }) => {
    
      await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');

    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/inventory.html/);
     const productName = page.locator('.inventory_item').first();
     const CartBtn=await productName.locator('.btn_inventory')
      await CartBtn.click()
      await expect(CartBtn).toHaveText('Remove')
      const inventory=await page.locator('.shopping_cart_badge')
      await expect(page.locator(inventory)).toHaveText('1')
       await CartBtn.click()
       await expect(CartBtn).toHaveText('Add to cart')
      
    await expect(page.locator(inventory)).toHaveCount(0)
})*/

test('Verify removing product from cart on inventory page', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');

    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page).toHaveURL(/inventory.html/);

    const firstProduct = page.locator('.inventory_item').first();
    const cartBtn = firstProduct.locator('.btn_inventory');

    // Add product
    await cartBtn.click();
    await expect(cartBtn).toHaveText('Remove');

    const inventory = page.locator('.shopping_cart_badge');
    await expect(inventory).toHaveText('1');

    // Remove product
    await cartBtn.click();
    await expect(cartBtn).toHaveText('Add to cart');

    // Verify cart is empty
    await expect(inventory).toHaveCount(0);

    console.log('Product successfully removed from inventory page');

});

test('Verify adding multiple products to cart', async ({ page }) => {

     await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');

    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page).toHaveURL(/inventory.html/);

    const firstProduct = page.locator('.inventory_item');
    const cartBtn = firstProduct.locator('.btn_inventory');

    for(let i=0;i<3;i++){
      const cartBtn=  firstProduct.nth(i).locator('.btn_inventory')
     await cartBtn.click()
     await expect(cartBtn).toHaveText('Remove')
    }
     const inventory = page.locator('.shopping_cart_badge');

    await expect(inventory).toHaveText('3');

    console.log('Three products successfully added to cart');

})

test('Verify removing one product from multiple products in cart', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');

    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page).toHaveURL(/inventory.html/);

    const firstProduct = page.locator('.inventory_item');

    for(let i=0;i<3;i++){
      const cartBtn=  firstProduct.nth(i).locator('.btn_inventory')
     await cartBtn.click()
     await expect(cartBtn).toHaveText('Remove')
    }
     const inventory = page.locator('.shopping_cart_badge');

    await expect(inventory).toHaveText('3');
    // to remove product
    const products= firstProduct.first().locator('.btn_inventory')
    await products.click()
    await expect(products).toHaveText('Add to cart');
    await expect(inventory).toHaveText('2');

})

test('Verify product details in cart page', async ({ page }) => {

     await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');

    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page).toHaveURL(/inventory.html/);

    const firstProduct=  page.locator('.inventory_item').first()
    
    const productName = await firstProduct.locator('.inventory_item_name').textContent();
    const cartBtn=await firstProduct.locator('.btn_inventory')
     await cartBtn.click()
    
     await expect(cartBtn).toHaveText('Remove')
     const inventory = page.locator('.shopping_cart_badge').click();
     await expect (page).toHaveURL("https://www.saucedemo.com/cart.html")
     const product=page.locator('.cart_list .inventory_item_name')
     await expect (product).toHaveText(productName.trim())
     console.log("PRoduct name displayed in cart details")
})

test('Verify product quantity in cart', async ({ page }) => {
     await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');

    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page).toHaveURL(/inventory.html/);

    const firstProduct=  page.locator('.inventory_item').first()
    
    const productName = await firstProduct.locator('.inventory_item_name').textContent();
    const cartBtn=await firstProduct.locator('.btn_inventory')
     await cartBtn.click()
    
     await expect(cartBtn).toHaveText('Remove')
     const inventory = page.locator('.shopping_cart_badge').click();
     await expect (page).toHaveURL("https://www.saucedemo.com/cart.html")
      //const product=page.locator('.cart_item').first()
      const quantity=page.locator('.cart_quantity')
      await expect(quantity).toHaveText('1')
      console.log("product quantity has displayed in cart")
})

test('Verify product price in cart', async ({ page }) => {
     await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');

    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page).toHaveURL(/inventory.html/);

    const firstProduct=  page.locator('.inventory_item').first()
    
    const productPrice = await firstProduct.locator('.inventory_item_price').textContent();
    const cartBtn=await firstProduct.locator('.btn_inventory')
     await cartBtn.click()
    
     await expect(cartBtn).toHaveText('Remove')
     const inventory = page.locator('.shopping_cart_badge').click();
     await expect (page).toHaveURL("https://www.saucedemo.com/cart.html")
     const product=page.locator('.cart_item .inventory_item_price')
     await expect (product).toHaveText(productPrice.trim())
     console.log("PRoduct price displayed in cart details")

})

test('Verify continue shopping button in cart page', async ({ page }) => {
     await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');

    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page).toHaveURL(/inventory.html/);

    const firstProduct=  page.locator('.inventory_item').first()
    const cartBtn=await firstProduct.locator('.btn_inventory')
     await cartBtn.click()
    
     await expect(cartBtn).toHaveText('Remove')
     const inventory = page.locator('.shopping_cart_badge').click();
     await expect (page).toHaveURL("https://www.saucedemo.com/cart.html")
     await page.locator('#continue-shopping').click();
     await expect(page).toHaveURL(/inventory.html/)

})

// 
test('Verify checkout button navigation', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');

    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page).toHaveURL(/inventory.html/);

    const firstProduct=  page.locator('.inventory_item').first()
    const cartBtn=await firstProduct.locator('.btn_inventory')
     await cartBtn.click()
    
     await expect(cartBtn).toHaveText('Remove')
     const inventory = page.locator('.shopping_cart_badge').click();
     await expect (page).toHaveURL("https://www.saucedemo.com/cart.html")
      await page.locator('#checkout').click();
     await expect(page).toHaveURL(/checkout-step-one.html/)
     await expect((page).locator('.title')).toHaveText("Checkout: Your Information")
     console.log("passed")

})

test('Verify checkout form validation with empty fields', async ({ page }) => {
    
    await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');

    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page).toHaveURL(/inventory.html/);

    const firstProduct=  page.locator('.inventory_item').first()
    const cartBtn=await firstProduct.locator('.btn_inventory')
     await cartBtn.click()
    
     await expect(cartBtn).toHaveText('Remove')
     const inventory = page.locator('.shopping_cart_badge').click();
     await expect (page).toHaveURL("https://www.saucedemo.com/cart.html")
      await page.locator('#checkout').click();
     await expect(page).toHaveURL(/checkout-step-one.html/)
     await page.getByRole('button', { name: 'Continue'}).click();
     // verify the error message
    
    const errorMessage= page.locator('[data-test="error"]');
    await expect(errorMessage).toBeVisible()
await expect(errorMessage).toHaveText("Error: First Name is required")
  console.log('Checkout empty-field validation verified');
})