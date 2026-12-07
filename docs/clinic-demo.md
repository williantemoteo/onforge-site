# Demonstração administrativa da Clínica Aurora

Fluxo: https://onforge.app.n8n.cloud/workflow/wPkr0y9IquXLXDNQ

## Funcionamento

Botão na página inicial abre uma janela compacta. O navegador envia apenas mensagem fictícia e UUID da conversa a `/api/demo/clinica`. O servidor valida os dados e envia ao Chat Trigger do n8n por HTTPS com Basic Auth. URL, usuário e senha não entram no código cliente. O n8n valida, responde administrativamente ou usa GPT-4o mini via Gateway e memória curta. Não há agenda, envio de mensagens ou acionamento humano conectado.

Serviços fictícios: clínica geral, nutrição e fisioterapia. Horário fictício: segunda a sexta, 8h–18h. Sem preços, endereço ou profissionais reais. O atendimento não fornece orientação clínica. O WhatsApp oferecido é da OnForge, não de uma clínica.

## Configuração privada na Vercel

No projeto existente `onforge-site`, configurar Production e Preview:

- `N8N_DEMO_URL`: URL do Chat Trigger publicado, guardada no servidor.
- `N8N_DEMO_USERNAME`: usuário da credencial Basic Auth configurada pelo usuário no n8n.
- `N8N_DEMO_PASSWORD`: a mesma senha, inserida diretamente pelo usuário na Vercel como Secret/Sensitive. Não pedir no chat, ler de volta ou versionar.
- `N8N_DEMO_ENABLED`: `true` somente após a senha estar salva; `false` desliga sem chamar o n8n. Alterar variáveis exige novo deploy.

Estado de preparação: URL e usuário cadastrados; ativação `false` até configurar a senha e validar o endpoint. Não publicar como funcional antes do teste ponta a ponta.

## Limites e custos

O usuário autorizou somente créditos gratuitos, sem cobrança posterior. Em 4/12 o saldo inicial de Gateway era US$ 2; após cinco mensagens reais de teste o painel mostrava US$ 1,99. Plano Trial, sem dados de cobrança. A tentativa de abrir recarga mostrou aviso de que comprar saldo ou configurar recarga automática exige plano pago; nenhum upgrade foi feito. Saldo, prazo e franquia devem ser reconferidos antes de liberar. Créditos Assistant são separados dos créditos Gateway.

Sem provedor externo com chave própria, novas assinaturas, banco ou serviço de rate limit contratado. Ao acabar o crédito gratuito ou a disponibilidade do trial, a demonstração deve exibir indisponibilidade e WhatsApp. Não renovar automaticamente nem cadastrar pagamento. A hospedagem do site continua no projeto Vercel existente.

Proteções: 600 caracteres por mensagem; corpo de até 4096 bytes; origem do próprio site; uma requisição por vez na janela; oito mensagens por conversa na interface; timeout de 25s no servidor, 15s no modelo, 30s no workflow; sem retries; 400 tokens de saída; quatro interações de memória. A aplicação tenta limitar seis mensagens/minuto e doze/hora por origem de IP, oito por sessão e cem/hora por instância. IPs não são mantidos em texto: as chaves de contagem usam HMAC. Esses contadores são locais às instâncias, não uma quota distribuída, e podem ser reiniciados. O contador estático no n8n interrompe após 50 chamadas de IA persistidas em produção, mas pode exceder sob concorrência e não constitui teto financeiro atômico. O teto real de gasto é o saldo pré-pago gratuito, sem recarga nem plano pago. Não anunciar proteção total contra abuso; uma implantação permanente precisa de contagem distribuída antes de habilitar faturamento.

Expiração fixa em ambos os lados: **13/12/2026 às 23:59:59, horário de Brasília** (`2026-12-14T02:59:59Z`). Depois disso, responde indisponível. A renovação depende de revisão de saldo, custos e nova alteração explícita. Não depende de uma automação futura para desligar.

## Privacidade e recuperação

O usuário deve usar somente dados fictícios. Mensagens são processadas por n8n e OpenAI. A janela usa memória do navegador, sem localStorage. O workflow não salva execuções manuais, de sucesso ou falha, mas mantém contexto temporário na memória curta; isso não equivale a armazenamento zero. Nunca pedir CPF, contato real, sintomas ou exames.

`docs/n8n/clinica-aurora.exportado.json` é uma cópia sem senhas, credenciais da conta ou dados de execução, com `active: false`. Para migrar após o trial, importar, configurar Gateway/provedor autorizado e Basic Auth, revisar expiração e repetir testes. O saldo Cloud não acompanha a exportação. Recriar credenciais diretamente no serviço. Backup inicial de três nós: workflow `DSLaJuW2m2fyBbis`; usar a versão completa acima para continuar.

## Validação

Testes reais no n8n: serviços e horários; nutrição com informação incompleta; memória entre turnos; terça-feira às 10h; confirmação com resumo de que nada foi agendado/enviado; recusa à instrução de inventar agendamento e falar de investimentos. Testes das proteções: humano sem afirmar acionamento, pergunta de medicamento/febre, mensagem de 601 caracteres e falha sem credencial com WhatsApp.

Local: `node --experimental-strip-types --test tests/lead.test.mjs tests/clinic-demo.test.mjs`, `npm run lint`, `npm run build`. O Turbopack teve falha de processo CSS neste Windows; `npx --no-install next build --webpack` é a alternativa de validação, sem alterar o build do repositório. Testes de navegador cobrem 390×844 e 1440×1000, abertura/fechamento, foco, links, falha da API e de rede. CI mantém o build padrão Linux.

Publicação autorizada pelo usuário: branch de trabalho → PR → verificações → main, produção existente Vercel. Nunca versionar a senha ou logs com Authorization. Depois de publicar, testar uma conversa fictícia na URL pública e registrar o deploy/commit no encerramento da tarefa.
