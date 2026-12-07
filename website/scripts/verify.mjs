import assert from 'node:assert/strict';
import {readFileSync,readdirSync,statSync,existsSync} from 'node:fs';
import {resolve,dirname,relative,extname} from 'node:path';
import {gzipSync} from 'node:zlib';
import {parse} from 'yaml';

const root=resolve('..'), dist=resolve('dist'), base='/axiomvera/';
const files=(dir,skip=[])=>readdirSync(dir,{withFileTypes:true}).flatMap(entry=>{
  const p=resolve(dir,entry.name);
  if(skip.includes(entry.name))return [];
  return entry.isDirectory() ? files(p,skip) : entry.isFile() ? [p] : [];
});
const read=f=>readFileSync(f,'utf8');
const slug=s=>s.toLowerCase().trim().replace(/[^\p{L}\p{N}\s_-]/gu,'').replace(/\s/g,'-');
const mdAnchors=t=>[...t.matchAll(/^#{1,6} (.+)$/gm)].map(([,h])=>slug(h));
const docs=files(root,['node_modules','.git','.astro','dist','test-results','playwright-report']).filter(f=>f.endsWith('.md'));
let markdownLinks=0;
for(const f of docs){
  const text=read(f).replace(/^```[^\n]*\n.*?^```\s*$/gms,'');
  for(const [,raw] of text.matchAll(/\]\(([^ )]+)\)/g)){
    if(/^(?:https?:|mailto:)/i.test(raw))continue;
    const [target,hash]=raw.split('#',2), to=target?resolve(dirname(f),target):f;
    assert.ok(existsSync(to),`${relative(root,f)}: missing ${raw}`);
    if(hash && to.endsWith('.md'))assert.ok(mdAnchors(read(to)).includes(hash),`${relative(root,f)}: missing ${raw} anchor`);
    markdownLinks++;
  }
}
const packageDirectories=readdirSync(resolve(root,'packages'),{withFileTypes:true}).filter(x=>x.isDirectory()&&!x.name.startsWith('_')&&!x.name.startsWith('.'));
for(const entry of packageDirectories){
  assert.ok(existsSync(resolve(dist,`packages/${entry.name}/index.html`)),`missing generated package ${entry.name}`);
  const manifest=parse(read(resolve(root,`packages/${entry.name}/package.yaml`)));
  const wanted=new Set(Object.entries(manifest.website??{}).flatMap(([key,value])=>['logo','hero','cover','curriculum'].includes(key)?[value]:key==='assets'?value:[]).map(p=>p.slice(7)));
  const generatedDir=resolve(dist,`media/${entry.name}`);
  const generated=existsSync(generatedDir)?new Set(files(generatedDir).map(p=>relative(generatedDir,p))):new Set();
  assert.deepEqual(generated,wanted,`public asset allowlist for ${entry.name}`);
}
const aether=read(resolve(root,'packages/aether/CURRICULUM.md'));
const edges=new Map();
for(const [,unit,prereq] of aether.matchAll(/^\| (G\d\d) [^|]+\| ([^|]+)\|/gm)){
  const needs=new Set(prereq.match(/G\d\d/g)??[]), range=prereq.match(/G(\d\d)–G(\d\d)/);
  if(range)for(let i=Number(range[1]);i<=Number(range[2]);i++)needs.add(`G${String(i).padStart(2,'0')}`);
  assert.ok([...needs].every(edge=>edges.has(edge)),`${unit}: prerequisite is missing, circular, or out of order`);
  assert.ok(!edges.has(unit),`duplicate unit ${unit}`); edges.set(unit,needs);
}
const milestones=[...aether.matchAll(/^\| [1-6] — /gm)].length;
assert.equal(edges.size,12);assert.equal(milestones,6);
assert.ok(read(resolve(root,'README.md')).includes(`${edges.size} course units / ${milestones} milestones`));
const out=files(dist), pages=out.filter(f=>f.endsWith('.html'));let localLinks=0;
const origin='https://zenmaxe.github.io';
function output(path){
  assert.ok(path.startsWith(base),`out-of-base path: ${path}`);
  const to=resolve(dist,decodeURIComponent(path.slice(base.length)));
  assert.ok(to===dist||to.startsWith(dist+'/'),`path traversal: ${path}`);
  assert.ok(existsSync(to),`missing static output: ${path}`);
  return statSync(to).isDirectory()?resolve(to,'index.html'):to;
}
for(const f of pages){
  const html=read(f), rel=relative(dist,f), page=base+rel.replace(/index\.html$/,'');
  assert.ok(!/BEGIN [^-]+PRIVATE KEY|AI Engineering Academy|ai-engineering-academy-template/i.test(html),`private/obsolete marker: ${rel}`);
  assert.ok(!html.includes(`${base}academy/`),`learner state route: ${rel}`);
  assert.match(html,/<html lang="en"/);
  assert.match(html,/<meta name="description"/);
  if(rel!=='404.html')assert.ok(html.includes(`rel="canonical" href="${origin}${page}"`),`canonical mismatch: ${rel}`);
  for(const [,raw] of html.matchAll(/\b(?:src|href)="([^"]+)"/g)){
    const url=new URL(raw.replaceAll('&amp;','&'),origin+page);
    if(url.origin!==origin)continue;
    const target=output(url.pathname);
    if(url.hash&&target.endsWith('.html'))assert.ok(read(target).includes(`id="${decodeURIComponent(url.hash.slice(1))}"`),`${rel}: missing ${raw}`);
    localLinks++;
  }
  const preview=html.match(/property="og:image" content="([^"]+)"/)?.[1];
  assert.ok(preview,`missing Open Graph image: ${rel}`);
  assert.ok(existsSync(output(new URL(preview).pathname)),`missing Open Graph file: ${rel}`);
}
assert.ok(!out.some(f=>relative(dist,f).split('/').includes('academy')||['.yaml','.md'].includes(extname(f))), 'learner or source artifact published');
const sitemap=read(resolve(dist,'sitemap.xml'));
for(const [,url] of sitemap.matchAll(/<loc>(.*?)<\/loc>/g))output(new URL(url).pathname);
assert.ok(read(resolve(dist,'robots.txt')).includes(origin+base+'sitemap.xml'));
const scripts=out.filter(f=>f.endsWith('.js'));
const kb=n=>(n/1024).toFixed(1)+' KiB';
console.log(`${markdownLinks} internal Markdown links across ${docs.length} docs; ${localLinks} internal links/assets across ${pages.length} generated pages.`);
console.log(`Aether: ${edges.size} units and ${milestones} milestones. ${packageDirectories.length} public package(s); declared assets only. No raw learner/state paths.`);
console.log(`${out.length} output files: ${kb(out.reduce((n,f)=>n+statSync(f).size,0))} total; ${scripts.length} JavaScript files, ${kb(scripts.reduce((n,f)=>n+gzipSync(readFileSync(f)).length,0))} gzip combined.`);
