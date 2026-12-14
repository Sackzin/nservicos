# N. Serviços — entrega completa

## Conteúdo do projeto

O site inclui a home responsiva e mobile-first, as 12 páginas de serviços com textos próprios, as 10 fichas de pragas e as páginas Quem somos, Contato, Seja um franqueado e Política de privacidade. A identidade usa a logomarca original e a paleta extraída da arte.

Na home, estão o radar interativo com sinais, páginas de pragas, serviços indicados e WhatsApp; o diagnóstico em etapas, com urgência inicial, Escape para fechar e foco mantido na janela; o calendário que abre no mês atual com orientações gerais sem níveis de sazonalidade inventados; a calculadora sem preço; a comparação ilustrativa de caixa d’água; o método, as perguntas frequentes, o processo de contratação e o modo emergência. Picada de aranha/escorpião e mordida/arranhão de rato orientam procurar atendimento médico imediatamente, principalmente para crianças.

Os formulários preparam mensagens para envio voluntário pelo WhatsApp. A página de franquia não promete retorno financeiro. A prevenção contra o acesso de pássaros e morcegos não promete retirada.

## Arquivos principais

- `src/site.jsx`: interface, rotas e interações.
- `src/content.js`: textos e metadados das páginas.
- `src/style.css`: estilos responsivos, animações e estados.
- `public/assets/logomarca-nservicos-original.png`: arquivo original da marca.
- `public/manus-routes.json`, `public/sitemap.xml` e `public/robots.txt`: navegação e SEO.
- `dist/`: versão estática compilada e pré-renderizada para hospedagem.
- `README.md`: instruções para executar e compilar.

## Verificações concluídas

O build Vite passou. As 27 rotas foram pré-renderizadas com títulos, descrições e metadados sociais próprios. O manifesto e o sitemap foram conferidos. Links locais declarados no código apontam para rotas existentes. A busca pelos marcadores da marca anterior e pelas quatro expressões internas indicadas foi concluída sem ocorrências nos arquivos publicáveis.

## Executar localmente

Requer Node.js e pnpm. Na pasta extraída: `pnpm install` e `pnpm dev`. Para regenerar o site estático: `pnpm build`; os arquivos de produção ficam em `dist/`.