import { test, expect } from '@playwright/test';

test('calculator performs addition', async ({ page }) => {
  await page.goto('http://localhost:8080/popup/popup.html');

  // Click 1
  await page.click('button[data-number="1"]');

  // Click +
  await page.click('button[data-operation="+"]');

  // Click 2
  await page.click('button[data-number="2"]');

  // Click =
  await page.click('#equals');

  // Check the display
  const display = await page.inputValue('#display');
  expect(display).toBe('3');
});