# OnForge.dev

Apresentação comercial da OnForge.dev, de Aracaju/SE. Sites, landing pages e propostas de automação de atendimento para pequenos negócios, com contato principal pelo WhatsApp.

A página inicial reúne apresentação, serviços, processo resumido, contato e um botão compacto para a demonstração administrativa de uma clínica fictícia.

Veja a [operação da demonstração](docs/clinic-demo.md), incluindo configuração privada, limites, expiração automática e workflow n8n exportado. Sem as variáveis de acesso, a API oferece o WhatsApp e não chama a IA.

Veja [operação e manutenção](docs/maintenance.md) para conteúdo, ativos, testes e publicação no projeto Vercel existente.

## Desenvolvimento

- `npm ci --legacy-peer-deps`
- `npm run dev`
- `npm run lint` e `npm run build`
