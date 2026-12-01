const {test, expect} = require('@playwright/test');
test('home to checkout', async ({page}) => {
 await page.goto('/'); await expect(page.getByRole('heading',{name:'The best platform for car rental'})).toBeVisible();
 await page.getByRole('link',{name:'Cars',exact:true}).click(); await expect(page).toHaveURL(/cars.html/);
 await page.getByRole('link',{name:'View details'}).first().click(); await expect(page).toHaveURL(/details.html/);
 await page.getByRole('link',{name:'Rent now'}).click(); await expect(page).toHaveURL(/checkout.html/);
});
