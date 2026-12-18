export function clientCase(intro,section,end){
 const site='https://www.amarracoesdoamor.com.br/'
 return intro('Site publicado · Centro Espírita da Mãe Júlia','Amarrações do Amor','Uma experiência que orienta o visitante desde a escolha do atendimento até a primeira conversa pelo WhatsApp.',`<a class="btn" href="${site}" target="_blank" rel="noopener">Visitar site oficial ↗</a>`)+
 `<div class="showcase">
 <a href="/assets/julia.webp"><img src="/assets/julia.webp" width="1440" height="920" alt="Ampliar captura da página inicial em desktop"></a>
 <a href="/assets/julia-mobile.webp"><img src="/assets/julia-mobile.webp" width="390" height="844" alt="Ampliar captura da navegação no celular"></a>
 </div><p class="caption">Galeria do site publicado · Selecione uma tela para ampliar.</p>`+
 section('O desafio','Uma escolha pessoal, um caminho simples','<p>Como apresentar diferentes atendimentos sem exigir que o visitante já saiba qual procurar? A página precisava transmitir a identidade do centro, explicar as opções e facilitar uma conversa reservada pelo celular.</p>')+
 section('A solução','Da descoberta ao contato',`<div class="grid">
 <div><h3>Identidade visual</h3><p>Fotografias em tela ampla, tons de vinho e detalhes dourados compõem a abertura imersiva. O carrossel automático oferece pausa e navegação manual.</p></div>
 <div><h3>Navegação adaptável</h3><p>A galeria interativa permite ampliar imagens. No celular, o atalho de atendimento fica ao alcance do polegar durante a leitura.</p></div>
 <div><h3>Jornada personalizada</h3><p>O visitante escolhe uma área de interesse e recebe uma sugestão de mensagem correspondente. Pode editar o texto no WhatsApp antes de enviar.</p></div></div>`)+
 section('Tecnologia','Busca, publicação e conversão',`<p>Desenvolvemos a interface com React, TypeScript, Vite, SCSS e Framer Motion. A publicação na Vercel combina domínio personalizado, páginas pré-renderizadas, dados estruturados e sitemap para facilitar a descoberta na busca.</p>
 <p>A estratégia de conversão conecta cada serviço a um convite para conversar. A implementação inclui Google Tag Manager, gestão de consentimento e eventos para abertura da galeria e cliques no WhatsApp.</p>
 <p>Para o Google Ads, a integração prevê a configuração de conversões por evento. Um clique indica intenção de contato. A confirmação do atendimento acontece fora do site.</p>
 <a class="outline" href="/portfolio">← Voltar ao portfólio</a>`)+end
}
