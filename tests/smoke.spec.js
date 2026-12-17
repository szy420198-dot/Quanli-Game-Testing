const { test, expect } = require('@playwright/test');

const GAME_URL = '/权力与治理_v1.17_UI第二阶段%20(3).html';

test.describe('权力与治理 - 基础浏览器测试', () => {

  test('游戏页面能够正常打开', async ({ page }) => {
    const errors = [];

    page.on('pageerror', error => {
      errors.push(error.message);
    });

    const response = await page.goto(GAME_URL);

    expect(response).not.toBeNull();
    expect(response.status()).toBe(200);

    await expect(page.locator('body')).not.toBeEmpty();

    expect(errors).toEqual([]);
  });

  test('旧版核心页面入口仍然存在', async ({ page }) => {
    await page.goto(GAME_URL);

    const pageIds = [
      'overview',
      'map',
      'policy',
      'org',
      'people',
      'profileHub',
      'command',
      'profession',
      'companies',
      'finance',
      'society',
      'justice',
      'events'
    ];

    for (const id of pageIds) {
      await expect(page.locator(`#${id}`)).toHaveCount(1);
    }
  });

  test('手机屏幕下页面没有横向溢出', async ({ page }) => {
    await page.setViewportSize({
      width: 393,
      height: 852
    });

    await page.goto(GAME_URL);

    const result = await page.evaluate(() => ({
      screen: document.documentElement.clientWidth,
      content: document.documentElement.scrollWidth
    }));

    expect(result.content).toBeLessThanOrEqual(result.screen + 1);
  });

});
