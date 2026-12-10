
const { test, expect } = require('@playwright/test');

const USERNAME = 'standard_user';
const PASSWORD = 'secret_sauce';

const PRODUCT = 'Sauce Labs Backpack';


// Reusable helper functions


async function login(page, username = USERNAME) {
  await page.goto('https://www.saucedemo.com/');

  await page.locator('[data-test="username"]').fill(username);
  await page.locator('[data-test="password"]').fill(PASSWORD);

  await page.locator('[data-test="login-button"]').click();

  await expect(
    page.locator('[data-test="title"]')).toHaveText('Products');
}

async function addBackpackToCart(page) {
  const backpack = page
    .locator('[data-test="inventory-item"]')
    .filter({ hasText: PRODUCT });

  await expect(backpack).toBeVisible();

  await backpack
    .locator('[data-test="add-to-cart-sauce-labs-backpack"]')
    .click();

  // Verify cart badge is updated.
  await expect(
    page.locator('[data-test="shopping-cart-badge"]')
  ).toHaveText('1');
}

async function proceedToCheckout(page) {

  await page.locator('[data-test="shopping-cart-link"]').click();

  await expect(page).toHaveURL(/cart.html/);

  await page.locator('[data-test="checkout"]').click();

  await expect(page).toHaveURL(/checkout-step-one.html/);
}

async function fillCheckoutInformation(
  page,
  firstName = 'test',
  lastName = 'user',
  postalCode = '012345'
) {
  await page.locator('[data-test="firstName"]').fill(firstName);
  await page.locator('[data-test="lastName"]').fill(lastName);
  await page.locator('[data-test="postalCode"]').fill(postalCode);
}

async function verifyCheckoutOverview(page) {
  await expect(page).toHaveURL(/checkout-step-two.html/);

  await expect(
    page.locator('[data-test="title"]')
  ).toHaveText('Checkout: Overview');

  await expect(
    page.locator('[data-test="inventory-item-name"]')
  ).toHaveText(PRODUCT);


  await expect(
    page.locator('[data-test="finish"]')
  ).toBeVisible();
}

// PART A: Happy path - standard_user

test.describe('Part A - Successful checkout journey', () => {

  test('Customer can add Backpack to cart and proceed to checkout overview',
    async ({ page }) => {

      // Step 1: Login
      await login(page);

      // Step 2: Add product to cart
      await addBackpackToCart(page);

      // Step 3: Proceed to checkout
      await proceedToCheckout(page);

      // Step 4: Provide valid customer information
      await fillCheckoutInformation(page);

      // Step 5: Continue to checkout overview
    await page.locator('[data-test="continue"]').click();

      // Step 6: Verify successful navigation
      await verifyCheckoutOverview(page);
    }
  );

});

// PART B: Checkout validation - standard_user

test.describe('Part B - Checkout form validation', () => {

  const validationScenarios = [
    {
      scenario: 'All customer information fields are empty',
      firstName: '',
      lastName: '',
      postalCode: '',
      expectedError: 'Error: First Name is required',
    },
    {
      scenario: 'First Name is missing',
      firstName: '',
      lastName: 'user',
      postalCode: '012345',
      expectedError: 'Error: First Name is required',
    },
    {
      scenario: 'Last Name is missing',
      firstName: 'test',
      lastName: '',
      postalCode: '012345',
      expectedError: 'Error: Last Name is required',
    },
    {
      scenario: 'Zip/Postal Code is missing',
      firstName: 'test',
      lastName: 'user',
      postalCode: '',
      expectedError: 'Error: Postal Code is required',
    },
  ];

  for (const scenario of validationScenarios) {

    test(scenario.scenario, async ({ page }) => {

      // Each test starts with a fresh browser context.
      await login(page);

      await addBackpackToCart(page);

      await proceedToCheckout(page);

      // Populate the form according to the scenario.
      await fillCheckoutInformation(
        page,
        scenario.firstName,
        scenario.lastName,
        scenario.postalCode
      );

      // Attempt to proceed without all mandatory fields.
      await page.locator('[data-test="continue"]').click();

      // Verify that the customer remains on the information page.
      await expect(page).toHaveURL(/checkout-step-one.html/);

      // Verify the correct validation message.
      await expect(
        page.locator('.error-message-container')
      ).toHaveText(scenario.expectedError);

      // Verify that checkout overview has not been reached.
      await expect(
        page.locator('[data-test="title"]')
      ).toHaveText('Checkout: Your Information');

    });

  }

});

// PART C: Defect investigation - problem_user

test.describe('Part C - Problem user checkout investigation', () => {

  test('problem_user can complete the same checkout journey',
    async ({ page }) => {


      await login(page, 'problem_user');

      await addBackpackToCart(page);

      await proceedToCheckout(page);

      await fillCheckoutInformation(page);

      await page.locator('[data-test="continue"]').click();

      await verifyCheckoutOverview(page);

    }
  );

});
