import { test, expect } from '@playwright/test';

test('clinic preview opens a compact accessible dialog and shows the real offline response', async ({ page }) => {
  const errors = []; page.on('pageerror', error => errors.push(error.message));
  await page.goto('/demonstracoes/clinica');
  const launcher = page.getByRole('button', { name: 'Testar demonstração' }); await launcher.click();
  const dialog = page.getByRole('dialog', { name: 'Clínica Aurora' }); await expect(dialog).toBeVisible();
  await expect(dialog).toContainText('Nenhuma consulta será marcada');
  const input = page.getByLabel('Sua mensagem fictícia'); await expect(input).toBeFocused();
  await expect(page.getByRole('button', { name: 'Enviar mensagem fictícia' })).toBeDisabled();
  await input.fill('Quais os serviços fictícios?'); await page.getByRole('button', { name: 'Enviar mensagem fictícia' }).click();
  await expect(dialog.getByRole('alert')).toContainText('indisponível'); await expect(input).toBeDisabled();
  await expect(dialog.getByRole('link', { name: 'Falar com a OnForge no WhatsApp' })).toHaveAttribute('href', 'https://wa.me/5579999772429');
  const bounds = await dialog.boundingBox(); const viewport = page.viewportSize(); expect(bounds.width).toBeLessThanOrEqual(viewport.width); expect(bounds.height).toBeLessThanOrEqual(viewport.height);
  await page.keyboard.press('Escape'); await expect(dialog).not.toBeVisible(); await expect(launcher).toBeFocused();
  expect(errors).toEqual([]);
});
test('clinic preview handles network failure and closes with its visible control', async ({ page }) => {
  await page.route('**/api/demo/clinica', route => route.abort());
  await page.goto('/demonstracoes/clinica'); await page.getByRole('button', { name: 'Testar demonstração' }).click();
  await page.getByLabel('Sua mensagem fictícia').fill('Olá'); await page.getByRole('button', { name: 'Enviar mensagem fictícia' }).click();
  await expect(page.getByRole('dialog').getByRole('alert')).toContainText('Nada foi agendado ou enviado');
  await page.getByRole('button', { name: 'Fechar demonstração' }).click(); await expect(page.getByRole('dialog')).not.toBeVisible();
});
test('dialog preserves one session and safely displays successful replies', async ({ page }) => {
  const payloads = [];
  await page.route('**/api/demo/clinica', async route => { payloads.push(route.request().postDataJSON()); await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ reply: 'Exemplo fictício: nutrição, segunda a sexta. Nada foi agendado.' }) }); });
  await page.goto('/'); await page.getByRole('button', { name: 'Testar demonstração' }).click();
  for (const message of ['Serviços fictícios?', 'Nutrição na terça às 10h']) {
    await page.getByLabel('Sua mensagem fictícia').fill(message); await page.getByRole('button', { name: 'Enviar mensagem fictícia' }).click();
    await expect(page.getByLabel('Sua mensagem fictícia')).toBeEnabled();
  }
  expect(payloads).toHaveLength(2); expect(payloads[0].sessionId).toBe(payloads[1].sessionId);
  await expect(page.getByRole('log')).toContainText('Nada foi agendado');
  await page.keyboard.press('Escape');
  expect(await page.locator('body').evaluate(el => el.style.overflow)).toBe('');
});
