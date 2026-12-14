import { readFile, access } from 'node:fs/promises';
import { allRoutes } from '../src/content.js';
const manifest = JSON.parse(await readFile('public/manus-routes.json','utf8'));
const sitemap = await readFile('public/sitemap.xml','utf8');
const failures=[];
if (manifest.routes.length !== allRoutes.length) failures.push('manifest route count mismatch');
if ((sitemap.match(/<url>/g)||[]).length !== allRoutes.length) failures.push('sitemap route count mismatch');
for (const route of allRoutes) {
 const file=route.path==='/'?'dist/index.html':`dist/${route.path.slice(1)}index.html`;
 try { await access(file); } catch { failures.push(`missing prerender: ${route.path}`); continue; }
 const html=await readFile(file,'utf8');
 if(!html.includes(`<title>${route.title}</title>`)) failures.push(`title mismatch: ${route.path}`);
 if(!html.includes(`content="${route.description.replaceAll('&','&amp;').replaceAll('"','&quot;')}"`)) failures.push(`description mismatch: ${route.path}`);
 if(!html.includes(`https://nservicos.net${route.path}`)) failures.push(`canonical or social URL missing: ${route.path}`);
}
const source=await readFile('src/site.jsx','utf8');
const content=await readFile('src/content.js','utf8');
for(const term of ['o briefing informa','informação confirmada para este site','respostas baseadas nas informações confirmadas','segundo as informações da empresa']) {
 if(new RegExp(term,'i').test(source+'\n'+content)) failures.push(`internal copy remains: ${term}`);
}
if(failures.length){console.error(failures.join('\n'));process.exit(1)}
console.log(`Validado: ${allRoutes.length} rotas pré-renderizadas; sitemap e manifesto sincronizados; títulos, descrições e canônicos presentes; cópia interna proibida ausente.`);
