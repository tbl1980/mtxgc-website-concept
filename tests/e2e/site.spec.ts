import { test, expect } from '@playwright/test';

const routes = [
  '/', '/about/', '/services/', '/projects/', '/safety/', '/careers/', '/contact/', '/privacy/', '/terms/',
  '/services/general-construction/', '/services/telecommunications-infrastructure/', '/services/communication-tower-services/',
  '/services/directional-drilling/', '/services/underground-utilities/', '/services/concrete-construction/',
  '/services/site-development/', '/services/educational-infrastructure/',
  '/projects/tower-site-concept/', '/projects/commercial-foundation-concept/',
  '/projects/directional-boring-concept/', '/projects/school-site-concept/'
];

test('all planned pages render with a page heading and noindex', async ({ page }) => {
  for (const route of routes) {
    const response = await page.goto(route, { waitUntil: 'domcontentloaded' });
    expect(response?.status(), route).toBe(200);
    await expect(page.locator('h1').first(), route).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex,nofollow');
  }
});

test('desktop service menu opens and links to an individual service', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const servicesLink = page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Services' });
  await servicesLink.hover();
  await expect(page.getByRole('link', { name: 'General Construction' }).first()).toBeVisible();
});

test('mobile navigation opens and follows a page link', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Open navigation' }).click();
  await expect(page.locator('#mobile-nav')).toBeVisible();
  await page.locator('#mobile-nav').getByRole('link', { name: 'Projects' }).click();
  await expect(page).toHaveURL(/\/projects\/$/);
});

test('project filtering and image lightbox work', async ({ page }) => {
  await page.goto('/projects/');
  await page.getByRole('button', { name: 'Telecommunications', exact: true }).click();
  await expect(page.locator('.project-card:not(.hidden)')).toHaveCount(1);
  await page.getByRole('button', { name: 'All examples' }).click();
  await expect(page.locator('.project-card:not(.hidden)')).toHaveCount(4);
  await page.locator('[data-lightbox]').first().click();
  await expect(page.locator('dialog')).toBeVisible();
  await page.locator('[data-close]').click();
  await expect(page.locator('dialog')).not.toBeVisible();
});

test('contact form validates and confirms locally without sending', async ({ page }) => {
  const externalFormRequests: string[] = [];
  page.on('request', request => {
    if (/formsubmit|formspree/i.test(request.url())) externalFormRequests.push(request.url());
  });
  await page.goto('/contact/');
  const form = page.locator('form[data-demo-form]').first();
  await form.getByRole('button', { name: 'Submit demo request' }).click();
  expect(await form.locator(':invalid').count()).toBeGreaterThan(0);
  await form.locator('[name="name"]').fill('Example visitor');
  await form.locator('[name="email"]').fill('visitor@example.com');
  await form.locator('[name="message"]').fill('This is a demonstration inquiry.');
  await form.locator('input[type="checkbox"]').check();
  await form.getByRole('button', { name: 'Submit demo request' }).click();
  await expect(form.locator('[data-form-success]')).toBeVisible();
  await expect(form.locator('[data-form-status]')).toContainText('Nothing was sent or stored');
  expect(externalFormRequests).toEqual([]);
});

test('layout has no horizontal overflow at phone, tablet, and desktop widths', async ({ page }) => {
  await page.goto('/');
  for (const width of [360, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    const widths = await page.evaluate(() => ({ viewport: window.innerWidth, document: document.documentElement.scrollWidth }));
    expect(widths.document, 'horizontal overflow at ' + width + 'px').toBeLessThanOrEqual(widths.viewport);
  }
});

test('FAQ disclosure and keyboard skip link work', async ({ page }) => {
  await page.goto('/contact/');
  const faq = page.locator('details').first();
  await faq.locator('summary').click();
  await expect(faq).toHaveAttribute('open', '');
  const skip = page.locator('a[href="#main"]');
  await skip.focus();
  await expect(skip).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#main')).toBeInViewport();
});

test('key pages have no browser errors and their images load', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  for (const route of ['/', '/services/', '/projects/', '/contact/']) {
    await page.goto(route, { waitUntil: 'domcontentloaded' });
    const images = await page.locator('img').all();
    for (const image of images) {
      await image.scrollIntoViewIfNeeded();
      const imageSrc = await image.getAttribute('src');
      await expect.poll(
        () => image.evaluate((element: HTMLImageElement) => element.complete && element.naturalWidth > 0),
        { timeout: 20000, message: 'Image failed to load: ' + imageSrc }
      ).toBe(true);
    }
  }
  expect(errors).toEqual([]);
});
