import { test, expect, Page } from "@playwright/test"

test.describe.serial('TTA Bank Flow', () => {

    let page: Page;

    test.beforeAll(async ({ browser }) => {
        // Create a new page that will be shared across all tests in this describe block
        page = await browser.newPage();
    });

    test.afterAll(async () => {
        // Close the page after all tests are done
        await page.close();
    });

    test('Signup to the website', async () => {
        await page.goto("https://tta-bank-digital-973242068062.us-west1.run.app/");
        await page.getByRole('button', { name: 'Sign up' }).click();

        // Using a filter to find the input box based on the label text
        await page.locator('div').filter({ hasText: /^Full Name$/ }).getByRole('textbox').fill('Ramchandra V');
        await page.locator('div').filter({ hasText: /^Email Address$/ }).getByRole('textbox').fill('ramchandra.vgr@gmail.com');
        await page.locator('div').filter({ hasText: /^Password$/ }).getByRole('textbox').fill('ramchandra12345');

        // Click the final Sign Up button to submit the form
        await page.getByRole('button', { name: 'Create Account' }).click();
    })

    test('Sign In to the website', async () => {
        // Notice we don't need goto here if we are already on the right page from the previous test,
        // but keeping it or modifying it based on the flow.
        // Since we are sharing the page, the state (cookies, session) is preserved.
        //await page.goto("https://tta-bank-digital-973242068062.us-west1.run.app/");

        //await page.getByRole('textbox', { name: 'you@example.com' }).clear();
        //await page.getByRole('textbox', { name: 'you@example.com' }).fill('ramchandra.vgr@gmail.com');
        //await page.getByRole('textbox', { name: '••••••••' }).fill('ramchandra12345');
        //await page.getByRole('button', { name: 'Sign In' }).click();

        // Validate that the header has the text "Dashboard"
        await expect(page.locator('h1')).toHaveText('Dashboard');
    })

    test('Validate home page', async () => {
        // This test will now definitely run in the same browser session
        await expect(page.locator('h1')).toHaveText('Dashboard');
    })

})