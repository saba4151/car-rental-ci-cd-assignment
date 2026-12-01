const {test, expect} = require('@playwright/test');
for (const path of ['index.html','cars.html','details.html','checkout.html']) {
 test('loads '+path, async ({page}) => { const response = await page.goto('/'+path); expect(response.ok()).toBeTruthy(); await expect(page.getByRole('heading',{level:1})).toBeVisible(); });
}
