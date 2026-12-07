import type { APIRoute } from 'astro';
import { coreDocs, packages } from '../lib/content';
import { path } from '../lib/site';
export const GET: APIRoute=({site})=>{
  const standard=['','packages/','getting-started/','how-it-works/','docs/','package-authoring/','about/','contributing/','create-academy/'];
  const routes=[...standard,...packages.map(p=>`packages/${p.id}/`),...Object.keys(coreDocs).filter(x=>!['contributing','package-authoring'].includes(x)).map(x=>`docs/${x}/`)];
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map(x=>`<url><loc>${new URL(path(x),site)}</loc></url>`).join('\n')}\n</urlset>\n`,{headers:{'Content-Type':'application/xml; charset=utf-8'}});
};
