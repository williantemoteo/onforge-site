import { test, expect } from '@playwright/test';
test('home is readable, responsive and leads to WhatsApp', async ({ page }, testInfo) => {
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
  console.log('ONFORGE_QA_IMAGE_' + testInfo.project.name + '=' + (await page.screenshot({ type: 'jpeg', quality: 65 })).toString('base64'));
});
test('navigation and barber project are usable', async ({ page, isMobile }) => {
  await page.goto('/');
  if (isMobile) { await page.getByRole('button', { name: 'Abrir menu' }).click(); await expect(page.getByRole('button', { name: 'Fechar menu' })).toHaveAttribute('aria-expanded', 'true'); }
  await page.getByRole('navigation', { name: 'Navegação principal' }).getByRole('link', { name: 'Demonstrações', exact: true }).click();
  await expect(page).toHaveURL(/#projetos$/);
  if (isMobile) await expect(page.getByRole('button', { name: 'Abrir menu' })).toHaveAttribute('aria-expanded', 'false');
  await page.getByRole('link', { name: 'Abrir demonstração da barbearia', exact: true }).click();
  await expect(page).toHaveURL(/demonstracoes\/barbearia$/);
  await expect(page.getByText('Projeto demonstrativo da OnForge.dev · Negócio fictício')).toBeVisible();
  await page.getByRole('link', { name: 'Conhecer os serviços' }).click();
  await expect(page).toHaveURL(/#barber-services$/);
  const contact = page.getByRole('link', { name: 'Falar com a OnForge pelo WhatsApp' });
  const url = new URL(await contact.getAttribute('href')); expect(url.pathname).toBe('/5579999772429'); expect(url.searchParams.get('text')).toContain('demonstração');
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  await page.getByRole('link', { name: 'Voltar ao portfólio' }).click(); await expect(page).toHaveURL(/\/#projetos$/);
});
test('automation demo handles choices, human handoff and reset without sending', async ({ page }) => {
  let posts = 0; page.on('request', req => { if (req.method() === 'POST') posts++; });
  await page.goto('/');
  await page.getByRole('button', { name: 'Consultar horários', exact: true }).click();
  await expect(page.locator('.chat-messages')).toContainText('Uma pessoa da equipe confirma a disponibilidade');
  await page.getByRole('button', { name: 'Falar com uma pessoa', exact: true }).click();
  await expect(page.locator('.chat-messages')).toContainText('encaminhada para a equipe');
  await page.getByRole('button', { name: 'Reiniciar demonstração' }).click();
  await expect(page.locator('.chat-bubble')).toHaveCount(2);
  await page.getByRole('button', { name: 'Ver serviços', exact: true }).click();
  await expect(page.locator('.chat-messages')).toContainText('corte, barba e corte + barba');
  expect(posts).toBe(0);
});
