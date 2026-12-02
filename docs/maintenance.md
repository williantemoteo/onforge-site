# OnForge.dev — operação e manutenção

O projeto usa Next.js 16.4.6 com App Router, TypeScript e Tailwind. O conteúdo principal é renderizado no servidor; somente navegação móvel e simulação de atendimento precisam de JavaScript no cliente. Framer Motion continua disponível no projeto, mas o conteúdo não depende de animações para aparecer. Não foram adicionados serviços pagos.

## Contato e conteúdo

- Telefone e mensagem padrão: `app/lib/contact.ts`.
- Página comercial: `app/page.tsx`; visual responsivo: `app/globals.css`.
- Demonstração navegável: `/demonstracoes/barbearia`. Marca, ambiente e serviços fictícios. O botão de WhatsApp abre a OnForge, sem reservar horário.
- Automação: `app/components/automation-demo.tsx`. Simulação local, sem envio, agenda ou integração real. Nenhum cliente ou resultado é atribuído aos exemplos.
- Sem formulário público: o WhatsApp é o contato principal. A API `/api/lead` é mantida para compatibilidade e retorna 503 sem `N8N_WEBHOOK_URL`, 400 para entrada inválida e 502 quando o webhook falha. Só um HTTP 2xx do webhook permite sucesso. Isso confirma aceitação pelo webhook, não o processamento posterior no n8n.
- Configure `N8N_WEBHOOK_URL` somente no painel de ambiente autorizado. Nunca a exponha no cliente. Uma operação real exige testes com o fluxo final, proteção contra abuso e política de tratamento de dados apropriada.

## Ativos

As imagens originais foram redimensionadas para até 1200 px de largura e convertidas em JPEG qualidade 83. Novas versões somam aproximadamente 400 KB, contra 23,3 MB dos PNGs. `next/image` gera variantes para celular, com lazy loading. A imagem antiga permanece recuperável pelo histórico Git.

O símbolo vetorial de bigorna, chama e circuitos em `app/components/brand.tsx` é provisório. Substituir pelo ativo de marca original sem letras quando disponibilizado como arquivo local acessível. O vídeo não está no repositório; a página usa a demonstração interativa para evitar expor um vídeo sem validação.

## Validação e publicação

1. `npm ci --legacy-peer-deps` (o lockfile original exige essa opção para peers opcionais).
2. `node --experimental-strip-types --test tests/lead.test.mjs` (Node 24).
3. `npm run lint` e `npm run build`.
4. Para navegador: instalar temporariamente `@playwright/test@1.58.2` sem salvar o lockfile, `npx playwright install chromium`, `npx playwright test`.

O workflow `.github/workflows/validate.yml` faz as mesmas verificações no GitHub Actions, incluindo celular 390 × 844 e desktop 1440 × 1000. A produção existente usa `main`, conforme o deployment Vercel `dpl_7a9JvDDr9xaeKxqoS5oago1w3Txw`. Conferir sempre o projeto e a branch na Vercel antes de futuras publicações. URL: https://onforge-site.vercel.app/.

As demonstrações têm identificação explícita, e a rota de barbearia não deve ser indexada como estabelecimento real. Não há analytics ou cookies de terceiros adicionados.
