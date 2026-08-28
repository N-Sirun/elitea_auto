import { expect, test } from '@playwright/test';

test.describe('EPAM Services navigation', () => {
  test('should open Client Work from Services menu', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 1200 });

    await page.goto('https://www.epam.com/');

    const acceptAllButton = page.getByRole('button', { name: /accept all/i });
    if (await acceptAllButton.isVisible().catch(() => false)) {
      await acceptAllButton.click();
    }

    await page.getByRole('button', { name: 'Services' }).click();
    await page.getByRole('link', { name: 'Explore Our Client Work' }).click();

    await expect(page).toHaveURL(/\/services\/client-work/);
    await expect(page.getByText('Client Work', { exact: false })).toBeVisible();
  });
});
