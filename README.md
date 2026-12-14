# Site da N. Serviços

Site institucional da N. Serviços de Conservação Patrimonial (Tubarão/SC), em React + Vite, pré-renderizado em HTML estático. Inclui a home, 12 páginas de serviço, 10 fichas de pragas e as páginas Quem somos, Contato, Seja um franqueado e Política de privacidade — 27 rotas.

## Rodar localmente

Requer Node.js 18.19+ (ou 20+) e npm.

```sh
npm install
npm run dev
```

Para gerar a versão estática de produção:

```sh
npm run build   # gera dist/ e valida as 27 rotas
npm run preview
```

## Publicar no GitHub Pages

O site usa caminhos absolutos com `base`. Para um repositório servido em `https://usuario.github.io/nome-do-repo/`, o `base` precisa ser o nome do repositório:

```sh
BASE=/nome-do-repo/ npm run build
touch dist/.nojekyll
```

Depois publique o conteúdo de `dist/` na branch `gh-pages` (raiz). Se o site for servido na raiz de um domínio (`https://nservicos.net/`), rode `npm run build` sem `BASE`.

## Estrutura

- `src/site.jsx`: interface, páginas, JSON-LD e interações.
- `src/content.js`: catálogo de serviços, pragas, páginas e metadados.
- `src/style.css`: design responsivo, estados e animações.
- `scripts/update-routes.mjs`: gera manifesto, `sitemap.xml` e `robots.txt`.
- `scripts/prerender.mjs`: gera o HTML inicial e os metadados por rota.
- `scripts/validate-site.mjs`: confere rotas, títulos, descrições e canônicos.
- `public/assets/`: logomarca oficial da N. Serviços.
- `dist/`: build estático pronto para servir (não versionado na branch principal).

## Canais da empresa

Telefone: (48) 3628-0047. E-mail: nservicos@nservicos.net. Sede: Rua Germano Kuerten, 179, Humaitá de Cima, Tubarão/SC, CEP 88708-031. Os formulários preparam mensagens para envio pelo WhatsApp (não enviam dados a servidores próprios).

## Nota de conteúdo

As páginas seguem o briefing aprovado. A prevenção contra acesso de pássaros e morcegos não promete retirada. A política de privacidade descreve o envio voluntário de mensagens pelos canais do site; revise-a com a empresa antes de publicar se houver novos formulários, analytics ou ferramentas de terceiros.
