import { test, expect } from '@playwright/test';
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

test('Verify checkout form validation with empty last name', async ({ page }) => {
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
     await page.locator("#first-name").fill("monisha")
     await page.locator("#postal-code").fill("600200")
     await page.getByRole('button', { name: 'Continue'}).click();
      // verify the error message
    
    const errorMessage= page.locator('[data-test="error"]');
    await expect(errorMessage).toBeVisible()
await expect(errorMessage).toHaveText("Error: Last Name is required")
  console.log('Checkout last name empty-field validation verified');

})

test('Verify checkout form validation with empty postal code field', async ({ page }) => {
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
     await page.locator("#first-name").fill("monisha")
     await page.locator("#last-name").fill("j")
     await page.getByRole('button', { name: 'Continue'}).click();
      // verify the error message
    
    const errorMessage= page.locator('[data-test="error"]');
    await expect(errorMessage).toBeVisible()
await expect(errorMessage).toHaveText("Error: Postal Code is required")
  console.log('Checkout postal code empty-field validation verified');

})

test('Verify successful checkout form submission', async ({ page }) => {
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
     await page.locator("#first-name").fill("monisha")
     await page.locator("#last-name").fill("j")
     await page.locator("#postal-code").fill("600200")
     await page.getByRole('button', { name: 'Continue'}).click();
     // verify successfull submission
     await expect(page).toHaveURL(/checkout-step-two.html/)
     await expect ((page).locator('.header_secondary_container .title')).toHaveText('Checkout: Overview')
     console.log("successfully verified checkout form submission")

})

test('Verify cancel checkout submission redirects to cart details page', async ({ page }) => {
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
     await page.getByRole('button', { name: 'cancel'}).click();
     await expect(page).toHaveURL(/cart.html/)
     await expect(page.locator('.cart_item')).toHaveCount(1);
     console.log("sucessfully verified cancel button return to cart page")

})

test('Verify product details in checkout overview page', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');

    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page).toHaveURL(/inventory.html/);

    const firstProduct=  page.locator('.inventory_item').first()
    const productName = await firstProduct.locator('.inventory_item_name').textContent();
    const productPrice = await firstProduct.locator('.inventory_item_price').textContent()
    const productDesc = await firstProduct.locator('.inventory_item_desc').textContent()
    const cartBtn=await firstProduct.locator('.btn_inventory')
     await cartBtn.click()
     await page.locator('.shopping_cart_badge').click();
      await page.locator('#checkout').click();
       await page.locator("#first-name").fill("monisha")
     await page.locator("#last-name").fill("j")
     await page.locator("#postal-code").fill("600200")
     await page.getByRole('button', { name: 'Continue'}).click();
     await expect(page).toHaveURL(/checkout-step-two.html/)
  const overviewProduct = page.locator('.cart_item');

await expect(overviewProduct.locator('.inventory_item_name')).toHaveText(productName.trim())
await expect(overviewProduct.locator('.inventory_item_price')).toHaveText(productPrice.trim())
await expect(overviewProduct.locator('.inventory_item_desc')).toHaveText(productDesc.trim())
console.log('Product details in checkout overview verified');

})

test('Verify item total calculation in checkout overview', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');

    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page).toHaveURL(/inventory.html/);

    const products=  await page.locator('.inventory_item')
     const cartBtn = products.locator('.btn_inventory');
     let expectedTotal=0;

    for(let i=0;i<2;i++){
      const cartBtn=  products.nth(i).locator('.btn_inventory')
      const productPrice = await products.nth(i).locator('.inventory_item_price').textContent()
       let price = await Number(productPrice.replace('$', ''));
       expectedTotal+=price;      
     await cartBtn.click()
     
    }
    await page.locator('.shopping_cart_badge').click();
      await page.locator('#checkout').click();
       await page.locator("#first-name").fill("monisha")
     await page.locator("#last-name").fill("j")
     await page.locator("#postal-code").fill("600200")
     await page.getByRole('button', { name: 'Continue'}).click();
     await expect(page).toHaveURL(/checkout-step-two.html/)
  const subTotal=await page.locator('.summary_subtotal_label').textContent()
  const actualTotal=await  Number(subTotal.replace('Item total: $', ''))
  await  expect(actualTotal).toBeCloseTo(expectedTotal, 2);
  console.log("Verified item total calculation in checkout overview")

})

test('Verify tax calculation in checkout overview', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');

  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  const products = page.locator('.inventory_item');

  let expectedSubtotal = 0;

  for (let i = 0; i < 2; i++) {

    const product = products.nth(i);

    const priceText = await product.locator('.inventory_item_price').textContent();
    const price = Number(priceText.replace('$', ''));

    expectedSubtotal += price;

    await product.locator('.btn_inventory').click();
  }

  await page.locator('.shopping_cart_link').click();
  await page.getByRole('button', { name: 'Checkout' }).click();

  await page.getByPlaceholder('First Name').fill('Monisha');
  await page.getByPlaceholder('Last Name').fill('John');
  await page.getByPlaceholder('Zip/Postal Code').fill('600001');

  await page.getByRole('button', { name: 'Continue' }).click();

  const taxText = await page.locator('.summary_tax_label').textContent();

  const actualTax = Number(taxText.match(/[\d.]+$/)[0]);

  const expectedTax = Number((expectedSubtotal * 0.08).toFixed(2));

  expect(actualTax).toBeCloseTo(expectedTax, 2);

  console.log('Expected tax:', expectedTax);
  console.log('Actual tax:', actualTax);

});

test('Verify final total calculation in checkout overview', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');

  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  const products = page.locator('.inventory_item');

  for (let i = 0; i < 2; i++) {
    await products.nth(i).locator('.btn_inventory').click();
  }

  await page.locator('.shopping_cart_link').click();
  await page.getByRole('button', { name: 'Checkout' }).click();

  await page.getByPlaceholder('First Name').fill('Monisha');
  await page.getByPlaceholder('Last Name').fill('John');
  await page.getByPlaceholder('Zip/Postal Code').fill('600001');

  await page.getByRole('button', { name: 'Continue' }).click();

  const subtotalText = await page.locator('.summary_subtotal_label').textContent();
  const taxText = await page.locator('.summary_tax_label').textContent();
  const totalText = await page.locator('.summary_total_label').textContent();

  const subtotal = Number(subtotalText.match(/[\d.]+$/)[0]);
  const tax = Number(taxText.match(/[\d.]+$/)[0]);
  const actualTotal = Number(totalText.match(/[\d.]+$/)[0]);

  const expectedTotal = Number((subtotal + tax).toFixed(2));

  expect(actualTotal).toBeCloseTo(expectedTotal, 2);

  console.log('Subtotal:', subtotal);
  console.log('Tax:', tax);
  console.log('Expected total:', expectedTotal);
  console.log('Actual total:', actualTotal);

});

test('Verify successful order completion', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');

  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  // Add product to cart
  const firstProduct = page.locator('.inventory_item').first();
  await firstProduct.locator('.btn_inventory').click();

  // Navigate to checkout
  await page.locator('.shopping_cart_link').click();
  await page.getByRole('button', { name: 'Checkout' }).click();

  // Enter customer information
  await page.getByPlaceholder('First Name').fill('Monisha');
  await page.getByPlaceholder('Last Name').fill('John');
  await page.getByPlaceholder('Zip/Postal Code').fill('600001');

  await page.getByRole('button', { name: 'Continue' }).click();

  // Finish order
  await expect(page).toHaveURL(/checkout-step-two.html/);
  await page.getByRole('button', { name: 'Finish' }).click();

  // Verify order confirmation
  await expect(page).toHaveURL(/checkout-complete.html/);

  await expect(page.locator('.complete-header'))
    .toHaveText('Thank you for your order!');

  console.log('Order completed successfully');

});

test('Verify Back Home button navigation after order completion', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');

  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  // Add product to cart
  const firstProduct = page.locator('.inventory_item').first();
  await firstProduct.locator('.btn_inventory').click();

  // Navigate to checkout
  await page.locator('.shopping_cart_link').click();
  await page.getByRole('button', { name: 'Checkout' }).click();

  // Enter customer information
  await page.getByPlaceholder('First Name').fill('Monisha');
  await page.getByPlaceholder('Last Name').fill('John');
  await page.getByPlaceholder('Zip/Postal Code').fill('600001');

  await page.getByRole('button', { name: 'Continue' }).click();

  // Complete order
  await page.getByRole('button', { name: 'Finish' }).click();

  await expect(page).toHaveURL(/checkout-complete.html/);

  // Click Back Home
  await page.getByRole('button', { name: 'Back Home' }).click();

  // Verify navigation
  await expect(page).toHaveURL(/inventory.html/);
  await expect(page.locator('.title')).toHaveText('Products');

  console.log('Back Home navigation verified successfully');

});

test('Verify cart is empty after successful order completion', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');

  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  const firstProduct = page.locator('.inventory_item').first();
  await firstProduct.locator('.btn_inventory').click();

  await page.locator('.shopping_cart_link').click();
  await page.getByRole('button', { name: 'Checkout' }).click();

  await page.getByPlaceholder('First Name').fill('Monisha');
  await page.getByPlaceholder('Last Name').fill('John');
  await page.getByPlaceholder('Zip/Postal Code').fill('600001');

  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('button', { name: 'Finish' }).click();

  await expect(page).toHaveURL(/checkout-complete.html/);

  await page.locator('.shopping_cart_link').click();

  await expect(page).toHaveURL(/cart.html/);
  await expect(page.locator('.cart_item')).toHaveCount(0);

  console.log('Cart is empty after successful order completion');

});

test('Verify cancel button navigation from checkout overview', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');

  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  // Add product to cart
  const firstProduct = page.locator('.inventory_item').first();
  await firstProduct.locator('.btn_inventory').click();

  // Navigate to checkout
  await page.locator('.shopping_cart_link').click();
  await page.getByRole('button', { name: 'Checkout' }).click();

  // Enter customer information
  await page.getByPlaceholder('First Name').fill('Monisha');
  await page.getByPlaceholder('Last Name').fill('John');
  await page.getByPlaceholder('Zip/Postal Code').fill('600001');

  await page.getByRole('button', { name: 'Continue' }).click();

  // Click Cancel
  await page.getByRole('button', { name: 'Cancel' }).click();

  // Verify navigation
  await expect(page).toHaveURL(/inventory.html/);
  await expect(page.locator('.title')).toHaveText('Products');

  console.log('Cancel button navigation verified successfully');

});