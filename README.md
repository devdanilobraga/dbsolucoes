# DB Soluções

Use Node 24, npm ci e npm run build. A Vercel deve publicar somente dist com cleanUrls. O index.html da raiz orienta o desenvolvimento local. A única versão comercial é gerada pelo build. Não use a raiz como pasta pública.

- content.mjs concentra projetos e serviços. A última coluna opcional de projeto define as três linhas da simulação.
- build.mjs gera documentos, sitemap e robots. art.mjs desenha o símbolo da capa em SVG. style.scss e assets/site.js controlam apresentação, orçamento e consentimento.
- As imagens de jogos vêm dos projetos locais. O catálogo foi recortado para excluir a conversa lateral. A fonte Manrope tem licença em assets/OFL.txt.
- Políticas e opções de investimento são textos para revisão antes da publicação.

## Medição opcional

Sem GTM_ID ou GA4_ID, nenhuma tag externa é carregada. SEARCH_CONSOLE_VERIFICATION é opcional. A preferência metrics é local a cada domínio. O padrão é sem medição. O rodapé altera a permissão. A fila dataLayer recebe event e page após opt-in. Eventos disponíveis incluem service_click, project_view, cross_site, quote_start, quote_request, whatsapp_click, lab_open e demo_interaction. quote_request sinaliza tentativa de contato via formulário. Não há confirmação do envio pelo WhatsApp.

Para ativação futura carregue o contêiner GTM somente após consentimento. Mapeie os eventos personalizados no GA4. Se usar Ads, importe apenas uma conversão de orçamento, sem contar os demais cliques novamente. Configure revogação e consentimento publicitário específico antes de ativar marketing. Nunca envie texto, orçamento, parâmetros do WhatsApp ou URLs completas de saída às tags.

## Revisão

Crie um preview da branch antes de aprovar a produção. Teste acesso direto às rotas, incluindo /orcamento e /projeto-royal, e a resposta 404 para uma rota inexistente. Os links entre domínios apontam para os endereços finais.

## Manuais do Google Ads

Para incluir outro guia com as mesmas etapas, adicione uma entrada em `manuals/clients.mjs` com o identificador da rota, textos e cores. O build valida os 15 títulos e as quatro descrições, gera as páginas com noindex e inclui apenas a central no sitemap. Os guias são acessíveis pela central pública. Não inclua credenciais nem dados privados. O progresso é local por navegador e por identificador.
