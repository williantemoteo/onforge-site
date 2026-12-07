import { test, expect } from '@playwright/test';
test('home is readable, responsive and leads to WhatsApp', async ({ page }) => {
  const errors = []; page.on('pageerror', error => errors.push(error.message));
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Sites e automações de atendimento para pequenos negócios.');
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
  await expect(page).toHaveTitle(/OnForge.dev/);
  const buttons = page.getByRole('link', { name: 'Pedir orçamento pelo WhatsApp' });
  await expect(buttons).toHaveCount(2);
  for (const button of await buttons.all()) {
    const target = new URL(await button.getAttribute('href'));
    expect(target.host).toBe('wa.me'); expect(target.pathname).toBe('/5579999772429'); expect(target.searchParams.get('text')).toContain('proposta');
  }
  for (const img of await page.locator('.service-image img').all()) {
    await img.scrollIntoViewIfNeeded(); await expect.poll(() => img.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
    const url = await img.getAttribute('src'); expect(url).toContain('/_next/image');
  }
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  expect(errors).toEqual([]);
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
});
test('navigation is usable and the mobile menu is opaque', async ({ page, isMobile }) => {
  await page.goto('/');
  if (isMobile) {
    await page.getByRole('button', { name: 'Abrir menu' }).click();
    await expect(page.getByRole('button', { name: 'Fechar menu' })).toHaveAttribute('aria-expanded', 'true');
    expect(await page.locator('#main-navigation').evaluate(el => getComputedStyle(el).backgroundColor)).toBe('rgb(255, 255, 255)');
    expect(await page.locator('.site-header').evaluate(el => getComputedStyle(el).backgroundColor)).toBe('rgb(255, 255, 255)');
  }
  await page.getByRole('navigation', { name: 'Navegação principal' }).getByRole('link', { name: 'Soluções', exact: true }).click();
  await expect(page).toHaveURL(/#servicos$/);
  if (isMobile) await expect(page.getByRole('button', { name: 'Abrir menu' })).toHaveAttribute('aria-expanded', 'false');
  await page.getByRole('link', { name: 'Conhecer as soluções' }).click();
  await expect(page).toHaveURL(/#servicos$/);
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
});
test('commercial page stays compact and opens the fictitious clinic demo', async ({ page, request }) => {
  await page.goto('/');
  await expect(page.locator('main > section')).toHaveCount(4);
  await expect(page.getByRole('link', { name: /demonstração/i })).toHaveCount(0);
  await expect(page.locator('.chat-demo')).toHaveCount(0);
  await page.getByRole('button', { name: 'Testar demonstração' }).click();
  await expect(page.getByRole('dialog', { name: 'Clínica Aurora' })).toBeVisible();
  await expect(page.getByRole('dialog')).toContainText('Use dados fictícios');
  const response = await request.get('/demonstracoes/barbearia');
  expect(response.status()).toBe(404);
});
