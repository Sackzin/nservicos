import { writeFile } from 'node:fs/promises';
import { allRoutes } from '../src/content.js';
const SITE_ORIGIN = 'https://nservicos.net';
const manifest = { routes: allRoutes.map(({path,title}) => ({path,title})) };
await writeFile('public/manus-routes.json', JSON.stringify(manifest, null, 2) + '\n');
const urls = allRoutes.map(({path}) => `  <url><loc>${SITE_ORIGIN}${path}</loc></url>`).join('\n');
await writeFile('public/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
await writeFile('public/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE_ORIGIN}/sitemap.xml\n`);
console.log(`Rotas: ${allRoutes.length}; sitemap e manifesto atualizados.`);
